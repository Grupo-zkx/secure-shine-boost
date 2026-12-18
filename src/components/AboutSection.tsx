import { Clock3, ShieldCheck, Handshake } from "lucide-react"
import { Link } from "react-router-dom"

const pillars=[
  {icon:ShieldCheck,title:"Segurança operacional",description:"Procedimentos e planejamento em cada recolhimento e transporte de valores."},
  {icon:Clock3,title:"Pontualidade",description:"Rotas e horários organizados para atender à rotina de cada cliente."},
  {icon:Handshake,title:"Compromisso",description:"Relacionamento próximo, responsabilidade e atenção às necessidades de cada operação."},
]

export default function AboutSection(){
  return (
    <>
      <section id="sobre" className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative">
            <img src="/assets/hero-frota.jpg" loading="lazy" alt="Frota de carros-fortes ZKX na sede da empresa" className="w-full h-[310px] sm:h-[420px] lg:h-[480px] object-cover rounded-xl"/>
            <div className="absolute left-0 bottom-0 bg-[#1C5F1F] text-white py-5 px-6 rounded-tr-xl rounded-bl-xl">
              <span className="block text-2xl md:text-3xl font-black">2025</span>
              <span className="block text-[11px] font-bold uppercase tracking-[.15em]">Fundação da ZKX TV</span>
            </div>
          </div>
          <div className="max-w-[640px]">
            <span className="uppercase font-bold tracking-[.18em] text-[#1C5F1F] text-xs">Nossa trajetória</span>
            <h2 className="text-[#182f25] uppercase font-black leading-[1.12] text-3xl md:text-4xl lg:text-[43px] mt-4">
              Uma história de experiência. Uma empresa que não para de crescer.
            </h2>
            <div className="w-16 h-1 bg-[#1C5F1F] rounded mt-6 mb-6" aria-hidden="true"/>
            <div className="space-y-4 text-[#66746c] leading-relaxed text-base">
              <p>A experiência empresarial por trás da ZKX começou no setor bancário e ganhou força no mercado lotérico, com a administração de mais de <strong className="text-[#25382f]">33 casas lotéricas</strong> no Rio de Janeiro.</p>
              <p>Após mais de duas décadas de atuação em diferentes negócios, essa trajetória inspirou a criação da <strong className="text-[#25382f]">ZKX Transporte de Valores e Segurança</strong>, fundada em 2025.</p>
              <p>Hoje, a transportadora amplia sua presença no mercado fluminense, unindo estrutura operacional, conhecimento do cliente e compromisso com cada coleta.</p>
            </div>
            <Link to="/proposta" className="inline-flex items-center mt-7 px-6 py-3.5 rounded-md border border-[#1C5F1F] text-[#1C5F1F] hover:bg-[#f0f6f0] text-sm uppercase font-extrabold">Fale com a ZKX</Link>
          </div>
        </div>
      </section>
      <section className="bg-[#f6f9f6] py-16 md:py-20 border-y border-[#e5eee6]" aria-label="Pilares da ZKX">
        <div className="container mx-auto px-5 md:px-8">
          <div className="text-center max-w-[660px] mx-auto mb-10">
            <span className="text-[#1C5F1F] tracking-[.2em] text-xs font-bold uppercase">O que nos move</span>
            <h2 className="text-[#192d24] text-3xl md:text-4xl uppercase font-black mt-3">Nossos pilares</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5 md:gap-7">
            {pillars.map(({icon:Icon,title,description})=>(
              <article key={title} className="bg-white rounded-xl border border-[#e1e9e2] px-7 md:px-8 py-8 shadow-[0_10px_35px_rgba(20,48,27,.045)]">
                <div className="w-14 h-14 bg-[#edf4ed] rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} strokeWidth={1.7} className="text-[#1C5F1F]" aria-hidden="true"/>
                </div>
                <h3 className="text-[#1C5F1F] uppercase text-lg font-extrabold mb-3">{title}</h3>
                <p className="text-[#65736a] leading-relaxed text-sm md:text-base">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
