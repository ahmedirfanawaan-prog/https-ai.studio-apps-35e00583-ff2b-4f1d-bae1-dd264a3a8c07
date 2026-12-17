import {FARM_IMAGES, FARM_INFO} from '../data/farmData';
import {ResilientImage} from './ResilientImage';

const FARM_PILLARS = [
  {
    number: '01.',
    title: 'Punctual 9:00 AM Morning Delivery',
    description:
      'Every morning harvest is chilled cleanly and dispatched directly along our home delivery routes so your household receives fresh milk by 9:00 AM.',
  },
  {
    number: '02.',
    title: 'FBR-Registered Milk & Dairy Supply',
    description:
      'Awan Legacy Cattle Farm is officially registered with the Federal Board of Revenue (FBR) for milk and dairy products, maintaining transparent pricing at PKR 300 per liter.',
  },
  {
    number: '03.',
    title: 'Direct Farm-to-Home — No Physical Shop',
    description:
      'We do not run a street-corner retail counter. By delivering strictly from our cattle farm to your doorstep, we protect purity and avoid middleman storage.',
  },
];

export function FarmStandards() {
  return (
    <section id="standards" className="py-16 sm:py-24 border-b border-[#E2E7E3] bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Wide Pasture Photo */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E7E3] bg-[#F9FAF8]">
              <ResilientImage
                src={FARM_IMAGES.pasture.src}
                alt={FARM_IMAGES.pasture.alt}
                fallbackTitle={FARM_IMAGES.pasture.fallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Heritage Crest & Core Story */}
          <div className="lg:col-span-5">
            <div className="w-24 h-24 rounded-full overflow-hidden border border-[#D4DDD6] bg-[#F9FAF8] mb-6">
              <ResilientImage
                src={FARM_IMAGES.logo.src}
                alt={FARM_IMAGES.logo.alt}
                fallbackTitle={FARM_IMAGES.logo.fallbackTitle}
                className="w-full h-full object-cover"
              />
            </div>

            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141C17]"
              style={{textWrap: 'balance'}}
            >
              Our farm emblem stands for trust in every cup.
            </h2>

            <p className="mt-4 text-base text-[#536158] leading-relaxed">
              Based in {FARM_INFO.location}, the {FARM_INFO.name} seal—a young girl holding a warm
              cup of milk—reflects our promise to local families: pure, wholesome dairy served with
              accountability from our own herd.
            </p>
          </div>
        </div>

        {/* 3 Editorial Standards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#E2E7E3]">
          {FARM_PILLARS.map((pillar) => (
            <article key={pillar.number}>
              <h3 className="font-display text-xl font-semibold text-[#141C17]">
                <span className="text-[#163A24] mr-2 tabular-nums">{pillar.number}</span>
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#536158] leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
