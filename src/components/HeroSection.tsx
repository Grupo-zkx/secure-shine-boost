import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#10291e]" aria-label="ZKX Transporte de Valores e Segurança">
      <div className="relative min-h-[580px] md:min-h-0 md:aspect-[1600/1109]">
        <img src="/assets/hero-frota.jpg"
          alt="Frota de carros-fortes ZKX na sede da empresa"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover md:object-contain object-center" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(5,25,23,.70) 0%, rgba(5,25,23,.48) 25%, rgba(5,25,23,.08) 60%, transparent 88%)" }} />
        <div className="relative min-h-[580px] md:min-h-0 md:h-full container max-w-[1240px] mx-auto px-6 md:px-9 flex items-center pt-[82px]">
          <div className="max-w-[410px] md:max-w-[460px] pb-2 md:pb-7">
            <span className="block text-white/85 font-semibold text-[10px] md:text-[11px] tracking-[.24em] uppercase">
              ZKX · Transporte de Valores
            </span>
            <div className="w-11 h-[2px] bg-[#6cad67] mt-4" aria-hidden="true"/>
            <h1 className="mt-5 text-white font-semibold tracking-tight leading-[1.12] text-[33px] sm:text-[38px] md:text-[45px]">
              Segurança para o seu negócio.
            </h1>
            <p className="mt-5 text-white/90 text-sm md:text-[16px] leading-[1.75] max-w-[365px]">
              Transporte de valores com planejamento, pontualidade e atendimento próximo.
            </p>
            <Link to="/proposta" className="mt-7 inline-flex items-center gap-3 bg-[#1C5F1F] hover:bg-[#164C19] text-white text-xs md:text-sm font-semibold px-6 py-3.5 transition-colors">
              Solicitar proposta <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
