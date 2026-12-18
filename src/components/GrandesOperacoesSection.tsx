import { ArrowUpRight } from "lucide-react"

/**
 * Fotografias documentais dos sistemas/segmentos (não são registros de coletas).
 * Fontes públicas e créditos abaixo. A ZKX mantém a responsabilidade pelos dados de suas operações.
 */
const operacoes = [
  {
    title: "Trens do Rio",
    category: "MOBILIDADE URBANA",
    description: "Recolhimento de valores em operações ferroviárias.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "BRT",
    category: "MOBILIDADE URBANA",
    description: "Atendimento especializado ao transporte urbano.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rio_01_2013_TransOeste_5824.JPG?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Metrô",
    category: "MOBILIDADE URBANA",
    description: "Soluções para operações metroviárias.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Metro_train_at_an_underground_platform%2C_Rio_de_Janeiro.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Lojas Americanas",
    category: "GRANDES REDES",
    description: "Transporte de valores para o varejo.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lojas_Americanas_-_BarraShopping.jpg?width=960",
    fallback: "/assets/carroussel/varejo.jpg",
  },
  {
    title: "Postos de combustíveis",
    category: "COMÉRCIO",
    description: "Coletas programadas para redes de postos.",
    image: "/assets/carroussel/rede_combustivel.jpg",
    fallback: "/assets/carroussel/rede_combustivel.jpg",
  },
  {
    title: "Mercados e supermercados",
    category: "VAREJO",
    description: "Operações para estabelecimentos e redes varejistas.",
    image: "/assets/carroussel/supermercado.jpg",
    fallback: "/assets/carroussel/supermercado.jpg",
  },
]

export default function GrandesOperacoesSection() {
  return (
    <section id="atuacao" className="bg-[#f8fafb] py-20 md:py-28">
      <div className="container mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-11 md:mb-14">
          <div className="max-w-[760px]">
            <span className="text-[#1C5F1F] text-xs font-bold tracking-[.2em] uppercase">Presença no Rio de Janeiro</span>
            <h2 className="text-[#0d253d] text-3xl md:text-5xl font-black uppercase leading-tight mt-3">
              Grandes operações.<br /><span className="text-[#1C5F1F]">A mesma confiança.</span>
            </h2>
            <p className="text-[#54636d] text-base md:text-lg leading-relaxed mt-5 max-w-[700px]">
              De casas lotéricas a redes comerciais e sistemas de mobilidade urbana,
              a ZKX transporta valores com planejamento, atendimento próximo e responsabilidade.
            </p>
          </div>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {operacoes.map((item) => (
            <article key={item.title} className={`group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-[#e5ebe8] ${item.title === "Trens do Rio" ? "col-span-2 row-span-2" : "col-span-1"}`}>
              <div className={`relative overflow-hidden bg-[#d9e4e3] ${item.title === "Trens do Rio" ? "h-[320px] md:h-[525px]" : "h-[155px] sm:h-[210px] md:h-[250px]"}`}>
                <img
                  src={item.image}
                  alt={`Fotografia ilustrativa do segmento: ${item.title}`}
                  loading="lazy"
                  onError={(event) => { if (!event.currentTarget.src.endsWith(item.fallback)) event.currentTarget.src = item.fallback }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                />
                <div className="absolute inset-x-0 top-0 h-1 bg-[#1C5F1F]" />
                <span className="absolute top-4 left-4 rounded-sm text-[10px] tracking-[.16em] text-white font-bold bg-[#0d253d]/85 px-3 py-2">
                  {item.category}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 pt-14 pb-5 px-4 md:px-6 bg-gradient-to-t from-[#081c19]/90 via-[#081c19]/55 to-transparent">
                <h3 className="text-white font-extrabold text-sm sm:text-lg md:text-xl leading-tight">{item.title}</h3>
                <p className="hidden sm:block text-white/85 text-xs md:text-sm leading-relaxed mt-1">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="/proposta" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1C5F1F] hover:bg-[#164C19] text-white px-7 py-3.5 font-bold text-sm uppercase tracking-wide transition-colors">
            Solicitar proposta <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
