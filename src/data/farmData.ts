export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  responsibility: string;
  phoneRaw: string;
  phoneFormatted: string;
  whatsappDigits: string;
  isPrimaryWhatsApp: boolean;
}

export interface DairyInquiryOption {
  id: string;
  name: string;
  subtitle: string;
}

export const FARM_INFO = {
  name: 'Awan Legacy Cattle Farm',
  location: 'Model Town, Sialkot',
  milkPricePerLiter: 300,
  currency: 'PKR',
  deliveryTime: '9:00 AM',
  registrationStatus: 'FBR Registered Dairy',
  serviceModel: 'Home Delivery Only (No Physical Shop)',
  primaryWhatsAppDigits: '923007120860',
  primaryPhoneDisplay: '0300-7120860',
} as const;

export const FARM_IMAGES = {
  logo: {
    src: '/src/assets/images/farm_logo_girl_milk_1797475295315.jpg',
    alt: 'Awan Legacy Cattle Farm emblem illustrating a young girl holding a warm cup of fresh milk',
    fallbackTitle: 'Awan Legacy Emblem',
  },
  heroMilk: {
    src: '/src/assets/images/hero_fresh_farm_milk_1797475296359.jpg',
    alt: 'Glass pitcher and cup of fresh pure farm milk served on a stone table overlooking green pastures',
    fallbackTitle: 'Fresh Morning Milk',
  },
  pasture: {
    src: '/src/assets/images/farm_cattle_pasture_1797475296508.jpg',
    alt: 'Dairy cows and buffaloes grazing in sunlit green morning pastures at Awan Legacy Cattle Farm',
    fallbackTitle: 'Morning Farm Pasture',
  },
  bottles: {
    src: '/src/assets/images/dairy_delivery_pitcher_1797475295776.jpg',
    alt: 'Sealed one-liter bottles of fresh farm milk prepared for morning home delivery',
    fallbackTitle: '1-Liter Farm Bottles',
  },
} as const;

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'owner',
    name: 'Irfan Mehmood Awan',
    role: 'Owner & WhatsApp Orders',
    responsibility:
      'Direct customer orders, daily morning subscription setup, and FBR-registered billing inquiries.',
    phoneRaw: '03007120860',
    phoneFormatted: '0300-7120860',
    whatsappDigits: '923007120860',
    isPrimaryWhatsApp: true,
  },
  {
    id: 'manager',
    name: 'Shahid Meher',
    role: 'Farm Manager',
    responsibility:
      'Cattle nutrition, morning milking hygiene, and daily quality oversight across the farm.',
    phoneRaw: '03436370385',
    phoneFormatted: '0343-6370385',
    whatsappDigits: '923436370385',
    isPrimaryWhatsApp: false,
  },
  {
    id: 'supplier',
    name: 'Ibrahim Awan',
    role: 'Milk Supplier & Dispatch',
    responsibility:
      'Route coordination and punctual 9:00 AM doorstep milk delivery every morning.',
    phoneRaw: '03484314396',
    phoneFormatted: '0348-4314396',
    whatsappDigits: '923484314396',
    isPrimaryWhatsApp: false,
  },
];

export const DAIRY_ADDON_INQUIRIES: DairyInquiryOption[] = [
  {
    id: 'yogurt',
    name: 'Fresh Farm Yogurt (Dahi)',
    subtitle: 'Confirm seasonal batch availability & rate via WhatsApp',
  },
  {
    id: 'ghee',
    name: 'Pure Desi Ghee',
    subtitle: 'Prepared from farm butter; rate confirmed on WhatsApp',
  },
  {
    id: 'cream',
    name: 'Fresh Milk Cream (Malai)',
    subtitle: 'Morning skim; confirm daily availability on WhatsApp',
  },
];

export function buildWhatsAppLink(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
