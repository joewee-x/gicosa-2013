function InfoCard({ icon: Icon, title, description, children }) {
  return (
    <article className="rounded-2xl border border-brand-border bg-brand-white p-6 shadow-card md:p-8">
      {Icon && (
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-light-green text-brand-green">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-xl font-bold text-brand-text">{title}</h3>
      {description && (
        <p className="mt-3 leading-relaxed text-brand-muted">{description}</p>
      )}
      {children}
    </article>
  );
}

export default InfoCard;
