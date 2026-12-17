import {useMemo, useState, type FormEvent} from 'react';
import {Check, Copy, MessageCircle, Minus, Plus} from 'lucide-react';
import {
  buildWhatsAppLink,
  DAIRY_ADDON_INQUIRIES,
  FARM_IMAGES,
  FARM_INFO,
} from '../data/farmData';
import {ResilientImage} from './ResilientImage';

type DeliveryPlan = 'one-time' | 'daily';

interface FormErrors {
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
}

const PRESET_LITERS = [1, 2, 3, 5, 10];

export function OrderBuilder() {
  const [liters, setLiters] = useState<number>(2);
  const [plan, setPlan] = useState<DeliveryPlan>('daily');
  const [selectedInquiries, setSelectedInquiries] = useState<string[]>([]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [orderReady, setOrderReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const dailyTotal = liters * FARM_INFO.milkPricePerLiter;
  const monthlyEstimate = dailyTotal * 30;

  const toggleInquiry = (id: string) => {
    setOrderReady(false);
    setSelectedInquiries((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const updateLiters = (next: number) => {
    const clamped = Math.max(1, Math.min(50, next));
    setLiters(clamped);
    setOrderReady(false);
  };

  const inquiryNames = useMemo(
    () =>
      DAIRY_ADDON_INQUIRIES.filter((opt) => selectedInquiries.includes(opt.id)).map(
        (opt) => opt.name,
      ),
    [selectedInquiries],
  );

  const formattedOrderMessage = useMemo(() => {
    const lines = [
      `Assalam-o-Alaikum Irfan Sahab,`,
      `New Home Delivery Order — ${FARM_INFO.name}`,
      ``,
      `Product: Fresh Pure Farm Milk`,
      `Quantity: ${liters} Liter${liters > 1 ? 's' : ''} (PKR ${FARM_INFO.milkPricePerLiter}/L)`,
      `Schedule: ${
        plan === 'daily'
          ? `Daily Morning Delivery at ${FARM_INFO.deliveryTime}`
          : `One-Time Morning Delivery at ${FARM_INFO.deliveryTime}`
      }`,
      `Milk Total: PKR ${dailyTotal.toLocaleString('en-PK')}${
        plan === 'daily' ? ` per day (Est. PKR ${monthlyEstimate.toLocaleString('en-PK')} / 30 days)` : ''
      }`,
    ];

    if (inquiryNames.length > 0) {
      lines.push(`Additional Dairy Inquiry: ${inquiryNames.join(', ')}`);
    }

    lines.push(
      ``,
      `Customer Name: ${customerName.trim() || 'Not provided'}`,
      `Phone Number: ${customerPhone.trim() || 'Not provided'}`,
      `Home Address: ${deliveryAddress.trim() || 'Not provided'}`,
    );

    if (deliveryNotes.trim()) {
      lines.push(`Notes: ${deliveryNotes.trim()}`);
    }

    return lines.join('\n');
  }, [
    liters,
    plan,
    dailyTotal,
    monthlyEstimate,
    inquiryNames,
    customerName,
    customerPhone,
    deliveryAddress,
    deliveryNotes,
  ]);

  const whatsappUrl = buildWhatsAppLink(
    FARM_INFO.primaryWhatsAppDigits,
    formattedOrderMessage,
  );

  const validateAndPrepare = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name for delivery.';
    }

    const digitsOnly = customerPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.customerPhone = 'Enter a valid mobile number (e.g. 0300-7120860).';
    }

    if (deliveryAddress.trim().length < 8) {
      nextErrors.deliveryAddress = 'Please enter your full house/street address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setOrderReady(true);
      setCopied(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedOrderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="order" className="py-16 sm:py-24 border-b border-[#E2E7E3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#163A24]">
            Direct Doorstep Ordering
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141C17]"
            style={{textWrap: 'balance'}}
          >
            Order fresh milk for 9:00 AM home delivery.
          </h2>
          <p className="mt-3 text-base text-[#536158] leading-relaxed">
            Serving {FARM_INFO.location} and nearby households. Select your liter quantity, enter
            your home address, and send your order directly to owner Irfan Mehmood Awan on WhatsApp (
            {FARM_INFO.primaryPhoneDisplay}).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Product Showcase & Quantity Configurator */}
          <div className="lg:col-span-6 bg-white border border-[#E2E7E3] rounded-xl p-6 sm:p-8">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E2E7E3] bg-[#F9FAF8] mb-6">
              <ResilientImage
                src={FARM_IMAGES.bottles.src}
                alt={FARM_IMAGES.bottles.alt}
                fallbackTitle={FARM_IMAGES.bottles.fallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E2E7E3]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#141C17]">
                  Fresh Pure Farm Milk
                </h3>
                <p className="mt-1 text-sm text-[#536158]">
                  FBR Registered Dairy · Unprocessed Morning Milk
                </p>
              </div>
              <div className="text-right">
                <span className="font-display text-2xl font-semibold text-[#163A24] tabular-nums">
                  PKR {FARM_INFO.milkPricePerLiter}
                </span>
                <span className="block text-xs text-[#536158]">per liter</span>
              </div>
            </div>

            {/* Delivery Frequency Segmented Control */}
            <div className="mt-6">
              <span className="block text-xs font-semibold text-[#536158] mb-2.5">
                Delivery Schedule (Arrives 9:00 AM)
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#EDF2EE] rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setPlan('daily');
                    setOrderReady(false);
                  }}
                  className={`py-2.5 px-3 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    plan === 'daily'
                      ? 'bg-white text-[#141C17] shadow-xs'
                      : 'text-[#536158] hover:text-[#141C17]'
                  }`}
                >
                  Daily Morning Plan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlan('one-time');
                    setOrderReady(false);
                  }}
                  className={`py-2.5 px-3 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    plan === 'one-time'
                      ? 'bg-white text-[#141C17] shadow-xs'
                      : 'text-[#536158] hover:text-[#141C17]'
                  }`}
                >
                  One-Time Order
                </button>
              </div>
            </div>

            {/* Liter Quantity Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5">
                <label htmlFor="liter-input" className="text-xs font-semibold text-[#536158]">
                  Quantity (Liters)
                </label>
                <span className="text-xs text-[#536158] tabular-nums">
                  {liters} L × PKR {FARM_INFO.milkPricePerLiter} ={' '}
                  <strong className="text-[#141C17]">
                    PKR {dailyTotal.toLocaleString('en-PK')}
                  </strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                {PRESET_LITERS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateLiters(preset)}
                    className={`min-h-[40px] px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 tabular-nums whitespace-nowrap ${
                      liters === preset
                        ? 'bg-[#163A24] text-white border-[#163A24]'
                        : 'bg-white text-[#141C17] border-[#CED8D1] hover:bg-[#EDF2EE]'
                    }`}
                  >
                    {preset} L
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateLiters(liters - 1)}
                  disabled={liters <= 1}
                  aria-label="Decrease liters"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#CED8D1] bg-white text-[#141C17] hover:bg-[#EDF2EE] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id="liter-input"
                  type="number"
                  min={1}
                  max={50}
                  value={liters}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    if (!Number.isNaN(parsed)) {
                      updateLiters(parsed);
                    }
                  }}
                  className="w-24 h-11 text-center font-semibold text-base text-[#141C17] border border-[#CED8D1] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#163A24]"
                />
                <button
                  type="button"
                  onClick={() => updateLiters(liters + 1)}
                  disabled={liters >= 50}
                  aria-label="Increase liters"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#CED8D1] bg-white text-[#141C17] hover:bg-[#EDF2EE] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-sm text-[#536158]">liters per morning delivery</span>
              </div>
            </div>

            {/* Optional Dairy Add-On Inquiries */}
            <div className="mt-7 pt-6 border-t border-[#E2E7E3]">
              <span className="block text-xs font-semibold text-[#536158] mb-3">
                Optional Dairy Product Inquiries (Rate & Availability Confirmed on WhatsApp)
              </span>
              <div className="space-y-2.5">
                {DAIRY_ADDON_INQUIRIES.map((addon) => {
                  const checked = selectedInquiries.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#EDF2EE] border-[#163A24]/40'
                          : 'bg-[#F9FAF8] border-[#E2E7E3] hover:border-[#CED8D1]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInquiry(addon.id)}
                        className="mt-1 w-4 h-4 accent-[#163A24] rounded"
                      />
                      <span className="text-sm">
                        <span className="block font-medium text-[#141C17]">{addon.name}</span>
                        <span className="block text-xs text-[#536158] mt-0.5">
                          {addon.subtitle}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Home Delivery Form & Live WhatsApp Checkout */}
          <div className="lg:col-span-6 bg-white border border-[#E2E7E3] rounded-xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E2E7E3]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#141C17]">
                  Home Delivery Details
                </h3>
                <p className="mt-1 text-sm text-[#536158]">
                  No physical counter — all orders ship directly to your home at 9:00 AM.
                </p>
              </div>
            </div>

            {/* Live Pricing Summary */}
            <div className="mt-6 p-5 bg-[#F9FAF8] border border-[#E2E7E3] rounded-lg">
              <div className="flex items-center justify-between text-sm text-[#536158]">
                <span>
                  Fresh Farm Milk ({liters} L × PKR {FARM_INFO.milkPricePerLiter})
                </span>
                <span className="font-semibold text-[#141C17] tabular-nums">
                  PKR {dailyTotal.toLocaleString('en-PK')}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-[#536158]">
                <span>Delivery Window</span>
                <span className="font-medium text-[#141C17] tabular-nums">
                  {FARM_INFO.deliveryTime} ({plan === 'daily' ? 'Daily' : 'One-Time'})
                </span>
              </div>
              {plan === 'daily' && (
                <div className="mt-2 pt-2 border-t border-[#E2E7E3] flex items-center justify-between text-sm">
                  <span className="text-[#536158]">Estimated 30-Day Total</span>
                  <span className="font-semibold text-[#163A24] tabular-nums">
                    PKR {monthlyEstimate.toLocaleString('en-PK')}
                  </span>
                </div>
              )}
            </div>

            {!orderReady ? (
              <form onSubmit={validateAndPrepare} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-[#141C17] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) setErrors({...errors, customerName: undefined});
                    }}
                    placeholder="e.g. Muhammad Tariq"
                    className={`w-full px-3.5 py-2.5 text-sm text-[#141C17] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#163A24] ${
                      errors.customerName ? 'border-[#9F2D20]' : 'border-[#CED8D1]'
                    }`}
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                      Error: {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-sm font-medium text-[#141C17] mb-1.5"
                  >
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (errors.customerPhone) setErrors({...errors, customerPhone: undefined});
                    }}
                    placeholder="e.g. 0300-1234567"
                    className={`w-full px-3.5 py-2.5 text-sm text-[#141C17] bg-white border rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#163A24] ${
                      errors.customerPhone ? 'border-[#9F2D20]' : 'border-[#CED8D1]'
                    }`}
                  />
                  {errors.customerPhone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                      Error: {errors.customerPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delivery-address"
                    className="block text-sm font-medium text-[#141C17] mb-1.5"
                  >
                    Complete Home Delivery Address
                  </label>
                  <textarea
                    id="delivery-address"
                    rows={3}
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      if (errors.deliveryAddress) {
                        setErrors({...errors, deliveryAddress: undefined});
                      }
                    }}
                    placeholder="House number, street, block, Model Town, Sialkot"
                    className={`w-full px-3.5 py-2.5 text-sm text-[#141C17] bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#163A24] ${
                      errors.deliveryAddress ? 'border-[#9F2D20]' : 'border-[#CED8D1]'
                    }`}
                  />
                  {errors.deliveryAddress && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                      Error: {errors.deliveryAddress}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delivery-notes"
                    className="block text-sm font-medium text-[#141C17] mb-1.5"
                  >
                    Gate / Delivery Instructions (Optional)
                  </label>
                  <input
                    id="delivery-notes"
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Ring bell at main gate or leave in insulated cooler"
                    className="w-full px-3.5 py-2.5 text-sm text-[#141C17] bg-white border border-[#CED8D1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#163A24]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#163A24] rounded-lg hover:bg-[#1E4D30] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163A24] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare WhatsApp Order for Owner</span>
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="p-5 bg-[#EDF2EE] border border-[#163A24]/25 rounded-lg">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#163A24]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmed — Order Summary Ready for WhatsApp</span>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#141C17] leading-relaxed bg-white p-4 rounded-md border border-[#D4DDD6]">
                    {formattedOrderMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#163A24] rounded-lg hover:bg-[#1E4D30] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send on WhatsApp ({FARM_INFO.primaryPhoneDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold text-[#141C17] bg-white border border-[#CED8D1] rounded-lg hover:bg-[#EDF2EE] transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#163A24]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setOrderReady(false)}
                  className="text-sm font-medium text-[#536158] hover:text-[#141C17] underline underline-offset-4"
                >
                  Edit order quantity or delivery address
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
