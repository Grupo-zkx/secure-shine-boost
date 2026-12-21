import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

const segments = [
  {title:"Mobilidade ferroviária",image:"https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960"},
  {title:"Transporte urbano",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Rio_01_2013_TransOeste_5824.JPG?width=960"},
  {title:"Redes comerciais",image:"/assets/carroussel/supermercado.jpg"},
  {title:"Postos de combustíveis",image:"/assets/carroussel/rede_combustivel.jpg"},
]

export default function GrandesOperacoesSection(){
  return (
    <section id="atuacao" className="bg-[#f5f7f5] py-16 md:py-24">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-10">
          <div>
            <span className="text-[#1C5F1F] text-[11px] uppercase tracking-[.2em] font-semibold">Onde atuamos</span>
            <h2 className="mt-3 text-[#182e25] text-3xl md:text-[42px] font-semibold leading-tight tracking-tight">Experiência em diferentes segmentos.</h2>
          </div>
          <Link to="/solucoes" className="inline-flex gap-2 items-center text-sm text-[#1C5F1F] hover:underline font-semibold">
            Conheça nossas soluções <ArrowUpRight size={17} aria-hidden="true"/>
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          {segments.map(item=>(
            <div key={item.title} className="relative overflow-hidden group bg-[#dce6df]">
              <img src={item.image} alt={`Imagem ilustrativa do segmento ${item.title}`} loading="lazy"
                onError={(e)=>{e.currentTarget.onerror=null;e.currentTarget.src="/assets/carroussel/corporativo.jpg"}}
                className="w-full h-[190px] md:h-[265px] object-cover transition-transform duration-700 group-hover:scale-[1.035]"/>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2116]/80 to-transparent pt-12 px-4 pb-4">
                <span className="text-white font-semibold text-sm sm:text-base">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#69786d]">Fotografias de referência dos segmentos atendidos.</p>
      </div>
    </section>
  )
}
