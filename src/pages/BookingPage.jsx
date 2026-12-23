import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import { submitToChannels, validateEmail, validatePhone } from '../utils/formSubmit';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialService = searchParams.get('service') || 'home-cleaning';

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: initialService,
    location: '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!validatePhone(form.phone)) next.phone = 'Enter a valid Lagos/Nigerian phone number.';
    if (!validateEmail(form.email)) next.email = 'Enter a valid email address.';
    if (!form.location.trim()) next.location = 'Enter your area or street in Lagos.';
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const serviceObj = SERVICES.find((s) => s.slug === form.service);
    const result = await submitToChannels({
      formType: 'Cleaning Booking',
      data: {
        Name: form.fullName,
        Phone: form.phone,
        Email: form.email,
        Service: serviceObj ? serviceObj.title : form.service,
        Location: form.location,
        'Preferred Date': form.preferredDate,
        Notes: form.notes || 'None',
      },
    });
    setSubmitting(false);

    navigate('/thank-you/booking', {
      state: {
        formData: form,
        serviceTitle: serviceObj ? serviceObj.title : form.service,
        result,
      },
    });
  };

  return (
    <div className="bg-[#F3FAF5] py-16 lg:py-22 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#10233F] rounded p-6 sm:p-10 shadow-luxury">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest mb-4">
            Book a Cleaning
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#10233F] mb-3">
            Schedule Your Service
          </h1>
          <p className="text-sm sm:text-base text-[#10233F]/80 mb-8">
            Complete the form below to send your booking request via email, WhatsApp, and our scheduling sheet.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="Adebayo Ogunleye"
                />
                {errors.fullName && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="+234 800 000 0000"
                />
                {errors.phone && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Service Type *
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                >
                  {SERVICES.filter((s) => !s.isWaitlist).map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Lagos Area / Address *
                </label>
                <input
                  id="location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="Lekki Phase 1, Victoria Island, Ikeja..."
                />
                {errors.location && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.location}</p>}
              </div>

              <div>
                <label htmlFor="preferredDate" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Preferred Date *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                />
                {errors.preferredDate && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.preferredDate}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Space Details &amp; Notes (Optional)
              </label>
              <textarea
                id="notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                placeholder="Number of rooms, floor type, or access instructions..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting Booking...' : 'Submit Booking Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
