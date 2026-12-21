import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const segments = [
  {
    title: "Mobilidade ferroviária",
    subtitle: "Recolhimento de valores em operações ferroviárias",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Transporte urbano",
    subtitle: "Soluções para sistemas de transporte coletivo",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rio_01_2013_TransOeste_5824.JPG?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Redes comerciais",
    subtitle: "Atendimento a estabelecimentos e redes de varejo",
    image: "/assets/carroussel/supermercado.jpg",
    fallback: "/assets/carroussel/varejo.jpg",
  },
  {
    title: "Postos de combustíveis",
    subtitle: "Coletas planejadas para o segmento",
    image: "/assets/carroussel/rede_combustivel.jpg",
    fallback: "/assets/carroussel/varejo.jpg",
  },
]

export default function GrandesOperacoesSection() {
  return (
    <section id="atuacao" className="bg-white py-20 md:py-28" aria-label="Onde atuamos">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-[720px]">
            <span className="uppercase tracking-[.21em] text-[#1C5F1F] text-[11px] font-bold">Nossa atuação</span>
            <h2 className="mt-3 text-[#193b2b] text-[32px] md:text-[46px] font-semibold tracking-tight leading-[1.13]">
              Soluções para diferentes operações.
            </h2>
            <p className="mt-4 max-w-[630px] text-[#68786d] text-base leading-relaxed">
              A ZKX une planejamento e atendimento próximo para transportar valores em diferentes segmentos no Rio de Janeiro.
            </p>
          </div>
          <Link to="/solucoes" className="inline-flex items-center gap-2 text-[#1C5F1F] text-sm font-semibold hover:underline shrink-0">
            Conheça nossas soluções <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-7">
          {segments.map((item, index) => (
            <article key={item.title} className="group">
              <div className="relative overflow-hidden bg-[#e1e8e2] h-[240px] sm:h-[285px] lg:h-[315px]">
                <img src={item.image} alt={`Fotografia ilustrativa do segmento: ${item.title}`}
                  loading="lazy"
                  onError={(e)=>{ if (!e.currentTarget.src.endsWith(item.fallback)) { e.currentTarget.onerror=null; e.currentTarget.src=item.fallback } }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11271c]/55 to-transparent pointer-events-none" />
                <span className="absolute bottom-5 left-6 text-white text-[11px] font-semibold tracking-[.17em]">{String(index+1).padStart(2,"0")} / ZKX</span>
              </div>
              <div className="flex items-start justify-between gap-3 pt-5">
                <div>
                  <h3 className="text-[#1a3828] font-semibold text-xl md:text-[24px] tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-[#66766c] text-sm leading-relaxed">{item.subtitle}</p>
                </div>
                <ArrowUpRight size={19} className="text-[#1C5F1F] shrink-0 mt-1" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
        <p className="text-[#87958a] text-xs mt-8">Imagens ilustrativas dos segmentos de atuação; não representam necessariamente coletas realizadas.</p>
      </div>
    </section>
  )
}
