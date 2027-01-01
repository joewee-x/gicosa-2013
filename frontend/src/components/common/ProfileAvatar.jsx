import CloudinaryImage from './CloudinaryImage.jsx';

function initialsFor(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function ProfileAvatar({
  name,
  image,
  photoPreview,
  size = 'md',
  className = '',
  imageClassName = '',
  alt,
}) {
  const sizeClass = {
    sm: 'h-9 w-9 text-xs',
    md: 'h-16 w-16 text-lg',
    lg: 'h-24 w-24 text-2xl',
  }[size] || 'h-16 w-16 text-lg';

  const resolvedImage = image?.url || photoPreview || '';

  if (resolvedImage) {
    return (
      <CloudinaryImage
        src={resolvedImage}
        alt={alt || `${name || 'Member'} profile`}
        width={384}
        height={384}
        crop="c_fill,g_face"
        className={`${sizeClass} shrink-0 rounded-full object-cover ${imageClassName} ${className}`}
        fallback={
          <span
            className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-brand-light-green font-bold text-brand-green ${className}`}
            aria-label={`${name || 'Member'} profile fallback`}
          >
            {initialsFor(name)}
          </span>
        }
      />
    );
  }

  return (
    <span
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-brand-light-green font-bold text-brand-green ${className}`}
      aria-label={`${name || 'Member'} profile`}
    >
      {initialsFor(name)}
    </span>
  );
}

export default ProfileAvatar;
