import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="bg-white py-24 min-h-[70vh] flex items-center">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
          404 — Page Not Found
        </span>
        <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#10233F]">
          Nothing to Clean Here
        </h1>
        <p className="text-base text-[#10233F]/80">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/services"
            className="px-6 py-3 rounded bg-white text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#25D366] transition-colors"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
