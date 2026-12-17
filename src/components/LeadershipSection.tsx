import {MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppLink, FARM_INFO, LEADERSHIP_TEAM} from '../data/farmData';

export function LeadershipSection() {
  return (
    <section id="leadership" className="py-16 sm:py-24 border-b border-[#E2E7E3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#163A24]">
            Farm Directory & Support
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141C17]"
            style={{textWrap: 'balance'}}
          >
            Speak directly with the people who run the farm.
          </h2>
          <p className="mt-3 text-base text-[#536158] leading-relaxed">
            For new milk orders and WhatsApp support, message owner{' '}
            <strong className="font-semibold text-[#141C17]">Irfan Mehmood Awan</strong>. You can
            also reach our farm manager and morning dispatch supplier directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP_TEAM.map((member) => {
            const waUrl = buildWhatsAppLink(
              member.whatsappDigits,
              `Assalam-o-Alaikum ${member.name}, I am contacting you regarding ${FARM_INFO.name}.`,
            );

            return (
              <article
                key={member.id}
                className="flex flex-col justify-between bg-white border border-[#E2E7E3] rounded-xl p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-[#163A24]">{member.role}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#141C17]">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#536158] leading-relaxed">
                    {member.responsibility}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E7E3]">
                  <p className="text-xs text-[#536158]">Direct Mobile</p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-[#141C17] tabular-nums">
                    {member.phoneFormatted}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {member.isPrimaryWhatsApp ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#163A24] rounded-lg hover:bg-[#1E4D30] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp Owner</span>
                      </a>
                    ) : (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#163A24] bg-[#EDF2EE] rounded-lg hover:bg-[#E1EAE3] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    )}

                    <a
                      href={`tel:+${member.whatsappDigits}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141C17] bg-white border border-[#CED8D1] rounded-lg hover:bg-[#F9FAF8] transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
