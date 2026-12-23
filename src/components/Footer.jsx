import { Link } from 'react-router-dom';
import { BRAND, SERVICES, LAUNDRY_SERVICE } from '../data/siteData';

export default function Footer() {
  const { phone, whatsapp, email, hours, address } = BRAND.contact;

  return (
    <footer className="bg-[#10233F] text-white border-t border-[#10233F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/gileads-logo.png"
                alt="Gileads Cleaning Services"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              {BRAND.tagline}
            </p>
            <p className="text-xs uppercase tracking-widest text-[#25D366] font-semibold">
              {BRAND.city}
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#25D366] mb-4">
              Cleaning Services
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link to={svc.route} className="hover:text-[#25D366] transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscriptions & Forms */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#25D366] mb-4">
              Plans &amp; Bookings
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to={LAUNDRY_SERVICE.route} className="hover:text-[#25D366] transition-colors">
                  Laundry &amp; Garment Care
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#25D366] transition-colors">
                  Pricing &amp; Estimator
                </Link>
              </li>
              <li>
                <Link to="/tips" className="hover:text-[#25D366] transition-colors">
                  Cleaning Tips
                </Link>
              </li>
              <li>
                <Link to="/subscription" className="hover:text-[#25D366] transition-colors">
                  Subscription Plans
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#25D366] transition-colors">
                  Book a Cleaning
                </Link>
              </li>
              <li>
                <Link to="/industrial-waitlist" className="hover:text-[#25D366] transition-colors">
                  Industrial Waiting List
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#25D366] transition-colors">
                  All Services Overview
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column (Only shows confirmed details; [CONFIRM] items remain hidden) */}
          <div>
            <h3 className="font-display text-xl font-semibold text-[#25D366] mb-4">
              Lagos Operations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>Service Area: Lagos, Nigeria</li>
              {!phone.confirm && phone.value && (
                <li>
                  Phone:{' '}
                  <a href={`tel:${phone.value}`} className="text-[#25D366] hover:underline">
                    {phone.value}
                  </a>
                </li>
              )}
              {!whatsapp.confirm && whatsapp.value && (
                <li>
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${whatsapp.value.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    {whatsapp.value}
                  </a>
                </li>
              )}
              {!email.confirm && email.value && (
                <li>
                  Email:{' '}
                  <a href={`mailto:${email.value}`} className="text-[#25D366] hover:underline">
                    {email.value}
                  </a>
                </li>
              )}
              {!hours.confirm && hours.value && <li>Hours: {hours.value}</li>}
              {!address.confirm && address.value && <li>Office: {address.value}</li>}
            </ul>
            <div className="mt-6">
              <Link
                to="/book"
                className="inline-block px-5 py-2.5 rounded bg-[#25D366] text-[#10233F] text-sm font-bold hover:bg-white transition-colors"
              >
                Request a Booking
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. Lagos, Nigeria.</p>
          <p>All cleaning &amp; laundry schedules arranged directly with our Lagos team.</p>
        </div>
      </div>
    </footer>
  );
}
