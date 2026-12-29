import { CircleHelp } from 'lucide-react';

function EmptyState({ icon: Icon = CircleHelp, title, description, dark = false }) {
  const surface = dark
    ? 'border-white/15 bg-white/5 text-white'
    : 'border-brand-border bg-brand-white text-brand-text';
  const iconSurface = dark
    ? 'bg-brand-yellow/15 text-brand-yellow'
    : 'bg-brand-light-green text-brand-green';
  const descriptionColor = dark ? 'text-white/75' : 'text-brand-muted';

  return (
    <div className={`rounded-2xl border border-dashed p-8 text-center md:p-12 ${surface}`}>
      <div className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl ${iconSurface}`}>
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-bold md:text-2xl">{title}</h3>
      <p className={`mx-auto mt-3 max-w-2xl leading-relaxed ${descriptionColor}`}>
        {description}
      </p>
    </div>
  );
}

export default EmptyState;
