import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const segments = [
  {
    title: "Trens Urbanos",
    subtitle: "Coleta e atendimento em operações ferroviárias.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "BRT",
    subtitle: "Atendimento especializado ao transporte urbano.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rio_01_2013_TransOeste_5824.JPG?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Redes Comerciais",
    subtitle: "Atendimento a mercados, padarias e lojas.",
    image: "/assets/carroussel/supermercado.jpg",
    fallback: "/assets/carroussel/varejo.jpg",
  },
  {
    title: "Postos de Combustíveis",
    subtitle: "Coletas planejadas com segurança e pontualidade.",
    image: "/assets/carroussel/rede_combustivel.jpg",
    fallback: "/assets/carroussel/varejo.jpg",
  },
]

export default function GrandesOperacoesSection() {
  return (
    <section id="atuacao" className="bg-white py-16 md:py-24" aria-label="Nossa atuação">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="flex items-start gap-4 mb-3">
          <span className="w-3 h-9 md:h-11 skew-x-[-24deg] bg-[#1C5F1F] mt-1 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-[#132a1b] text-[32px] md:text-[46px] font-extrabold uppercase tracking-tight leading-[1.1]">
              Nossa Atuação
            </h2>
            <p className="text-[#58685e] text-base md:text-lg leading-relaxed mt-3">
              Soluções para diferentes operações.
            </p>
          </div>
        </div>
        <div className="w-20 h-[3px] bg-[#1C5F1F] ml-10 mb-10 md:mb-12" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {segments.map(item => (
            <article key={item.title} className="group bg-[#f7f9f7] rounded-xl overflow-hidden border border-[#edf0ed]">
              <div className="bg-[#d9e5da] overflow-hidden h-[240px] sm:h-[285px] md:h-[305px]">
                <img src={item.image}
                  alt={`Imagem ilustrativa do segmento: ${item.title}`}
                  loading="lazy"
                  onError={(event) => { if (!event.currentTarget.src.endsWith(item.fallback)) { event.currentTarget.onerror=null; event.currentTarget.src=item.fallback } }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="relative bg-[#f8faf8] px-6 py-4 md:py-5">
                <div className="border-l-[3px] border-[#1C5F1F] pl-4">
                  <h3 className="font-extrabold text-[#1b3321] text-lg md:text-xl leading-tight">{item.title}</h3>
                  <p className="mt-1 text-[#606f64] text-sm leading-relaxed">{item.subtitle}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-8">
          <p className="text-[#86938a] text-xs">Imagens ilustrativas dos segmentos atendidos.</p>
          <Link to="/solucoes" className="inline-flex items-center gap-2 text-[#1C5F1F] text-sm font-semibold hover:underline">
            Conheça nossas soluções <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
