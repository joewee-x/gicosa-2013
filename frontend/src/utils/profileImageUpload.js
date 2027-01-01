export const PROFILE_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const PROFILE_IMAGE_ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function validateProfileImageFile(file) {
  if (!file) return 'Choose an image file.';
  if (!PROFILE_IMAGE_ACCEPTED_TYPES.includes(file.type)) {
    return 'Choose a JPEG, PNG, or WebP image.';
  }
  if (file.size > PROFILE_IMAGE_MAX_BYTES) {
    return 'Choose an image smaller than 5 MB.';
  }
  return '';
}

export function readImageDimensions(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      resolve({ width: image.naturalWidth, height: image.naturalHeight, url });
      URL.revokeObjectURL(url);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('The selected file could not be read as an image.'));
    };
    image.src = url;
  });
}

export function createProfileImagePreview(file) {
  return URL.createObjectURL(file);
}

export function revokeProfileImagePreview(url) {
  if (typeof url === 'string' && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
}

export async function simulateProfileImageUpload(file) {
  await new Promise((resolve) => window.setTimeout(resolve, 300));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        url: String(reader.result),
        publicId: '',
        updatedAt: new Date().toISOString(),
        mode: 'demo',
      });
    };
    reader.onerror = () => reject(new Error('The image could not be prepared for this demo.'));
    reader.readAsDataURL(file);
  });
}

export async function requestProfileImageUploadSignature() {
  throw new Error(
    'Actual Cloudinary upload is unavailable because the authenticated backend signing endpoint has not been implemented.',
  );
}

export async function uploadProfileImageWithSignedAuthorization() {
  throw new Error(
    'Actual Cloudinary upload is unavailable. No upload preset or API secret is configured in the frontend.',
  );
}
