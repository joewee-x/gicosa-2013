import { useState } from 'react';
import { buildCloudinaryImageUrl } from '../../data/cloudinary.js';

function CloudinaryImage({
  publicId,
  secureUrl,
  src,
  alt = '',
  width,
  height,
  crop,
  format,
  quality,
  priority = false,
  loading,
  className,
  fallback = null,
  onLoad,
  onError,
  ...props
}) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc =
    typeof src === 'string'
      ? src
      : buildCloudinaryImageUrl({
          publicId,
          secureUrl,
          width,
          height,
          crop,
          format,
          quality,
        });

  if (!resolvedSrc || failed) {
    return fallback;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : loading || 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
      onLoad={onLoad}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}

export default CloudinaryImage;
