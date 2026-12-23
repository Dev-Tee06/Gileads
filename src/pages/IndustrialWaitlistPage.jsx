import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitToChannels, validateEmail, validatePhone } from '../utils/formSubmit';

export default function IndustrialWaitlistPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    location: '',
    facilityNotes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.companyName.trim()) next.companyName = 'Enter your company or plant name.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Enter a contact person.';
    if (!validatePhone(form.phone)) next.phone = 'Enter a valid phone number.';
    if (!validateEmail(form.email)) next.email = 'Enter a valid work email address.';
    if (!form.location.trim()) next.location = 'Enter the industrial zone or Lagos address.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const result = await submitToChannels({
      formType: 'Industrial Cleaning Waitlist',
      data: {
        Company: form.companyName,
        'Contact Person': form.contactPerson,
        Phone: form.phone,
        Email: form.email,
        Location: form.location,
        'Facility Notes': form.facilityNotes || 'None',
      },
    });
    setSubmitting(false);

    navigate('/thank-you/waitlist', {
      state: {
        formData: form,
        result,
      },
    });
  };

  return (
    <div className="bg-[#F3FAF5] py-16 lg:py-22 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#10233F] rounded p-6 sm:p-10 shadow-luxury">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest mb-4">
            Industrial Cleaning
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#10233F] mb-3">
            Join the Industrial Waiting List
          </h1>
          <p className="text-sm sm:text-base text-[#10233F]/80 mb-8">
            Register your factory, warehouse, conveyor bay, or tank facility in Lagos for priority onboarding.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="companyName" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Company / Facility Name *
                </label>
                <input
                  id="companyName"
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="Lagos Manufacturing Ltd"
                />
                {errors.companyName && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.companyName}</p>}
              </div>

              <div>
                <label htmlFor="contactPerson" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Contact Person *
                </label>
                <input
                  id="contactPerson"
                  type="text"
                  value={form.contactPerson}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="Operations Manager"
                />
                {errors.contactPerson && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.contactPerson}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="indPhone" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="indPhone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="+234 800 000 0000"
                />
                {errors.phone && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="indEmail" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Work Email *
                </label>
                <input
                  id="indEmail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                  placeholder="operations@company.com"
                />
                {errors.email && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="indLocation" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Facility Location in Lagos *
              </label>
              <input
                id="indLocation"
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                placeholder="Ikeja Industrial Estate, Apapa, Amuwo-Odofin..."
              />
              {errors.location && <p className="text-xs font-semibold text-[#10233F] mt-1 bg-[#25D366] px-2 py-1 rounded">{errors.location}</p>}
            </div>

            <div>
              <label htmlFor="facilityNotes" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Facility Scope (Optional)
              </label>
              <textarea
                id="facilityNotes"
                rows={4}
                value={form.facilityNotes}
                onChange={(e) => setForm({ ...form, facilityNotes: e.target.value })}
                className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                placeholder="Plant size, tanks, conveyor lines, or shutdown windows..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Joining Waitlist...' : 'Join Industrial Waiting List'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
