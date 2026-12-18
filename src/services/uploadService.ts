import { supabaseAdmin } from '../config/supabase';
import { v4 as uuidv4 } from 'uuid';

const BUCKET_NAME = 'product-images';

export async function uploadProductImage(
  fileBuffer: Buffer,
  mimeType: string,
  originalName: string
): Promise<string> {
  const MAX_BYTES = 3 * 1024 * 1024; // 3MB
  if (fileBuffer.length > MAX_BYTES) {
    throw new Error(
      `Image buffer (${(fileBuffer.length / 1024 / 1024).toFixed(2)} MB) exceeds the 3 MB limit.`
    );
  }

  const extension = originalName.split('.').pop()?.toLowerCase() ?? 'jpg';
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
  const safeExt = allowedExtensions.includes(extension) ? extension : 'jpg';

  const fileName = `${uuidv4()}.${safeExt}`;
  const filePath = `products/${fileName}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .upload(filePath, fileBuffer, {
      contentType: mimeType,
      upsert: false,
      cacheControl: '3600',
    });

  if (error) {
    if (error.message.includes('Bucket not found')) {
      throw new Error(
        `Storage bucket "${BUCKET_NAME}" not found. ` +
        `Create it in Supabase Dashboard → Storage → New bucket → name: "${BUCKET_NAME}" → Public.`
      );
    }
    throw new Error(`Image upload failed: ${error.message}`);
  }

  const { data } = supabaseAdmin.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);

  return data.publicUrl;
}

export async function deleteProductImage(imageUrl: string): Promise<void> {
  try {
    const url = new URL(imageUrl);
    const marker = `/object/public/${BUCKET_NAME}/`;
    const idx = url.pathname.indexOf(marker);
    if (idx === -1) return;

    const filePath = url.pathname.slice(idx + marker.length);
    if (!filePath) return;

    const { error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.warn(`[Storage] Failed to delete image: ${error.message}`);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[Storage] deleteProductImage — could not parse image URL: ${message}`);
  }
}
