import { SITE } from '../data/site'

const MAX_EDGE = 2000 // px — keeps uploads fast on mobile data

export function cloudinaryReady() {
  const { cloudName, uploadPreset } = SITE.cloudinary || {}
  return Boolean(cloudName && uploadPreset)
}

// Shrinks large photos (e.g. 12 MP phone pictures) before upload.
async function shrink(file) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && file.size < 3 * 1024 * 1024) return file
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.88))
    return blob || file
  } catch {
    return file
  }
}

// Uploads a product photo and returns its https URL.
export async function uploadToCloudinary(file) {
  if (!cloudinaryReady()) {
    throw new Error('Photo uploads are not set up yet. Add the Cloudinary details in src/data/site.js.')
  }
  const { cloudName, uploadPreset } = SITE.cloudinary
  const body = new FormData()
  body.append('file', await shrink(file))
  body.append('upload_preset', uploadPreset)
  body.append('folder', 'essence/products')

  const res = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, { method: 'POST', body })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.secure_url) {
    throw new Error(data?.error?.message || 'Photo upload failed. Please try again.')
  }
  return data.secure_url
}

// Returns a resized, auto-format/quality version of a Cloudinary image URL.
// Other URLs are returned unchanged.
export function optimisedImage(url, width = 800) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) return url
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`)
}
