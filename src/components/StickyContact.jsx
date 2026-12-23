import { MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/siteData';

export default function StickyContact() {
  const whatsapp = BRAND.contact.whatsapp;
  const phone = BRAND.contact.phone;
  const cleanWa = whatsapp.value.replace(/\D/g, '');
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent('Hello Gileads Cleaning Services, I would like to book a service in Lagos.')}`
    : null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      {!phone.confirm && phone.value && (
        <a
          href={`tel:${phone.value}`}
          aria-label="Call Gileads Cleaning Services"
          className="flex items-center gap-2 px-4 py-3 rounded bg-white text-[#10233F] border border-[#10233F] shadow-luxury text-xs font-bold hover:bg-[#25D366] transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">Call</span>
        </a>
      )}

      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2 px-4 py-3 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] shadow-luxury text-xs font-bold hover:bg-[#10233F] hover:text-[#25D366] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <Link
          to="/book"
          aria-label="Book or message Gileads"
          className="flex items-center gap-2 px-4 py-3 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] shadow-luxury text-xs font-bold hover:bg-[#10233F] hover:text-[#25D366] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp / Book</span>
        </Link>
      )}
    </div>
  );
}
