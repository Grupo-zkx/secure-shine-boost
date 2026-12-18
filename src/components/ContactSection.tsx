import { ArrowRight, MessageCircle } from "lucide-react"
import { Link } from "react-router-dom"

export default function ContactSection() {
  return (
    <section id="contato" className="bg-white py-18 md:py-24">
      <div className="container mx-auto max-w-[1240px] px-5 md:px-9">
        <div className="grid lg:grid-cols-[1fr_auto] gap-7 lg:gap-14 items-center border-t border-[#dce4dd] pt-14 md:pt-16">
          <div>
            <span className="text-[#1C5F1F] uppercase tracking-[.2em] text-[11px] font-semibold">Vamos conversar?</span>
            <h2 className="text-[#173029] font-semibold text-2xl md:text-4xl tracking-tight mt-3">
              Uma proposta pensada para a sua operação.
            </h2>
            <p className="text-[#67756b] text-sm md:text-base mt-4">
              Nossa equipe comercial está pronta para entender as necessidades da sua empresa.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
            <Link to="/proposta" className="inline-flex items-center justify-center gap-2 bg-[#1C5F1F] hover:bg-[#164C19] text-white text-sm font-semibold px-6 py-3.5 transition-colors">
              Solicitar proposta <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="https://wa.me/5521973626151" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-[#cbd8ce] text-[#17392b] hover:border-[#1C5F1F] text-sm font-semibold px-6 py-3.5 transition-colors">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
