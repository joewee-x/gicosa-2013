import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-neutral px-4 py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-[1] w-full">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
