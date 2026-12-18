import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function LotericasSection() {
  return (
    <section id="lotericas" className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-[1240px] px-5 md:px-9">
        <div className="grid grid-cols-1 lg:grid-cols-[1.13fr_.87fr] items-center gap-9 md:gap-14 lg:gap-20">
          <div className="relative overflow-hidden min-h-[310px] sm:min-h-[440px] lg:min-h-[515px] bg-[#e6ece8]">
            <img
              src="https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg"
              alt="Carro-forte da ZKX em frente à Lotobel"
              loading="lazy"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/assets/carroussel/loterica.jpg" }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
          <div>
            <span className="text-[#1C5F1F] text-[11px] uppercase tracking-[.19em] font-semibold">Nosso diferencial</span>
            <h2 className="text-[#162d25] text-3xl md:text-[44px] leading-[1.13] tracking-tight font-semibold mt-4">
              Conhecemos a realidade de quem trabalha com lotéricas.
            </h2>
            <div className="h-[2px] w-14 bg-[#1C5F1F] mt-7 mb-7" aria-hidden="true" />
            <p className="text-[#5d6d64] leading-[1.85] text-base md:text-lg">
              Nosso conhecimento do setor lotérico permite planejar coletas com atenção à rotina, aos horários e às necessidades de cada unidade.
            </p>
            <p className="text-[#5d6d64] leading-[1.85] mt-4 text-base md:text-lg">
              Uma operação estruturada, com proximidade no atendimento e foco em pontualidade.
            </p>
            <Link to="/proposta" className="inline-flex items-center gap-2 mt-8 text-[#1C5F1F] font-semibold text-sm hover:underline">
              Solicite uma proposta para sua lotérica <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
