import { ArrowUpRight, Banknote, Store, Building2, TrainFront } from "lucide-react"
import { Link } from "react-router-dom"

const highlights = [
  {value:"+1.000", label:"CLIENTES ATENDIDOS", detail:"Confiança que cresce"},
  {value:"2025", label:"FUNDAÇÃO DA ZKX", detail:"Uma operação em expansão"},
  {value:"RJ", label:"PRESENÇA REGIONAL", detail:"Rio de Janeiro"},
]

const services = [
  {
    title:"Transporte de valores",
    eyebrow:"01 / TRANSPORTE",
    description:"Recolhimento e transporte de numerário com frota blindada e equipes especializadas.",
    image:"/assets/hero-frota.jpg",
    Icon:Banknote,
  },
  {
    title:"Casas lotéricas",
    eyebrow:"02 / ESPECIALIDADE",
    description:"Coletas planejadas para a rotina de quem conhece o mercado lotérico.",
    image:"https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg",
    Icon:Store,
  },
  {
    title:"Redes comerciais",
    eyebrow:"03 / VAREJO",
    description:"Atendimento a mercados, farmácias, postos e estabelecimentos comerciais.",
    image:"/assets/carroussel/supermercado.jpg",
    Icon:Building2,
  },
  {
    title:"Mobilidade urbana",
    eyebrow:"04 / OPERAÇÕES",
    description:"Recolhimento de valores em sistemas de transporte urbano.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
    Icon:TrainFront,
  },
]

export default function SolucoesHomeSection() {
  return (
    <>
      <section aria-label="Indicadores da ZKX" className="bg-white border-b border-[#e6ece7]">
        <div className="container mx-auto px-5 md:px-8 grid grid-cols-3 divide-x divide-[#e3eae5] py-8 md:py-12">
          {highlights.map((item)=>(
            <div key={item.label} className="text-center px-2 md:px-8">
              <div className="text-[#1C5F1F] text-3xl md:text-5xl font-black tracking-tight">{item.value}</div>
              <div className="uppercase text-[#20382d] font-extrabold tracking-wider text-[10px] sm:text-xs md:text-sm mt-2">{item.label}</div>
              <p className="hidden sm:block text-xs md:text-sm text-[#78877d] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solucoes-home" className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-[#1C5F1F] uppercase font-bold tracking-[.2em] text-xs">O que fazemos</span>
              <h2 className="uppercase text-[#172c29] text-3xl md:text-5xl font-black mt-3">Soluções para o seu negócio</h2>
              <p className="max-w-[630px] text-[#66746c] mt-4 leading-relaxed">Operações planejadas para atender diferentes setores, com o mesmo compromisso de segurança e pontualidade.</p>
            </div>
            <Link to="/solucoes" className="inline-flex items-center gap-2 text-[#1C5F1F] font-extrabold text-sm uppercase hover:underline whitespace-nowrap">Conheça nossas soluções <ArrowUpRight size={17} aria-hidden="true"/></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
            {services.map(({title,description,image,eyebrow,Icon})=>(
              <article key={title} className="group border border-[#e2e9e3] rounded-xl overflow-hidden bg-white hover:shadow-[0_18px_45px_rgba(16,46,29,.10)] transition-shadow">
                <div className="h-[225px] lg:h-[250px] relative overflow-hidden bg-[#dfe5df]">
                  <img src={image} alt={title} loading="lazy" onError={(e)=>{ if (!e.currentTarget.src.includes("/assets/carroussel/varejo.jpg")) e.currentTarget.src="/assets/carroussel/varejo.jpg" }} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"/>
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0c1c15]/55 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-white text-[10px] font-bold tracking-[.18em]">{eyebrow}</span>
                </div>
                <div className="p-6">
                  <Icon size={23} className="text-[#1C5F1F]" aria-hidden="true"/>
                  <h3 className="uppercase text-[#23342e] font-extrabold text-lg mt-4">{title}</h3>
                  <p className="text-[#68776f] text-sm leading-relaxed mt-2 min-h-[66px]">{description}</p>
                  <Link to="/proposta" className="inline-flex gap-1.5 items-center text-[#1C5F1F] text-xs font-extrabold uppercase mt-5 hover:underline">Solicitar proposta <ArrowUpRight size={15}/></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
