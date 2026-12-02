export const POINT_PHOTO_SIZES = {
  full: { width: 1600, height: 1600, quality: 0.8 },
  thumbnail: { width: 600, height: 240, quality: 0.72 },
};

/** Storage paths for paired point photos. Legacy paths have no thumbnail. */
export function pointPhotoThumbnailPath(path: string): string | undefined {
  const match = /^(points\/[^/]+)\/([^/]+-gallery\.jpg)$/.exec(path);
  return match ? `${match[1]}/thumbnails/${match[2]}` : undefined;
}
