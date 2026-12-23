import { Link, useLocation } from 'react-router-dom';
import { Check, MessageCircle, ArrowLeft } from 'lucide-react';

const COPY = {
  booking: {
    badge: 'Booking Received',
    title: 'Thank You for Your Booking Request',
    desc: 'Your cleaning request has been recorded. Use the WhatsApp button below to open your pre-filled summary with our Lagos team.',
  },
  subscription: {
    badge: 'Subscription Received',
    title: 'Thank You for Subscribing',
    desc: 'Your laundry plan request has been recorded. Use the WhatsApp button below to confirm your first Lagos pickup.',
  },
  waitlist: {
    badge: 'Waitlist Confirmed',
    title: 'You Are on the Industrial Waiting List',
    desc: 'Your facility details have been recorded for priority industrial onboarding in Lagos.',
  },
};

export default function ThankYouPage({ type = 'booking' }) {
  const location = useLocation();
  const state = location.state || {};
  const copy = COPY[type] || COPY.booking;
  const whatsappUrl = state.result?.whatsappUrl;

  return (
    <div className="bg-[#F3FAF5] py-20 min-h-[75vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white border border-[#10233F] rounded p-8 sm:p-12 shadow-luxury text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#25D366] border-2 border-[#10233F] flex items-center justify-center">
            <Check className="w-7 h-7 text-[#10233F]" />
          </div>

          <span className="inline-block px-3 py-1 rounded bg-[#25D366] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
            {copy.badge}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#10233F]">
            {copy.title}
          </h1>

          <p className="text-sm sm:text-base text-[#10233F]/80 leading-relaxed">
            {copy.desc}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Summary on WhatsApp</span>
              </a>
            )}

            <Link
              to="/"
              className="px-6 py-3.5 rounded bg-white text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#25D366] transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
