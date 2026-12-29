import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-neutral px-4 py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green/10 blur-3xl"
        aria-hidden="true"
      />
      <Link
        to="/"
        className="fixed left-6 top-6 z-10 inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-bold text-brand-text shadow-card transition-colors hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
      <div className="relative z-[1] w-full">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
