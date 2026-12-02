import { getSupabase } from "../../lib/supabase";
import { createPointPhotoVariants } from "../../utils/image";
import { pointPhotoThumbnailPath } from "../../utils/pointPhoto";

const BUCKET = "images";
const ABSOLUTE_URL_RE = /^https?:\/\//i;
const STORAGE_PUBLIC_PREFIX = `/storage/v1/object/public/${BUCKET}/`;

export interface UploadedImage {
  path: string;
  publicUrl: string;
  thumbnailUrl?: string;
}

function toStoragePath(pathOrUrl: string): string {
  const value = pathOrUrl.trim();

  if (!value) {
    return "";
  }

  if (!ABSOLUTE_URL_RE.test(value)) {
    return value.replace(/^\/+/, "");
  }

  try {
    const url = new URL(value);
    const index = url.pathname.indexOf(STORAGE_PUBLIC_PREFIX);

    if (index === -1) {
      return value;
    }

    const path = url.pathname.slice(index + STORAGE_PUBLIC_PREFIX.length);

    return decodeURIComponent(path).replace(/^\/+/, "");
  } catch {
    return value;
  }
}

export function toPublicImageUrl(pathOrUrl: string): string {
  if (ABSOLUTE_URL_RE.test(pathOrUrl)) {
    return pathOrUrl;
  }

  const path = toStoragePath(pathOrUrl);

  if (!path) {
    return path;
  }

  const supabase = getSupabase();

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(path);

  return publicUrl;
}

export function toUploadedImage(pathOrUrl: string): UploadedImage {
  const path = toStoragePath(pathOrUrl);

  const thumbnailPath = pointPhotoThumbnailPath(path);
  return {
    path,
    publicUrl: toPublicImageUrl(pathOrUrl),
    thumbnailUrl: thumbnailPath ? toPublicImageUrl(thumbnailPath) : undefined,
  };
}

export async function uploadImage(file: File, folder: string): Promise<UploadedImage> {
  const path = `${folder}/${Date.now()}-${crypto.randomUUID()}-gallery.jpg`;
  const thumbnailPath = pointPhotoThumbnailPath(path);
  if (!thumbnailPath) throw new Error("Invalid point photo folder.");

  const { full, thumbnail } = await createPointPhotoVariants(file);
  const bucket = getSupabase().storage.from(BUCKET);
  const options = { contentType: "image/jpeg", cacheControl: "31536000" };

  // Publish the full photo only once its thumbnail is available.
  const previewUpload = await bucket.upload(thumbnailPath, thumbnail, options);
  if (previewUpload.error) throw previewUpload.error;

  try {
    const fullUpload = await bucket.upload(path, full, options);
    if (fullUpload.error) throw fullUpload.error;
  } catch (error) {
    try {
      const cleanup = await bucket.remove([thumbnailPath]);
      if (cleanup.error) console.error("Could not clean up photo thumbnail:", cleanup.error);
    } catch (cleanupError) {
      console.error("Could not clean up photo thumbnail:", cleanupError);
    }
    throw error;
  }

  return toUploadedImage(path);
}

export async function deleteImage(path: string) {
  const supabase = getSupabase();

  console.log("Deleting image with path:", path);

  const thumbnailPath = pointPhotoThumbnailPath(path);
  const result = await supabase.storage.from(BUCKET).remove(thumbnailPath ? [path, thumbnailPath] : [path]);

  console.log("Delete result:", result);

  if (result.error) {
    throw result.error;
  }
}

export async function listImages(folder: string): Promise<UploadedImage[]> {
  const supabase = getSupabase();

  const { data, error } = await supabase.storage.from(BUCKET).list(folder, {
    limit: 100,
    sortBy: {
      column: "created_at",
      order: "desc",
    },
  });

  if (error) {
    throw error;
  }

  return (data ?? []).filter((file) => file.id).map((file) => {
    const path = `${folder}/${file.name}`;

    return toUploadedImage(path);
  });
}
