import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#10291e]" aria-label="ZKX Transporte de Valores e Segurança">
      <div className="relative h-[560px] sm:h-[600px] md:h-auto md:aspect-[1600/940] xl:aspect-[1600/920] 2xl:aspect-auto 2xl:h-[min(84vh,900px)] 2xl:min-h-[620px] bg-[#10291e]">
        <div className="absolute inset-0 bg-[url('/assets/hero-frota.jpg')] bg-center bg-cover opacity-35 blur-[28px] scale-105" aria-hidden="true" />
        <img
          src="/assets/hero-frota.jpg"
          alt="Frota de carros-fortes ZKX na sede da empresa"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-top 2xl:object-contain 2xl:object-center"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(5,25,23,.70) 0%,rgba(5,25,23,.48) 25%,rgba(5,25,23,.08) 60%,transparent 88%)" }} />
        <div className="relative h-full container max-w-[1440px] mx-auto px-4 sm:px-6 md:px-7 2xl:px-10 flex items-start pt-[113px] md:pt-[122px] 2xl:pt-[148px]">
          <div className="max-w-[330px] md:max-w-[370px] pb-2 md:pb-7">
            <span className="block text-white/85 font-semibold text-[9px] md:text-[10px] tracking-[.18em] uppercase">ZKX · Transporte de Valores</span>
            <div className="w-9 h-[2px] bg-[#6cad67] mt-3" aria-hidden="true" />
            <h1 className="mt-4 text-white font-semibold tracking-tight leading-[1.14] text-[28px] sm:text-[32px] md:text-[36px]">Segurança para o seu negócio.</h1>
            <p className="mt-4 text-white/90 text-[13px] md:text-[14px] leading-[1.65] max-w-[315px]">Transporte de valores com planejamento, pontualidade e atendimento próximo.</p>
            <Link to="/proposta" className="mt-5 inline-flex items-center gap-2.5 bg-[#1C5F1F] hover:bg-[#164C19] text-white text-xs md:text-[13px] font-semibold px-5 py-3 transition-colors">
              Solicitar proposta <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
          <div className="h-16 bg-gradient-to-t from-[#071f14]/55 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-2.5 md:bottom-3 left-4 sm:left-6 md:left-7 right-auto max-w-[80%] text-left text-white text-[11px] sm:text-[12px] md:text-[13px] font-semibold italic tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,.75)]">
            Quem é daqui, atende melhor!
          </p>
        </div>
      </div>
    </section>
  )
}
