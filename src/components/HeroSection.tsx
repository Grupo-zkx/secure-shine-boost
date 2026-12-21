import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#10291e]" aria-label="ZKX Transporte de Valores e Segurança">
      <div className="relative h-[550px] md:h-[660px]">
        <img src="/assets/hero-frota.jpg" alt="Frota de carros-fortes da ZKX na sede" className="absolute inset-0 w-full h-full object-cover object-center" fetchPriority="high"/>
        <div className="absolute inset-0" style={{background:"linear-gradient(90deg, rgba(7,25,23,.82) 0%, rgba(7,25,23,.60) 27%, rgba(7,25,23,.14) 60%, transparent 88%)"}}/>
        <div className="relative h-full container max-w-[1240px] mx-auto px-6 md:px-9 flex items-center">
          <div className="max-w-[540px] py-12">
            <span className="text-[#d3e2d5] font-semibold text-[11px] tracking-[.22em] uppercase">ZKX · Transporte de Valores e Segurança</span>
            <h1 className="mt-5 text-white font-semibold tracking-tight leading-[1.06] text-[35px] sm:text-[43px] md:text-[58px]">A segurança de uma grande operação. A atenção que seu negócio merece.</h1>
            <p className="mt-6 text-white/90 text-base md:text-lg leading-relaxed max-w-[450px]">Transporte de valores com estrutura, planejamento e atendimento próximo no Rio de Janeiro.</p>
            <Link to="/proposta" className="mt-8 inline-flex items-center gap-3 bg-[#1C5F1F] hover:bg-[#164C19] text-white text-sm font-semibold px-7 py-4 transition-colors">Solicitar proposta <ArrowUpRight size={18} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
