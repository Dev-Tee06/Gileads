import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import TiltFrame from '../components/TiltFrame';
import ServiceScene from '../components/scenes/SceneRegistry';
import {
  LAUNDRY_ITEMS,
  LAUNDRY_SERVICE_TYPES,
  formatNaira,
} from '../data/prices';
import { buildWhatsAppUrl } from '../utils/formSubmit';

export default function LaundryPage() {
  const [search, setSearch] = useState('');
  const [deliveryOption, setDeliveryOption] = useState('Pickup and delivery');
  // quantities keyed by `${itemId}:${serviceKey}`
  const [quantities, setQuantities] = useState({});

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return LAUNDRY_ITEMS;
    return LAUNDRY_ITEMS.filter((item) => item.name.toLowerCase().includes(q));
  }, [search]);

  const updateQty = (itemId, serviceKey, delta) => {
    const key = `${itemId}:${serviceKey}`;
    setQuantities((prev) => {
      const nextVal = Math.max(0, (prev[key] || 0) + delta);
      if (nextVal === 0) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return { ...prev, [key]: nextVal };
    });
  };

  const selectedLines = useMemo(() => {
    const lines = [];
    for (const item of LAUNDRY_ITEMS) {
      for (const svc of LAUNDRY_SERVICE_TYPES) {
        const qty = quantities[`${item.id}:${svc.key}`] || 0;
        const unitPrice = item[svc.key];
        if (qty > 0 && typeof unitPrice === 'number') {
          lines.push({
            key: `${item.id}:${svc.key}`,
            itemName: item.name,
            serviceLabel: svc.label,
            qty,
            unitPrice,
            lineTotal: qty * unitPrice,
          });
        }
      }
    }
    return lines;
  }, [quantities]);

  const totalCount = selectedLines.reduce((sum, l) => sum + l.qty, 0);
  const grandTotal = selectedLines.reduce((sum, l) => sum + l.lineTotal, 0);

  const whatsappUrl = useMemo(() => {
    if (selectedLines.length === 0) return null;
    const summaryLines = selectedLines.map(
      (l) => `${l.qty}x ${l.itemName} (${l.serviceLabel}) — ${formatNaira(l.lineTotal)}`
    );
    return buildWhatsAppUrl('Laundry Order', {
      Option: deliveryOption,
      Items: `\n${summaryLines.join('\n')}`,
      'Total Garments': totalCount,
      'Estimated Total': formatNaira(grandTotal),
    });
  }, [selectedLines, deliveryOption, totalCount, grandTotal]);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
              Laundry Care
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F] leading-[1.05]">
              Fresh. Pressed. Priced per item.
            </h1>
            <p className="text-base sm:text-lg text-[#10233F]/80 leading-relaxed">
              No guessing and no weighing. See the exact price of every garment before you book.
            </p>

            {/* Fulfillment Options */}
            <div className="pt-2 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#10233F]/70">
                Choose How You Order
              </p>
              <div className="flex flex-wrap gap-3">
                {['Drop off', 'Pickup and delivery'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDeliveryOption(opt)}
                    className={`px-4 py-2.5 rounded text-sm font-bold border border-[#10233F] transition-colors cursor-pointer ${
                      deliveryOption === opt
                        ? 'bg-[#25D366] text-[#10233F]'
                        : 'bg-white text-[#10233F] hover:bg-[#25D366]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <Link
                  to="/subscription"
                  className="px-4 py-2.5 rounded text-sm font-bold border border-[#10233F] bg-[#10233F] text-[#25D366] hover:bg-[#25D366] hover:text-[#10233F] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TiltFrame maxTilt={4} className="rounded shadow-luxury bg-white p-2 border border-[#10233F]">
              <ServiceScene sceneKey="laundry" />
            </TiltFrame>
          </div>
        </div>

        {/* Search + Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Price List & Quantity Picker */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F3FAF5] border border-[#10233F] rounded p-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10233F]">
                  Per-Item Price List &amp; Calculator
                </h2>
                <p className="text-xs text-[#10233F]/75">
                  All amounts in Naira (₦). Use + / − to add garments to your order.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#10233F] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search garment..."
                  aria-label="Search laundry items"
                  className="w-full pl-9 pr-3 py-2 rounded border border-[#10233F] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                />
              </div>
            </div>

            <div className="overflow-x-auto border border-[#10233F] rounded shadow-luxury-sm bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#25D366] text-[#10233F] border-b border-[#10233F] text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-bold">Item</th>
                    <th className="py-3.5 px-3 font-bold">Wash + Iron</th>
                    <th className="py-3.5 px-3 font-bold">Starch + Iron</th>
                    <th className="py-3.5 px-3 font-bold">Iron Only</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#10233F]/15 text-sm">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-[#25D366]/60 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#10233F] whitespace-nowrap">
                        {item.name}
                      </td>
                      {LAUNDRY_SERVICE_TYPES.map((svc) => {
                        const price = item[svc.key];
                        const qty = quantities[`${item.id}:${svc.key}`] || 0;
                        return (
                          <td key={svc.key} className="py-3 px-3 whitespace-nowrap">
                            {typeof price === 'number' ? (
                              <div className="flex items-center gap-2">
                                <span className="font-semibold min-w-[54px]">
                                  {formatNaira(price)}
                                </span>
                                <div className="inline-flex items-center border border-[#10233F] rounded bg-white">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${item.name} ${svc.label}`}
                                    onClick={() => updateQty(item.id, svc.key, -1)}
                                    className="p-1 hover:bg-[#25D366] cursor-pointer"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-2 text-xs font-bold min-w-[22px] text-center">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${item.name} ${svc.label}`}
                                    onClick={() => updateQty(item.id, svc.key, 1)}
                                    className="p-1 hover:bg-[#25D366] cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <span className="text-[#10233F]/40 font-semibold">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {filteredItems.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-sm text-[#10233F]/70">
                        No garments match &ldquo;{search}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-[#F3FAF5] border border-[#10233F] rounded p-4 text-xs sm:text-sm text-[#10233F] leading-relaxed">
              <strong>Note:</strong> Special fabrics, heavily stained, oversized and delicate items may need separate assessment. Payment is upfront, or a deposit where applicable.
            </div>
          </div>

          {/* Sticky Order Summary Calculator */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 border border-[#10233F] rounded p-6 bg-[#F3FAF5] shadow-luxury space-y-5">
            <div className="flex items-center justify-between border-b border-[#10233F]/20 pb-3">
              <h3 className="font-display text-2xl font-bold text-[#10233F]">
                Order Summary
              </h3>
              <span className="px-2.5 py-1 rounded bg-[#25D366] border border-[#10233F] text-xs font-bold">
                {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-[#10233F]/70">
              Option: <span className="text-[#10233F]">{deliveryOption}</span>
            </div>

            {selectedLines.length === 0 ? (
              <p className="text-sm text-[#10233F]/75 py-4">
                Select quantities from the price list to calculate your exact laundry total.
              </p>
            ) : (
              <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1 text-sm">
                {selectedLines.map((line) => (
                  <li key={line.key} className="flex items-center justify-between gap-2 bg-white p-2.5 rounded border border-[#10233F]/20">
                    <div>
                      <p className="font-bold text-[#10233F]">
                        {line.qty}× {line.itemName}
                      </p>
                      <p className="text-xs text-[#10233F]/70">{line.serviceLabel}</p>
                    </div>
                    <span className="font-bold text-[#10233F]">
                      {formatNaira(line.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="pt-4 border-t border-[#10233F] flex items-center justify-between">
              <span className="font-bold text-sm uppercase tracking-wider">Total</span>
              <span className="font-display text-3xl font-bold text-[#10233F]">
                {formatNaira(grandTotal)}
              </span>
            </div>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded bg-[#25D366] text-[#10233F] font-bold text-sm border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order to WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-3.5 px-4 rounded bg-white text-[#10233F]/50 font-bold text-sm border border-[#10233F]/30 cursor-not-allowed"
              >
                Add items to send to WhatsApp
              </button>
            )}

            {selectedLines.length > 0 && (
              <button
                type="button"
                onClick={() => setQuantities({})}
                className="w-full text-xs font-bold underline underline-offset-4 text-[#10233F]/75 hover:text-[#10233F] cursor-pointer"
              >
                Clear calculator
              </button>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
