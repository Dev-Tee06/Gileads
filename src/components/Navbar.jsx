import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES, LAUNDRY_SERVICE } from '../data/siteData';

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);

  const navRef = useRef(null);
  const location = useLocation();

  const closeMenus = () => {
    setServicesOpen(false);
    setSubOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileSubOpen(false);
  };

  useEffect(() => {
    closeMenus();
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesOpen(false);
        setSubOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white text-[#10233F] border-b border-[#10233F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center font-bold text-[#10233F] tracking-tight"
          aria-label="Gileads Cleaning Services home"
        >
          <img
            src="/gileads-logo.png"
            alt="Gileads Cleaning Services"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-bold">
          <Link to="/" className="hover:underline underline-offset-4">
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen((prev) => !prev);
                setSubOpen(false);
              }}
              aria-expanded={servicesOpen}
              className="flex items-center gap-1 hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 mt-3 w-72 bg-white border border-[#10233F] rounded shadow-luxury py-2 z-50">
                <Link
                  to="/services"
                  className="block px-4 py-2 text-xs uppercase tracking-widest border-b border-[#10233F]/20 hover:bg-[#10233F] hover:text-[#25D366]"
                >
                  All 8 Services Overview
                </Link>
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={svc.route}
                    className="flex items-center justify-between px-4 py-2 text-sm font-bold hover:bg-[#10233F] hover:text-[#25D366]"
                  >
                    <span>{svc.title}</span>
                    <span className="text-xs opacity-75">{svc.number}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Subscription Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSubOpen((prev) => !prev);
                setServicesOpen(false);
              }}
              aria-expanded={subOpen}
              className="flex items-center gap-1 hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Subscription</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${subOpen ? 'rotate-180' : ''}`} />
            </button>

            {subOpen && (
              <div className="absolute left-0 mt-3 w-64 bg-white border border-[#10233F] rounded shadow-luxury py-2 z-50">
                <Link
                  to={LAUNDRY_SERVICE.route}
                  className="block px-4 py-2.5 text-sm font-bold hover:bg-[#10233F] hover:text-[#25D366]"
                >
                  Laundry Care &amp; Plans
                </Link>
                <Link
                  to="/subscription"
                  className="block px-4 py-2.5 text-sm font-bold hover:bg-[#10233F] hover:text-[#25D366]"
                >
                  Subscribe to a Plan
                </Link>
              </div>
            )}
          </div>

          <Link to="/pricing" onClick={closeMenus} className="hover:underline underline-offset-4">
            Pricing
          </Link>

          <Link to="/tips" onClick={closeMenus} className="hover:underline underline-offset-4">
            Tips
          </Link>

          <Link to="/industrial-waitlist" onClick={closeMenus} className="hover:underline underline-offset-4">
            Industrial Waitlist
          </Link>

          <Link
            to="/book"
            className="ml-2 px-5 py-2.5 rounded bg-[#10233F] text-[#25D366] font-bold hover:bg-white hover:text-[#10233F] border border-[#10233F] transition-colors"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/book"
            className="px-3.5 py-2 rounded bg-[#10233F] text-[#25D366] text-xs font-bold border border-[#10233F]"
          >
            Book Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="p-2 rounded border border-[#10233F] bg-white text-[#10233F]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#10233F] border-t border-[#10233F] px-4 py-5 space-y-3 font-bold max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Link to="/" onClick={closeMenus} className="block py-2 border-b border-[#10233F]/20">
            Home
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between py-2 border-b border-[#10233F]/20"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pl-3 py-2 space-y-2 border-b border-[#10233F]/20">
                <Link to="/services" onClick={closeMenus} className="block text-xs uppercase tracking-wider py-1">
                  All Services
                </Link>
                {SERVICES.map((svc) => (
                  <Link key={svc.slug} to={svc.route} onClick={closeMenus} className="block text-sm py-1">
                    {svc.number}. {svc.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setMobileSubOpen((prev) => !prev)}
              className="w-full flex items-center justify-between py-2 border-b border-[#10233F]/20"
            >
              <span>Subscription</span>
              <ChevronDown className={`w-4 h-4 ${mobileSubOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileSubOpen && (
              <div className="pl-3 py-2 space-y-2 border-b border-[#10233F]/20">
                <Link to="/laundry" onClick={closeMenus} className="block text-sm py-1">
                  Laundry Care &amp; Plans
                </Link>
                <Link to="/subscription" onClick={closeMenus} className="block text-sm py-1">
                  Subscribe to a Plan
                </Link>
              </div>
            )}
          </div>

          <Link to="/pricing" onClick={closeMenus} className="block py-2 border-b border-[#10233F]/20">
            Pricing
          </Link>

          <Link to="/tips" onClick={closeMenus} className="block py-2 border-b border-[#10233F]/20">
            Cleaning Tips
          </Link>

          <Link to="/industrial-waitlist" onClick={closeMenus} className="block py-2 border-b border-[#10233F]/20">
            Industrial Waitlist
          </Link>

          <Link
            to="/book"
            onClick={closeMenus}
            className="block w-full text-center py-3 rounded bg-[#10233F] text-[#25D366] mt-3"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
