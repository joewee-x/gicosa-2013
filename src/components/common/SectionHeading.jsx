function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  dark = false,
}) {
  const alignment = centered ? 'mx-auto text-center' : '';
  const eyebrowColor = dark ? 'text-brand-yellow' : 'text-brand-green';
  const titleColor = dark ? 'text-white' : 'text-brand-text';
  const descriptionColor = dark ? 'text-white/75' : 'text-brand-muted';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className={`eyebrow-label ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 type-section-title ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${descriptionColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
