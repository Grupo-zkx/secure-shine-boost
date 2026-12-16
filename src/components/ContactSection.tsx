import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { Link } from "react-router-dom"

const contacts = [
  {
    icon: Phone,
    label: "Central de atendimento",
    value: "0800 349 8027",
    href: "tel:08003498027",
  },
  {
    icon: Mail,
    label: "E-mail comercial",
    value: "contato@grupozkx.com.br",
    href: "mailto:contato@grupozkx.com.br",
  },
  {
    icon: MapPin,
    label: "Sede administrativa",
    value: "Higienópolis, Rio de Janeiro – RJ",
    href: undefined,
  },
]

export default function ContactSection() {
  return (
    <section id="contato" className="bg-white py-16 md:py-20">
      <div className="container mx-auto px-5 md:px-8">
        <div className="rounded-2xl overflow-hidden bg-[#0e2b35] text-white">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 md:gap-12 p-8 md:p-12 lg:p-14">
            <div>
              <span className="text-[#d5efe2] text-xs font-bold tracking-[.2em] uppercase">Fale com a ZKX</span>
              <h2 className="text-3xl md:text-4xl font-black uppercase mt-3 leading-tight">
                Vamos planejar o transporte de valores da sua empresa?
              </h2>
              <p className="text-white/80 text-base leading-relaxed mt-5 max-w-lg">
                Nossa equipe comercial está pronta para entender a sua operação e preparar uma proposta personalizada.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <Link to="/proposta" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00723B] hover:bg-[#00592D] rounded-md font-bold uppercase tracking-wide text-sm transition-colors">
                  Solicitar orçamento <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a href="https://wa.me/5521973626151" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/40 hover:bg-white/10 font-bold uppercase tracking-wide text-sm transition-colors">
                  <MessageCircle size={18} aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-10 flex flex-col justify-center gap-6">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="shrink-0 w-5 h-5 text-[#d5efe2] mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] tracking-wider uppercase text-white/60 font-bold">{label}</span>
                    {href ? <a href={href} className="block text-white hover:underline mt-1 font-medium break-words">{value}</a> : <span className="block text-white mt-1 font-medium">{value}</span>}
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
