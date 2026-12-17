import {MessageCircle} from 'lucide-react';
import {buildWhatsAppLink, FARM_IMAGES, FARM_INFO} from '../data/farmData';
import {ResilientImage} from './ResilientImage';

export function Hero() {
  const quickWhatsAppUrl = buildWhatsAppLink(
    FARM_INFO.primaryWhatsAppDigits,
    `Assalam-o-Alaikum Irfan Sahab, I would like to inquire about fresh milk home delivery from ${FARM_INFO.name} (${FARM_INFO.location}).`,
  );

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E2E7E3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Identity & Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Farm Emblem + Unboxed Trust Metadata */}
              <div className="flex items-center gap-4 mb-7">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#D4DDD6] bg-white shrink-0">
                  <ResilientImage
                    src={FARM_IMAGES.logo.src}
                    alt={FARM_IMAGES.logo.alt}
                    fallbackTitle={FARM_IMAGES.logo.fallbackTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-sm text-[#536158] leading-snug">
                  <p className="font-semibold text-[#141C17]">{FARM_INFO.name}</p>
                  <p className="mt-0.5">
                    <span>{FARM_INFO.location}</span>
                    <span className="mx-2 text-[#9AA89F]" aria-hidden="true">
                      ·
                    </span>
                    <span>{FARM_INFO.registrationStatus}</span>
                  </p>
                  <p className="mt-0.5">
                    Owner:{' '}
                    <strong className="font-bold text-[#141C17]">Irfan Mehmood Awan</strong>
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#141C17] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Pure farm milk delivered fresh to your doorstep.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#536158] leading-relaxed max-w-xl">
                Fresh, unadulterated milk and dairy products from our FBR-registered cattle farm in{' '}
                <strong className="font-semibold text-[#141C17]">{FARM_INFO.location}</strong>.
                We operate exclusively by home delivery—no physical shop, no middlemen.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#order"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#163A24] rounded-lg hover:bg-[#1E4D30] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163A24] focus-visible:ring-offset-2"
              >
                Schedule Home Delivery
              </a>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#163A24] bg-white border border-[#CED8D1] rounded-lg hover:bg-[#EDF2EE] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163A24]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Owner</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Milk Photography */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E2E7E3] bg-white">
              <ResilientImage
                src={FARM_IMAGES.heroMilk.src}
                alt={FARM_IMAGES.heroMilk.alt}
                fallbackTitle={FARM_IMAGES.heroMilk.fallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip (No Price or Phone Number in Top) */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#E2E7E3] bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[#E2E7E3]">
          <div className="p-6">
            <dt className="text-xs font-medium text-[#536158]">Farm Owner</dt>
            <dd className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#141C17]">
              Irfan Mehmood Awan
            </dd>
          </div>
          <div className="p-6">
            <dt className="text-xs font-medium text-[#536158]">Service Model</dt>
            <dd className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#141C17]">
              Home Delivery
            </dd>
          </div>
          <div className="p-6">
            <dt className="text-xs font-medium text-[#536158]">Compliance</dt>
            <dd className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#141C17]">
              FBR Registered
            </dd>
          </div>
          <div className="p-6">
            <dt className="text-xs font-medium text-[#536158]">Service Area</dt>
            <dd className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#141C17]">
              Model Town, Sialkot
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
