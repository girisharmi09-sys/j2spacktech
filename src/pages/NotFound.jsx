import React from 'react';
import { ArrowLeft, PackageX } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-dark text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-8">
        <BrandLogo light />
      </div>

      <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-electric mb-6">
        <PackageX className="w-8 h-8" />
      </div>

      <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">404</h1>
      <p className="mt-3 text-xl font-semibold text-silver">Page Not Found</p>
      <p className="mt-2 text-sm sm:text-base text-silver/70 max-w-md">
        The page you are looking for does not exist or has been moved. Return to the J2S Packtech
        homepage to explore our packaging solutions.
      </p>

      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-electric hover:bg-electric-hover text-white font-semibold text-sm shadow-glow transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </a>
    </div>
  );
}
