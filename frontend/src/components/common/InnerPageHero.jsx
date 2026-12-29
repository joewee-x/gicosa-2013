function InnerPageHero({ eyebrow, title, description }) {
  return (
    <header className="border-b border-brand-border bg-brand-white">
      <div className="site-container py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow-label text-brand-green">{eyebrow}</p>
          <h1 className="mt-4 type-page-title text-brand-text">{title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-brand-muted md:text-lg">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}

export default InnerPageHero;
