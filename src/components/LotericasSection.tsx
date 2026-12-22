import { ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"

const diferenciais = [
  {title:"Conhecemos o negócio",text:"A experiência empresarial do fundador inclui a gestão de mais de 33 casas lotéricas no Rio de Janeiro."},
  {title:"Operação planejada",text:"Coletas e rotas organizadas em função da realidade de cada cliente."},
  {title:"Atendimento próximo",text:"Uma relação comercial direta, com atenção à rotina e às necessidades de cada operação."},
]

export default function LotericasSection() {
  return (
    <section id="sobre" className="bg-white py-20 md:py-28">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="grid lg:grid-cols-[.92fr_1.08fr] items-center gap-11 lg:gap-20">
          <div className="order-2 lg:order-1">
            <span className="text-[#1C5F1F] font-semibold tracking-[.2em] uppercase text-[11px]">Por que escolher a ZKX</span>
            <h2 className="text-[#1b3026] text-[31px] md:text-[44px] leading-[1.13] tracking-tight font-semibold mt-4">
              Não basta transportar valores. É preciso entender quem confia eles a nós.
            </h2>
            <p className="text-[#68756d] text-base md:text-lg leading-relaxed mt-6">
              Reunimos estrutura para atender grandes operações e conhecimento prático do mercado lotérico e comercial. Nosso diferencial está na forma de planejar e acompanhar cada atendimento.
            </p>
            <div className="mt-8 border-t border-[#dde5de]">
              {diferenciais.map((item)=>(
                <div key={item.title} className="py-5 flex items-start gap-4 border-b border-[#dde5de]">
                  <span className="w-6 h-6 mt-0.5 shrink-0 flex items-center justify-center text-[#1C5F1F]"><Check size={20} strokeWidth={1.8}/></span>
                  <div>
                    <h3 className="text-[#22372b] font-semibold text-base">{item.title}</h3>
                    <p className="text-[#6b7870] text-sm leading-relaxed mt-1">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/proposta" className="inline-flex mt-8 text-[#1C5F1F] font-semibold items-center gap-2 hover:underline text-sm">
              Converse com nossa equipe <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="relative order-1 lg:order-2">
            <img src="https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg"
              alt="Carro-forte da ZKX na lotérica Lotobel"
              loading="lazy"
              onError={(event)=>{event.currentTarget.onerror=null;event.currentTarget.src="/assets/carroussel/loterica.jpg"}}
              className="w-full h-[340px] md:h-[540px] object-cover object-center"/>
            <div className="absolute bottom-0 left-0 bg-[#1C5F1F] text-white py-4 px-6">
              <span className="block text-[28px] font-semibold leading-none">1.000+</span>
              <span className="block text-[11px] tracking-wide mt-1">clientes atendidos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
