import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import {
  HOMECARE_PRICES,
  HOMECARE_VISIT_OPTIONS,
  LAUNDRY_SUBSCRIPTION_PLANS,
  formatNaira,
} from '../data/prices';
import { submitToChannels, validatePhone } from '../utils/formSubmit';

const SUBSCRIPTION_RULES = [
  'Paid monthly upfront.',
  'Plan price is confirmed after assessment.',
  'A visit Gileads misses comes off the next payment.',
  'Deep and move-in/out cleaning, laundry and fumigation are extra.',
];

export default function SubscriptionPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'laundry' || searchParams.get('plan') ? 'laundry' : 'cleaning';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Cleaning (HomeCare) Form State
  const [cleaningForm, setCleaningForm] = useState({
    plan: 'HomeCare',
    propertyType: 'Mini Flat',
    visits: '2 visits / month',
    name: '',
    phone: '',
    area: '',
    preferredDaysTimes: '',
    startDate: '',
    notes: '',
  });
  const [cleaningErrors, setCleaningErrors] = useState({});
  const [cleaningSubmitting, setCleaningSubmitting] = useState(false);
  const [cleaningSuccess, setCleaningSuccess] = useState(null);

  // Laundry (Wash+Iron) Form State
  const [laundryForm, setLaundryForm] = useState({
    plan: searchParams.get('plan') || 'Laundry 10',
    propertyType: 'Apartment / Residence',
    basket: 'Standard Monthly Basket',
    name: '',
    phone: '',
    area: '',
    preferredDaysTimes: '',
    startDate: '',
    notes: '',
  });
  const [laundryErrors, setLaundryErrors] = useState({});
  const [laundrySubmitting, setLaundrySubmitting] = useState(false);
  const [laundrySuccess, setLaundrySuccess] = useState(null);

  const validateCommon = (form) => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Enter your name.';
    if (!validatePhone(form.phone)) errs.phone = 'Enter a valid phone or WhatsApp number.';
    if (!form.area.trim()) errs.area = 'Enter your Lagos area.';
    if (!form.preferredDaysTimes.trim()) errs.preferredDaysTimes = 'Enter preferred days and times.';
    if (!form.startDate) errs.startDate = 'Select a start date.';
    return errs;
  };

  const handleCleaningSubmit = async (e) => {
    e.preventDefault();
    const errs = validateCommon(cleaningForm);
    setCleaningErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setCleaningSubmitting(true);
    const result = await submitToChannels({
      formType: 'HomeCare Cleaning Subscription',
      data: {
        Plan: cleaningForm.plan,
        'Property Type': cleaningForm.propertyType,
        Visits: cleaningForm.visits,
        Name: cleaningForm.name,
        'Phone/WhatsApp': cleaningForm.phone,
        Area: cleaningForm.area,
        'Preferred Days & Times': cleaningForm.preferredDaysTimes,
        'Start Date': cleaningForm.startDate,
        Notes: cleaningForm.notes || 'None',
      },
    });
    setCleaningSubmitting(false);
    setCleaningSuccess(result);
  };

  const handleLaundrySubmit = async (e) => {
    e.preventDefault();
    const errs = validateCommon(laundryForm);
    setLaundryErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLaundrySubmitting(true);
    const result = await submitToChannels({
      formType: 'Laundry Subscription',
      data: {
        Plan: laundryForm.plan,
        'Property Type': laundryForm.propertyType,
        Basket: laundryForm.basket,
        Name: laundryForm.name,
        'Phone/WhatsApp': laundryForm.phone,
        Area: laundryForm.area,
        'Preferred Days & Times': laundryForm.preferredDaysTimes,
        'Start Date': laundryForm.startDate,
        Notes: laundryForm.notes || 'None',
      },
    });
    setLaundrySubmitting(false);
    setLaundrySuccess(result);
  };

  return (
    <div className="bg-[#F3FAF5] py-14 lg:py-20 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
            Monthly Plans
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F]">
            Cleaning that fits into your month.
          </h1>
        </div>

        {/* Two Tabs */}
        <div role="tablist" aria-label="Subscription types" className="inline-flex rounded border border-[#10233F] bg-white p-1">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cleaning'}
            onClick={() => setActiveTab('cleaning')}
            className={`px-6 py-3 rounded text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'cleaning'
                ? 'bg-[#25D366] text-[#10233F] border border-[#10233F]'
                : 'text-[#10233F] hover:bg-[#25D366]'
            }`}
          >
            Cleaning (HomeCare)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'laundry'}
            onClick={() => setActiveTab('laundry')}
            className={`px-6 py-3 rounded text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'laundry'
                ? 'bg-[#25D366] text-[#10233F] border border-[#10233F]'
                : 'text-[#10233F] hover:bg-[#25D366]'
            }`}
          >
            Laundry (Wash+Iron)
          </button>
        </div>

        {/* TAB 1: CLEANING (HOMECARE) */}
        {activeTab === 'cleaning' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-[#10233F] rounded p-6 shadow-luxury-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-3xl font-bold text-[#10233F]">
                    HomeCare Monthly Visits
                  </h2>
                  <div className="flex gap-2 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded bg-[#25D366] border border-[#10233F]">
                      2 visits saves 10%
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#25D366] border border-[#10233F]">
                      4 visits saves 15%
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto border border-[#10233F] rounded">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#25D366] text-[#10233F] border-b border-[#10233F] text-xs uppercase tracking-wider">
                        <th className="py-3 px-4 font-bold">Property</th>
                        <th className="py-3 px-4 font-bold">1 Visit / mo</th>
                        <th className="py-3 px-4 font-bold">2 Visits / mo</th>
                        <th className="py-3 px-4 font-bold">4 Visits / mo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#10233F]/15">
                      {HOMECARE_PRICES.map((row) => (
                        <tr key={row.id} className="hover:bg-[#25D366]/60">
                          <td className="py-3.5 px-4 font-bold">{row.property}</td>
                          <td className="py-3.5 px-4 font-semibold">{formatNaira(row.visits1)}</td>
                          <td className="py-3.5 px-4 font-semibold">{formatNaira(row.visits2)}</td>
                          <td className="py-3.5 px-4 font-semibold">{formatNaira(row.visits4)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Rules */}
              <div className="bg-white border border-[#10233F] rounded p-6 space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#10233F]">Plan Rules</h3>
                <ul className="space-y-2 text-sm text-[#10233F]">
                  {SUBSCRIPTION_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10233F] mt-2 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* HomeCare Sign-up Form */}
            <div className="lg:col-span-5 bg-white border border-[#10233F] rounded p-6 sm:p-8 shadow-luxury">
              {cleaningSuccess ? (
                <div className="text-center space-y-5 py-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#25D366] border-2 border-[#10233F] flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#10233F]" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#10233F]">
                    Plan Request Received
                  </h3>
                  <p className="text-sm text-[#10233F]/85 leading-relaxed">
                    Thank you. We will confirm your plan and send your payment details shortly.
                  </p>
                  <a
                    href={cleaningSuccess.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Summary to WhatsApp</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleCleaningSubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-3xl font-bold text-[#10233F]">
                    Join HomeCare
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hc-property" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Property Type
                      </label>
                      <select
                        id="hc-property"
                        value={cleaningForm.propertyType}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, propertyType: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      >
                        {HOMECARE_PRICES.map((p) => (
                          <option key={p.id} value={p.property}>{p.property}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="hc-visits" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Visits per Month
                      </label>
                      <select
                        id="hc-visits"
                        value={cleaningForm.visits}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, visits: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      >
                        {HOMECARE_VISIT_OPTIONS.map((v) => (
                          <option key={v.key} value={v.label}>{v.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hc-name" className="block text-xs font-bold uppercase tracking-wider mb-1">
                      Name *
                    </label>
                    <input
                      id="hc-name"
                      type="text"
                      value={cleaningForm.name}
                      onChange={(e) => setCleaningForm({ ...cleaningForm, name: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      placeholder="Your full name"
                    />
                    {cleaningErrors.name && <p className="text-xs font-semibold mt-1">{cleaningErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hc-phone" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="hc-phone"
                        type="tel"
                        value={cleaningForm.phone}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="+234 800 000 0000"
                      />
                      {cleaningErrors.phone && <p className="text-xs font-semibold mt-1">{cleaningErrors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="hc-area" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Lagos Area *
                      </label>
                      <input
                        id="hc-area"
                        type="text"
                        value={cleaningForm.area}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, area: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="Lekki, Ikoyi, Ikeja..."
                      />
                      {cleaningErrors.area && <p className="text-xs font-semibold mt-1">{cleaningErrors.area}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hc-days" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Preferred Days &amp; Times *
                      </label>
                      <input
                        id="hc-days"
                        type="text"
                        value={cleaningForm.preferredDaysTimes}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, preferredDaysTimes: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="Saturdays, 9am"
                      />
                      {cleaningErrors.preferredDaysTimes && <p className="text-xs font-semibold mt-1">{cleaningErrors.preferredDaysTimes}</p>}
                    </div>
                    <div>
                      <label htmlFor="hc-start" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Start Date *
                      </label>
                      <input
                        id="hc-start"
                        type="date"
                        value={cleaningForm.startDate}
                        onChange={(e) => setCleaningForm({ ...cleaningForm, startDate: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      />
                      {cleaningErrors.startDate && <p className="text-xs font-semibold mt-1">{cleaningErrors.startDate}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hc-notes" className="block text-xs font-bold uppercase tracking-wider mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="hc-notes"
                      rows={2}
                      value={cleaningForm.notes}
                      onChange={(e) => setCleaningForm({ ...cleaningForm, notes: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={cleaningSubmitting}
                    className="w-full py-3.5 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors cursor-pointer"
                  >
                    {cleaningSubmitting ? 'Submitting...' : 'Join Now'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: LAUNDRY (WASH+IRON) — No discount claimed */}
        {activeTab === 'laundry' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {LAUNDRY_SUBSCRIPTION_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white border border-[#10233F] rounded p-5 shadow-luxury-sm flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#10233F]/70 mb-1">
                        {plan.serviceType}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-[#10233F]">
                        {plan.name}
                      </h2>
                      <p className="font-display text-3xl font-bold text-[#10233F] my-3">
                        {formatNaira(plan.price)}
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#10233F] mb-4">
                        {plan.items.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10233F] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLaundryForm({ ...laundryForm, plan: plan.name })}
                      className={`w-full py-2 rounded text-xs font-bold border border-[#10233F] cursor-pointer ${
                        laundryForm.plan === plan.name
                          ? 'bg-[#25D366] text-[#10233F]'
                          : 'bg-white text-[#10233F] hover:bg-[#25D366]'
                      }`}
                    >
                      {laundryForm.plan === plan.name ? 'Selected' : `Choose ${plan.name}`}
                    </button>
                  </div>
                ))}
              </div>

              {/* Rules */}
              <div className="bg-white border border-[#10233F] rounded p-6 space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#10233F]">Plan Rules</h3>
                <ul className="space-y-2 text-sm text-[#10233F]">
                  {SUBSCRIPTION_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10233F] mt-2 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Laundry Sign-up Form */}
            <div className="lg:col-span-5 bg-white border border-[#10233F] rounded p-6 sm:p-8 shadow-luxury">
              {laundrySuccess ? (
                <div className="text-center space-y-5 py-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#25D366] border-2 border-[#10233F] flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#10233F]" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#10233F]">
                    Plan Request Received
                  </h3>
                  <p className="text-sm text-[#10233F]/85 leading-relaxed">
                    Thank you. We will confirm your plan and send your payment details shortly.
                  </p>
                  <a
                    href={laundrySuccess.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Summary to WhatsApp</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleLaundrySubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-3xl font-bold text-[#10233F]">
                    Join Laundry Plan
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ld-plan" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Laundry Plan
                      </label>
                      <select
                        id="ld-plan"
                        value={laundryForm.plan}
                        onChange={(e) => setLaundryForm({ ...laundryForm, plan: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      >
                        {LAUNDRY_SUBSCRIPTION_PLANS.map((p) => (
                          <option key={p.id} value={p.name}>{p.name} ({formatNaira(p.price)})</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ld-property" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Property Type
                      </label>
                      <input
                        id="ld-property"
                        type="text"
                        value={laundryForm.propertyType}
                        onChange={(e) => setLaundryForm({ ...laundryForm, propertyType: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ld-name" className="block text-xs font-bold uppercase tracking-wider mb-1">
                      Name *
                    </label>
                    <input
                      id="ld-name"
                      type="text"
                      value={laundryForm.name}
                      onChange={(e) => setLaundryForm({ ...laundryForm, name: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      placeholder="Your full name"
                    />
                    {laundryErrors.name && <p className="text-xs font-semibold mt-1">{laundryErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ld-phone" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="ld-phone"
                        type="tel"
                        value={laundryForm.phone}
                        onChange={(e) => setLaundryForm({ ...laundryForm, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="+234 800 000 0000"
                      />
                      {laundryErrors.phone && <p className="text-xs font-semibold mt-1">{laundryErrors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="ld-area" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Lagos Area *
                      </label>
                      <input
                        id="ld-area"
                        type="text"
                        value={laundryForm.area}
                        onChange={(e) => setLaundryForm({ ...laundryForm, area: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="Victoria Island, Yaba..."
                      />
                      {laundryErrors.area && <p className="text-xs font-semibold mt-1">{laundryErrors.area}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ld-days" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Preferred Days &amp; Times *
                      </label>
                      <input
                        id="ld-days"
                        type="text"
                        value={laundryForm.preferredDaysTimes}
                        onChange={(e) => setLaundryForm({ ...laundryForm, preferredDaysTimes: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                        placeholder="Mondays, 10am"
                      />
                      {laundryErrors.preferredDaysTimes && <p className="text-xs font-semibold mt-1">{laundryErrors.preferredDaysTimes}</p>}
                    </div>
                    <div>
                      <label htmlFor="ld-start" className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Start Date *
                      </label>
                      <input
                        id="ld-start"
                        type="date"
                        value={laundryForm.startDate}
                        onChange={(e) => setLaundryForm({ ...laundryForm, startDate: e.target.value })}
                        className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                      />
                      {laundryErrors.startDate && <p className="text-xs font-semibold mt-1">{laundryErrors.startDate}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ld-notes" className="block text-xs font-bold uppercase tracking-wider mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="ld-notes"
                      rows={2}
                      value={laundryForm.notes}
                      onChange={(e) => setLaundryForm({ ...laundryForm, notes: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#10233F] bg-white text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={laundrySubmitting}
                    className="w-full py-3.5 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors cursor-pointer"
                  >
                    {laundrySubmitting ? 'Submitting...' : 'Join Now'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
