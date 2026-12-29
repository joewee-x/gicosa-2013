export const CLOUDINARY_CLOUD_NAME =
  import.meta.env?.VITE_CLOUDINARY_CLOUD_NAME?.trim() || 'ssmu1zpo';

const SECURE_URL_PATTERN = /^https:\/\/res\.cloudinary\.com\//;

export function buildCloudinaryImageUrl({
  publicId,
  secureUrl,
  width,
  height,
  crop = 'c_limit',
  format = 'f_auto',
  quality = 'q_auto',
}) {
  if (typeof secureUrl === 'string' && SECURE_URL_PATTERN.test(secureUrl.trim())) {
    return secureUrl.trim();
  }

  if (typeof publicId !== 'string' || !publicId.trim()) {
    return null;
  }

  const normalizedPublicId = publicId
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/\/+/g, '/');

  if (!normalizedPublicId) {
    return null;
  }

  const transformations = [format, quality];

  if (Number.isFinite(Number(width)) && Number(width) > 0) {
    transformations.push(`w_${Math.round(Number(width))}`);
  }

  if (Number.isFinite(Number(height)) && Number(height) > 0) {
    transformations.push(`h_${Math.round(Number(height))}`);
  }

  if (typeof crop === 'string' && crop.trim()) {
    transformations.push(crop.trim());
  }

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformations.join(',')}/${normalizedPublicId}`;
}
