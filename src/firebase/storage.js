// Product photos are hosted on Cloudinary (free plan) instead of Firebase
// Storage, which needs the paid Blaze plan. See src/lib/cloudinary.js.
import { uploadToCloudinary } from '../lib/cloudinary'

export async function uploadProductImage(file) {
  return uploadToCloudinary(file)
}

// Deleting requires a signed (server-side) request on Cloudinary, so removed
// photos are simply left in the Cloudinary media library.
export async function deleteProductImage() {}
