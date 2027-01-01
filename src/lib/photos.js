import { decode } from 'base64-arraybuffer';
import { supabase } from './supabase';

const BUCKET = 'report-photos';

// Uploads a picked image (with base64 data) to Supabase Storage and
// returns its public URL. Works on web and on a phone.
export async function uploadReportPhoto(asset, userId) {
  if (!asset?.base64) throw new Error('Could not read the selected image.');

  const rawExt = (asset.fileName || asset.uri || 'photo.jpg')
    .split('.')
    .pop()
    .split('?')[0]
    .toLowerCase();
  const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
  const contentType = asset.mimeType || `image/${ext === 'jpg' ? 'jpeg' : ext}`;
  const path = `${userId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, decode(asset.base64), { contentType, upsert: false });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
