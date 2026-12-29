import { useState } from 'react';
import CloudinaryImage from './CloudinaryImage.jsx';
import { IMAGES } from '../../data/images.js';

function CloudinaryImageTest() {
  const emblem = IMAGES.branding.emblem;
  const [status, setStatus] = useState('Loading');
  const [dimensions, setDimensions] = useState(null);

  return (
    <section className="rounded-2xl border border-brand-border bg-brand-white p-6">
      <p className="text-sm font-bold text-brand-green">Cloudinary image test</p>
      <CloudinaryImage
        secureUrl={emblem.secureUrl}
        alt={emblem.alt}
        width={emblem.width}
        height={emblem.height}
        priority
        className="mt-4 h-40 w-40 object-contain"
        onLoad={(event) => {
          setStatus('Loaded');
          setDimensions({
            width: event.currentTarget.naturalWidth,
            height: event.currentTarget.naturalHeight,
          });
        }}
        onError={() => setStatus('Failed')}
      />
      <dl className="mt-4 grid gap-2 text-sm text-brand-muted">
        <div>
          <dt className="font-bold text-brand-text">Status</dt>
          <dd>{status}</dd>
        </div>
        <div>
          <dt className="font-bold text-brand-text">Source</dt>
          <dd className="break-all">{emblem.secureUrl}</dd>
        </div>
        <div>
          <dt className="font-bold text-brand-text">Natural dimensions</dt>
          <dd>
            {dimensions
              ? `${dimensions.width} × ${dimensions.height}`
              : 'Unavailable'}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default CloudinaryImageTest;
