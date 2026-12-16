import { ArrowUpRight, CheckCircle2 } from "lucide-react"

export default function LotericasSection() {
  return (
    <section id="lotericas" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <img src="https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg" alt="Carro-forte ZKX em frente à Lotobel" loading="lazy" className="w-full h-[300px] sm:h-[400px] lg:h-[490px] object-cover rounded-xl shadow-xl" />
          <div className="absolute -bottom-4 left-4 sm:left-6 bg-[#00723B] rounded-md px-5 py-4 shadow-lg">
            <span className="block text-white text-xs font-bold tracking-[.14em] uppercase">Especialidade ZKX</span>
            <span className="block text-white text-xl sm:text-2xl font-extrabold mt-1">Casas lotéricas</span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <span className="uppercase tracking-[.2em] text-xs font-bold text-[#00723B]">Quem entende de lotérica, escolhe a ZKX</span>
          <h2 className="text-[#0d253d] uppercase font-black text-3xl md:text-4xl lg:text-[44px] leading-[1.12] mt-4">Sua lotérica nas mãos de quem conhece o seu negócio.</h2>
          <div className="w-16 h-1 bg-[#00723B] rounded mt-6 mb-6" aria-hidden="true" />
          <p className="text-[#50616a] leading-relaxed text-base md:text-lg">
            A experiência empresarial da ZKX no segmento lotérico se traduz em soluções de
            recolhimento e transporte de valores planejadas para a rotina de cada unidade.
            Pontualidade, atendimento próximo e eficiência para quem precisa manter o caixa em movimento.
          </p>
          <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4 mt-7">
            {["Coletas programadas", "Atendimento especializado", "Planejamento operacional", "Foco em pontualidade"].map((item) => (
              <div className="flex items-center gap-2.5" key={item}>
                <CheckCircle2 className="w-5 h-5 shrink-0 text-[#00723B]" aria-hidden="true" />
                <span className="font-semibold text-[#153147] text-sm">{item}</span>
              </div>
            ))}
          </div>
          <a href="/proposta" className="inline-flex gap-2 items-center mt-9 px-6 py-3.5 bg-[#00723B] hover:bg-[#00592D] text-white font-bold rounded-md uppercase text-sm tracking-wide transition-colors">
            Solicitar proposta para minha lotérica <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
