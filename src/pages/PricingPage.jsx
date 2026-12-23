import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  HOME_CLEANING_PRICES,
  HOME_CLEANING_TIERS,
  ASSESSED_SERVICES,
  formatNaira,
} from '../data/prices';
import { buildWhatsAppUrl } from '../utils/formSubmit';

export default function PricingPage() {
  const [selectedTier, setSelectedTier] = useState('standard');
  const [selectedPropertyId, setSelectedPropertyId] = useState('mini-flat');

  const propertyObj =
    HOME_CLEANING_PRICES.find((p) => p.id === selectedPropertyId) ||
    HOME_CLEANING_PRICES[0];
  const tierObj =
    HOME_CLEANING_TIERS.find((t) => t.key === selectedTier) ||
    HOME_CLEANING_TIERS[0];
  const estimatedPrice = propertyObj[tierObj.key];

  const estimatorWaUrl = buildWhatsAppUrl('Home Cleaning Estimate', {
    Service: `Home Cleaning (${tierObj.label})`,
    'Property Type': propertyObj.property,
    'Starting Price': formatNaira(estimatedPrice),
  });

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
            Transparent Rates
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F]">
            Clear prices. No surprises.
          </h1>
          <p className="text-base sm:text-lg text-[#10233F]/80 leading-relaxed">
            These are starting prices. The final price depends on size, condition, level of dirt, scope and location.
          </p>
        </div>

        {/* Home Cleaning Table + Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl font-bold text-[#10233F]">
              Home Cleaning Starting Prices
            </h2>
            <div className="overflow-x-auto border border-[#10233F] rounded shadow-luxury-sm bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#25D366] text-[#10233F] border-b border-[#10233F] text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-bold">Property Type</th>
                    <th className="py-3.5 px-4 font-bold">Standard</th>
                    <th className="py-3.5 px-4 font-bold">Deep</th>
                    <th className="py-3.5 px-4 font-bold">Move-in / out</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#10233F]/15 text-sm">
                  {HOME_CLEANING_PRICES.map((row) => (
                    <tr key={row.id} className="hover:bg-[#25D366]/60">
                      <td className="py-4 px-4 font-bold text-[#10233F]">{row.property}</td>
                      <td className="py-4 px-4 font-semibold">{formatNaira(row.standard)}</td>
                      <td className="py-4 px-4 font-semibold">{formatNaira(row.deep)}</td>
                      <td className="py-4 px-4 font-semibold">{formatNaira(row.moveInOut)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#10233F]/75">
              These are starting prices. The final price depends on size, condition, level of dirt, scope and location.
            </p>
          </div>

          {/* Interactive Estimator */}
          <div className="lg:col-span-5 bg-[#F3FAF5] border border-[#10233F] rounded p-6 sm:p-8 shadow-luxury space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#10233F]">
              Quick Price Estimator
            </h2>

            <div>
              <label htmlFor="est-service" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Cleaning Scope
              </label>
              <select
                id="est-service"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              >
                {HOME_CLEANING_TIERS.map((t) => (
                  <option key={t.key} value={t.key}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="est-property" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Property Type
              </label>
              <select
                id="est-property"
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="w-full px-4 py-3 rounded border border-[#10233F] bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              >
                {HOME_CLEANING_PRICES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.property}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-[#10233F] rounded p-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#10233F]/70">
                Starting Estimate
              </span>
              <span className="font-display text-3xl font-bold text-[#10233F]">
                {formatNaira(estimatedPrice)}
              </span>
            </div>

            <a
              href={estimatorWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Estimate to WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Assessed Services */}
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#10233F]">
            Commercial &amp; Specialist Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ASSESSED_SERVICES.map((svc) => (
              <div
                key={svc.slug}
                className="border border-[#10233F] rounded p-6 bg-white shadow-luxury-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#10233F] mb-1">
                    {svc.name}
                  </h3>
                  <p className="inline-block px-2.5 py-1 rounded bg-[#25D366] border border-[#10233F] text-xs font-bold text-[#10233F]">
                    {svc.status}
                  </p>
                </div>
                <Link
                  to={svc.route}
                  className="text-sm font-bold text-[#10233F] inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Cross Links to Laundry & Plans */}
        <div className="bg-[#F3FAF5] border border-[#10233F] rounded p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#10233F] mb-1">
              Looking for Per-Item Laundry or Monthly Plans?
            </h2>
            <p className="text-sm text-[#10233F]/80">
              View exact Naira rates per garment or compare monthly HomeCare and Laundry subscriptions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/laundry"
              className="px-5 py-3 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors"
            >
              Laundry Prices
            </Link>
            <Link
              to="/subscription"
              className="px-5 py-3 rounded bg-[#10233F] text-[#25D366] font-bold text-sm border border-[#10233F] hover:bg-white hover:text-[#10233F] transition-colors"
            >
              Monthly Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
