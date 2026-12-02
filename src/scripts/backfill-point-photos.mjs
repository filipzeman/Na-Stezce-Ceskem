import "dotenv/config";
import { createHash } from "node:crypto";
import { parseArgs } from "node:util";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import { POINT_PHOTO_SIZES, pointPhotoThumbnailPath } from "../utils/pointPhoto.ts";

const { values } = parseArgs({
  options: { apply: { type: "boolean" }, point: { type: "string" } },
});
const url = process.env.PUBLIC_SUPABASE_URL;
const key = values.apply
  ? process.env.SUPABASE_SERVICE_ROLE_KEY
  : process.env.PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  throw new Error(
    values.apply
      ? "Apply requires PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
      : "Dry run requires PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY."
  );
}

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const bucket = supabase.storage.from("images");
const publicPrefix = "/storage/v1/object/public/images/";
const storageOrigin = new URL(url).origin;
const pageSize = 100;
const counts = { eligible: 0, paired: 0, skipped: 0, updated: 0, conflicts: 0, failed: 0 };

function legacyPath(value) {
  if (typeof value !== "string") return undefined;

  let path = value.trim().replace(/^\/+/, "");
  if (/^https?:\/\//i.test(path)) {
    try {
      const absolute = new URL(path);
      if (absolute.origin !== storageOrigin || !absolute.pathname.startsWith(publicPrefix)) {
        return undefined;
      }
      path = decodeURIComponent(absolute.pathname.slice(publicPrefix.length));
    } catch {
      return undefined;
    }
  }

  return /^points\/[^/]+\/[^/]+$/.test(path) ? path : undefined;
}

function encode(input, { width, height, quality }) {
  return sharp(input)
    .rotate()
    .resize({ width, height, fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#fff" })
    .jpeg({ quality: Math.round(quality * 100) })
    .toBuffer();
}

async function createPair(source) {
  const { data, error } = await bucket.download(source);
  if (error) throw error;
  const input = Buffer.from(await data.arrayBuffer());
  const digest = createHash("sha256").update(source).update("\0").update(input).digest("hex");
  const folder = source.slice(0, source.lastIndexOf("/"));
  const path = `${folder}/backfill-${digest}-gallery.jpg`;
  const thumbnailPath = pointPhotoThumbnailPath(path);
  const full = await encode(input, POINT_PHOTO_SIZES.full);
  const thumbnail = await encode(input, POINT_PHOTO_SIZES.thumbnail);
  const options = { upsert: true, contentType: "image/jpeg", cacheControl: "31536000" };

  for (const [target, bytes] of [[thumbnailPath, thumbnail], [path, full]]) {
    const { error: uploadError } = await bucket.upload(target, bytes, options);
    if (uploadError) throw uploadError;
  }

  return path;
}

async function processRow(row) {
  if (!Array.isArray(row.images) || row.images.length === 0) return;

  const replacements = new Map();
  for (const value of row.images) {
    const path = legacyPath(value);
    if (!path) {
      counts.skipped++;
      continue;
    }
    if (pointPhotoThumbnailPath(path)) {
      counts.paired++;
      continue;
    }

    counts.eligible++;
    if (!values.apply || replacements.has(value)) continue;
    try {
      replacements.set(value, await createPair(path));
    } catch (error) {
      counts.failed++;
      console.error(`${row.point_id}: could not migrate ${path}: ${error.message}`);
    }
  }

  if (replacements.size === 0) return;

  // Match the exact JSON value we read so an editor's concurrent change wins.
  const { data, error } = await supabase
    .from("point_details")
    .update({ images: row.images.map((image) => replacements.get(image) ?? image) })
    .eq("point_id", row.point_id)
    .eq("images", JSON.stringify(row.images))
    .select("point_id");

  if (error) {
    counts.failed++;
    console.error(`${row.point_id}: could not update photo references: ${error.message}`);
  } else if (data.length === 0) {
    counts.conflicts++;
    console.warn(`${row.point_id}: photos changed during backfill. Rerun to retry.`);
  } else {
    counts.updated += row.images.filter((image) => replacements.has(image)).length;
  }
}

for (let offset = 0; ; offset += pageSize) {
  let query = supabase.from("point_details").select("point_id,images").order("point_id");
  if (values.point) query = query.eq("point_id", values.point);
  const { data, error } = await query.range(offset, offset + pageSize - 1);
  if (error) throw error;
  for (const row of data) await processRow(row);
  if (data.length < pageSize) break;
}

console.log(values.apply ? "Backfill results" : "Dry run, no writes");
console.table(counts);
if (counts.failed || counts.conflicts) process.exitCode = 1;
