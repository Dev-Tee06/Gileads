import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import TiltFrame from '../components/TiltFrame';
import ServiceScene from '../components/scenes/SceneRegistry';
import BeforeAfterSlider from '../components/scenes/BeforeAfterSlider';
import { SERVICES, LAUNDRY_SERVICE, HEALTH_STATS, HOW_IT_WORKS } from '../data/siteData';
import { SERVICE_PRICING, formatNaira } from '../data/prices';

export default function HomePage() {
  const marqueeItems = [...SERVICES, LAUNDRY_SERVICE];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#10233F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-3 py-1 rounded bg-[#25D366] border border-[#10233F] text-xs font-bold uppercase tracking-widest text-[#10233F]">
              Lagos, Nigeria
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F] leading-[1.05]">
              Refined Spaces. Disciplined Care.
            </h1>
            <p className="text-base sm:text-lg text-[#10233F]/80 leading-relaxed">
              Gileads Cleaning Services delivers structured residential, commercial,
              post-construction, fumigation, and laundry care across Lagos.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/book"
                className="px-6 py-3.5 rounded bg-[#25D366] text-[#10233F] font-bold border border-[#10233F] shadow-luxury-sm hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center gap-2"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="px-6 py-3.5 rounded bg-white text-[#10233F] font-bold border border-[#10233F] hover:bg-[#25D366] transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TiltFrame maxTilt={4} className="rounded shadow-luxury bg-white p-2 border border-[#10233F]">
              <ServiceScene sceneKey="home" />
            </TiltFrame>
          </div>
        </div>
      </section>

      {/* Moving Services Strip */}
      <section aria-label="Services marquee" className="bg-[#F3FAF5] border-b border-[#10233F] overflow-hidden py-3.5">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <Link
              key={`${item.slug}-${idx}`}
              to={item.route}
              className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#10233F] whitespace-nowrap hover:underline"
            >
              <span className="w-2 h-2 rounded-full bg-[#10233F]" />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Service Grid */}
      <section className="bg-[#F3FAF5] py-20 border-b border-[#10233F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#10233F]/70 mb-2">
                Eight Core Services &amp; Laundry
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#10233F]">
                Tailored to Every Surface
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#10233F] underline underline-offset-4 hover:opacity-75"
            >
              <span>View all service details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((svc) => {
              const pricing = SERVICE_PRICING[svc.slug];
              return (
                <div
                  key={svc.slug}
                  className="bg-white border border-[#10233F] rounded p-5 shadow-luxury-sm flex flex-col justify-between"
                >
                  <div>
                    <TiltFrame maxTilt={4} className="mb-5">
                      <ServiceScene sceneKey={svc.sceneKey} />
                    </TiltFrame>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F]">
                        {svc.number}
                      </span>
                      {!pricing?.confirm && (
                        <span className="text-xs font-bold text-[#10233F]">
                          {pricing?.displayText || formatNaira(pricing?.price)}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#10233F] mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#10233F]/80 leading-relaxed mb-5">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#10233F]/15 flex items-center justify-between">
                    <Link
                      to={svc.route}
                      className="text-sm font-bold text-[#10233F] inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                    >
                      <span>View Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={svc.isWaitlist ? '/industrial-waitlist' : `/book?service=${svc.slug}`}
                      className="px-3.5 py-1.5 rounded bg-[#10233F] text-[#25D366] text-xs font-bold hover:bg-[#25D366] hover:text-[#10233F] border border-[#10233F] transition-colors"
                    >
                      {svc.isWaitlist ? 'Join Waitlist' : 'Book'}
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* Laundry Card */}
            <div className="bg-white border border-[#10233F] rounded p-5 shadow-luxury-sm flex flex-col justify-between">
              <div>
                <TiltFrame maxTilt={4} className="mb-5">
                  <ServiceScene sceneKey="laundry" />
                </TiltFrame>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F]">
                    LAUNDRY
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#10233F] mb-2">
                  {LAUNDRY_SERVICE.title}
                </h3>
                <p className="text-sm text-[#10233F]/80 leading-relaxed mb-5">
                  {LAUNDRY_SERVICE.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#10233F]/15 flex items-center justify-between">
                <Link
                  to="/laundry"
                  className="text-sm font-bold text-[#10233F] inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>View Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/subscription"
                  className="px-3.5 py-1.5 rounded bg-[#10233F] text-[#25D366] text-xs font-bold hover:bg-[#25D366] hover:text-[#10233F] border border-[#10233F] transition-colors"
                >
                  Subscribe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Statistics with Verified Source Links */}
      <section className="bg-white py-20 border-b border-[#10233F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#10233F]/70 mb-2">
              Public Health Context
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#10233F]">
              Why Routine Indoor Care Matters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HEALTH_STATS.map((item) => (
              <article
                key={item.id}
                className="bg-[#F3FAF5] border border-[#10233F] rounded p-6 flex flex-col justify-between shadow-luxury-sm"
              >
                <div>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[#10233F] mb-2">
                    {item.stat}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#10233F] mb-3">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[#10233F]/80 leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10233F] underline underline-offset-4 hover:opacity-75"
                >
                  <span>Source: {item.sourceName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After Slider */}
      <section className="bg-[#F3FAF5] py-20 border-b border-[#10233F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#10233F]/70 mb-2">
              Visual Standard
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#10233F] mb-3">
              Before &amp; After
            </h2>
            <p className="text-sm sm:text-base text-[#10233F]/80">
              Drag the handle across the room illustration to compare untreated surfaces with a finished Gileads clean.
            </p>
          </div>

          <TiltFrame maxTilt={2.5}>
            <BeforeAfterSlider />
          </TiltFrame>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#10233F]/70 mb-2">
              Simple Process
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#10233F]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="border border-[#10233F] rounded p-6 bg-white shadow-luxury-sm"
              >
                <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold mb-4">
                  Step {item.step}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#10233F] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#10233F]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
