import { POINT_PHOTO_SIZES } from "./pointPhoto";

export async function createPointPhotoVariants(file: File) {
  const image = await createImageBitmap(file);

  async function encode({ width, height, quality }: typeof POINT_PHOTO_SIZES.full) {
    const scale = Math.min(1, width / image.width, height / image.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not create an image canvas.");

    // JPEG cannot preserve transparency.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", quality);
    });
    if (!blob) throw new Error("Could not encode the photo.");

    return blob;
  }

  try {
    const full = await encode(POINT_PHOTO_SIZES.full);
    const thumbnail = await encode(POINT_PHOTO_SIZES.thumbnail);
    return { full, thumbnail };
  } finally {
    image.close();
  }
}
