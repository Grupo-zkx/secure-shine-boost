import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { Link } from "react-router-dom"

const contacts = [
  { icon: Phone, label: "Telefone", value: "0800 349 8027", href: "tel:08003498027" },
  { icon: Mail, label: "E-mail", value: "contato@grupozkx.com.br", href: "mailto:contato@grupozkx.com.br" },
  { icon: MapPin, label: "Sede administrativa", value: "Higienópolis, Rio de Janeiro – RJ", href: undefined },
]

export default function ContactSection() {
  return (
    <section id="contato" className="bg-[#f7f9f8] pt-16 pb-20 md:pt-20 md:pb-24">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.85fr] gap-10 lg:gap-20 items-center">
          <div className="max-w-[680px]">
            <div className="w-12 h-1 bg-[#00723B] rounded-sm mb-6" aria-hidden="true" />
            <span className="text-[#00723B] text-[11px] md:text-xs font-bold tracking-[.2em] uppercase">
              Fale com nossa equipe
            </span>
            <h2 className="font-black uppercase text-[#0e2b35] leading-[1.13] text-3xl md:text-4xl mt-4 max-w-[640px]">
              Segurança e eficiência para o seu negócio.
            </h2>
            <p className="text-[#5e6d72] leading-relaxed mt-5 text-base md:text-lg max-w-[580px]">
              Conte com a ZKX para planejar o recolhimento e o transporte de valores da sua empresa.
              Nossa equipe está pronta para entender sua operação.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8">
              <Link to="/proposta" className="inline-flex items-center justify-center gap-2 bg-[#00723B] hover:bg-[#00592D] text-white px-6 py-3.5 rounded-md font-bold uppercase text-xs md:text-sm tracking-wide transition-colors shadow-sm">
                Solicitar proposta <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a href="https://wa.me/5521973626151" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-[#00723B]/35 text-[#00723B] hover:bg-[#e8f3ed] px-6 py-3.5 rounded-md font-bold uppercase text-xs md:text-sm tracking-wide transition-colors">
                <MessageCircle size={17} aria-hidden="true" /> Falar pelo WhatsApp
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-[#e4ebe7] shadow-[0_14px_44px_rgba(12,44,29,.06)] px-7 md:px-9 py-8 md:py-10">
            <h3 className="text-[#0e2b35] text-lg font-extrabold uppercase tracking-wide mb-7">Canais de atendimento</h3>
            <div className="space-y-7">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="flex-none w-10 h-10 bg-[#e8f3ed] rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00723B]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <span className="block text-[#74828a] text-[11px] font-bold uppercase tracking-[.12em]">{label}</span>
                    {href ? (
                      <a href={href} className="block text-[#183942] hover:text-[#00723B] font-semibold mt-1 break-all">{value}</a>
                    ) : (
                      <span className="block text-[#183942] font-semibold mt-1">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
