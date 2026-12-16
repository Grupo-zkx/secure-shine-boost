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
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tremsupervia.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "BRT",
    category: "MOBILIDADE URBANA",
    description: "Atendimento especializado ao transporte urbano.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/BRT_Terminal_Alvorada_Rio_09_2015_269.JPG?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Metrô",
    category: "MOBILIDADE URBANA",
    description: "Soluções para operações metroviárias.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Esta%C3%A7%C3%A3o_S%C3%A3o_Crist%C3%B3v%C3%A3o_-_Metr%C3%B4_Rio.jpg?width=960",
    fallback: "/assets/carroussel/corporativo.jpg",
  },
  {
    title: "Lojas Americanas",
    category: "GRANDES REDES",
    description: "Transporte de valores para o varejo.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lojas_Americanas1.JPG?width=960",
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
    <section id="grandes-operacoes" className="bg-[#f8fafb] py-20 md:py-28">
      <div className="container mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-11 md:mb-14">
          <div className="max-w-[760px]">
            <span className="text-[#237E45] text-xs font-bold tracking-[.2em] uppercase">Presença no Rio de Janeiro</span>
            <h2 className="text-[#0d253d] text-3xl md:text-5xl font-black uppercase leading-tight mt-3">
              Grandes operações.<br /><span className="text-[#237E45]">A mesma confiança.</span>
            </h2>
            <p className="text-[#54636d] text-base md:text-lg leading-relaxed mt-5 max-w-[700px]">
              De casas lotéricas a redes comerciais e sistemas de mobilidade urbana,
              a ZKX transporta valores com planejamento, atendimento próximo e responsabilidade.
            </p>
          </div>
          <div className="lg:text-right">
            <span className="block text-4xl md:text-5xl font-black text-[#237E45]">+1.000</span>
            <span className="text-[#54636d] uppercase text-xs tracking-widest font-bold">Clientes atendidos</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {operacoes.map((item) => (
            <article key={item.title} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-[#e5ebe8]">
              <div className="relative h-[230px] md:h-[250px] overflow-hidden bg-[#d9e4e3]">
                <img
                  src={item.image}
                  alt={`Fotografia ilustrativa do segmento: ${item.title}`}
                  loading="lazy"
                  onError={(event) => { if (!event.currentTarget.src.endsWith(item.fallback)) event.currentTarget.src = item.fallback }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                />
                <div className="absolute inset-x-0 top-0 h-1 bg-[#237E45]" />
                <span className="absolute top-4 left-4 rounded-sm text-[10px] tracking-[.16em] text-white font-bold bg-[#0d253d]/85 px-3 py-2">
                  {item.category}
                </span>
              </div>
              <div className="p-6 min-h-[158px]">
                <h3 className="text-[#122a3b] font-extrabold text-xl leading-tight">{item.title}</h3>
                <p className="text-[#54636d] text-sm leading-relaxed mt-3">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row gap-5 justify-between md:items-center border-t border-[#dce5e2] pt-8">
          <p className="text-[#64717b] text-xs max-w-2xl leading-relaxed">
            Fotografias ilustrativas dos setores de atuação. A utilização das imagens não representa
            endosso das empresas ou dos operadores retratados.
          </p>
          <a href="/proposta" className="inline-flex items-center gap-2 rounded bg-[#237E45] hover:bg-[#1a6536] text-white px-6 py-3.5 font-bold text-sm uppercase tracking-wide transition-colors">
            Solicitar proposta <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 text-[10px] leading-relaxed text-[#78838b]">
          Créditos de fotografias externas: Trens — Henrique Freire / SuperVia, CC BY 2.0 BR;
          BRT — Wikimedia Commons (licença indicada na página de origem);
          Metrô — Wikimedia Commons (licença indicada na página de origem);
          Lojas Americanas — Junius, domínio público. Fotografias de postos e mercados: acervo visual já utilizado no site ZKX.
          {" "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Tremsupervia.jpg" target="_blank" rel="noopener noreferrer">Trens</a>
          {" · "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:BRT_Terminal_Alvorada_Rio_09_2015_269.JPG" target="_blank" rel="noopener noreferrer">BRT</a>
          {" · "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Esta%C3%A7%C3%A3o_S%C3%A3o_Crist%C3%B3v%C3%A3o_-_Metr%C3%B4_Rio.jpg" target="_blank" rel="noopener noreferrer">Metrô</a>
          {" · "}
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Lojas_Americanas1.JPG" target="_blank" rel="noopener noreferrer">Americanas</a>
        </p>
      </div>
    </section>
  )
}
