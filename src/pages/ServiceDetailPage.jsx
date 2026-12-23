import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import TiltFrame from '../components/TiltFrame';
import ServiceScene from '../components/scenes/SceneRegistry';
import { SERVICES } from '../data/siteData';
import { SERVICE_PRICING, formatNaira } from '../data/prices';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;

  const pricing = SERVICE_PRICING[service.slug];

  return (
    <div className="bg-white py-14 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#10233F] mb-8 hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold">
              Service {service.number}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F]">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#10233F]/85 leading-relaxed">
              {service.shortDesc}
            </p>

            {/* Scope / Deliverables */}
            <div className="bg-[#F3FAF5] border border-[#10233F] rounded p-6 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#10233F]">
                What Is Covered
              </h2>
              <ul className="space-y-2.5 text-sm text-[#10233F]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded bg-[#25D366] border border-[#10233F] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#10233F]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editable Pricing Block (only displays price if confirmed) */}
            <div className="border border-[#10233F] rounded p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#10233F]/70">
                  {pricing?.unit || 'Custom Quote'}
                </p>
                <p className="font-display text-2xl font-bold text-[#10233F]">
                  {pricing?.displayText || (!pricing?.confirm ? formatNaira(pricing?.price) : 'Quote on request')}
                </p>
                {pricing?.note && (
                  <p className="text-xs text-[#10233F]/75 mt-1">{pricing.note}</p>
                )}
              </div>

              <Link
                to={service.isWaitlist ? '/industrial-waitlist' : `/book?service=${service.slug}`}
                className="px-6 py-3 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>{service.isWaitlist ? 'Join Industrial Waitlist' : 'Book This Service'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TiltFrame maxTilt={4} className="rounded shadow-luxury bg-white p-2 border border-[#10233F]">
              <ServiceScene sceneKey={service.sceneKey} />
            </TiltFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
