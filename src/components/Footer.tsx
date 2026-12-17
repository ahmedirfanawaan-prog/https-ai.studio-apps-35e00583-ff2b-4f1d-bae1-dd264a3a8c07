import {FARM_IMAGES, FARM_INFO} from '../data/farmData';
import {ResilientImage} from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E2E7E3]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4DDD6] bg-[#F9FAF8] shrink-0">
              <ResilientImage
                src={FARM_IMAGES.logo.src}
                alt={FARM_IMAGES.logo.alt}
                fallbackTitle={FARM_IMAGES.logo.fallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-[#141C17]">
                {FARM_INFO.name}
              </p>
              <p className="text-xs sm:text-sm text-[#536158]">
                {FARM_INFO.location} · {FARM_INFO.registrationStatus} · PKR {FARM_INFO.milkPricePerLiter}/Liter · Daily{' '}
                {FARM_INFO.deliveryTime} Home Delivery
              </p>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#536158]">
            <a href="#pricing" className="hover:text-[#141C17] transition-colors">
              Pricing
            </a>
            <a href="#order" className="hover:text-[#141C17] transition-colors">
              Order Milk
            </a>
            <a href="#standards" className="hover:text-[#141C17] transition-colors">
              Our Farm
            </a>
            <a href="#leadership" className="hover:text-[#141C17] transition-colors">
              Leadership Contacts
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#536158]">
          <p>
            Home delivery only (no physical shop). Primary WhatsApp Orders: Irfan Mehmood Awan (
            {FARM_INFO.primaryPhoneDisplay}).
          </p>
          <p>© {new Date().getFullYear()} {FARM_INFO.name}</p>
        </div>
      </div>
    </footer>
  );
}
