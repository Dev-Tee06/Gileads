import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import TiltFrame from '../components/TiltFrame';
import ServiceScene from '../components/scenes/SceneRegistry';
import { SERVICES, LAUNDRY_SERVICE } from '../data/siteData';

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] border border-[#10233F] text-xs font-bold uppercase tracking-widest mb-4">
            Services Directory
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#10233F] mb-4">
            All Cleaning &amp; Laundry Services
          </h1>
          <p className="text-base sm:text-lg text-[#10233F]/80 leading-relaxed">
            Explore all eight specialized cleaning divisions plus scheduled laundry care for homes, offices, and facilities in Lagos.
          </p>
        </div>

        <div className="space-y-10">
          {SERVICES.map((svc) => (
            <div
              key={svc.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#10233F] rounded p-6 sm:p-8 bg-[#F3FAF5] shadow-luxury-sm"
            >
              <div className="lg:col-span-6">
                <TiltFrame maxTilt={3.5}>
                  <ServiceScene sceneKey={svc.sceneKey} />
                </TiltFrame>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold">
                  Service {svc.number}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#10233F]">
                  {svc.title}
                </h2>
                <p className="text-sm sm:text-base text-[#10233F]/85 leading-relaxed">
                  {svc.shortDesc}
                </p>
                <ul className="space-y-1.5 text-sm text-[#10233F]">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10233F] mt-2 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    to={svc.route}
                    className="px-5 py-2.5 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Open Service Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={svc.isWaitlist ? '/industrial-waitlist' : `/book?service=${svc.slug}`}
                    className="px-5 py-2.5 rounded bg-white text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-white transition-colors"
                  >
                    {svc.isWaitlist ? 'Join Waitlist' : 'Book This Service'}
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Laundry Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#10233F] rounded p-6 sm:p-8 bg-white shadow-luxury-sm">
            <div className="lg:col-span-6">
              <TiltFrame maxTilt={3.5}>
                <ServiceScene sceneKey="laundry" />
              </TiltFrame>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold">
                Garment Care
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#10233F]">
                {LAUNDRY_SERVICE.title}
              </h2>
              <p className="text-sm sm:text-base text-[#10233F]/85 leading-relaxed">
                {LAUNDRY_SERVICE.shortDesc}
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/laundry"
                  className="px-5 py-2.5 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center gap-2"
                >
                  <span>View Laundry Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/subscription"
                  className="px-5 py-2.5 rounded bg-[#10233F] text-[#25D366] font-bold text-sm border border-[#10233F]"
                >
                  Subscribe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
