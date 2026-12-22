import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

/* Editorial institucional: mais fotografia, menos cartões e menos texto. */
const highlights = [
  { value: "1.000+", label: "clientes atendidos" },
  { value: "RJ", label: "atuação no estado" },
  { value: "Lotéricas", label: "especialidade do nosso time" },
]

const services = [
  {
    title: "Transporte de valores",
    category: "NOSSA OPERAÇÃO",
    description: "Coletas planejadas, equipes especializadas e frota blindada a serviço da sua empresa.",
    image: "/assets/hero-frota.jpg",
  },
  {
    title: "Redes comerciais",
    category: "SOLUÇÕES PARA VAREJO",
    description: "Atendimento a supermercados, farmácias, postos e estabelecimentos de diferentes portes.",
    image: "/assets/carroussel/supermercado.jpg",
  },
  {
    title: "Mobilidade urbana",
    category: "OPERAÇÕES DE GRANDE ESCALA",
    description: "Experiência em recolhimentos vinculados a sistemas de transporte no Rio de Janeiro.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
  },
]

export default function SolucoesHomeSection() {
  return (
    <>
      <section aria-label="ZKX em números" className="bg-white border-b border-[#e5e9e5]">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-9">
          <div className="grid grid-cols-3 py-7 md:py-10">
            {highlights.map((item, index) => (
              <div key={item.label} className={`px-3 md:px-8 ${index > 0 ? "border-l border-[#e1e6e1]" : ""}`}>
                <strong className="block text-[#183e29] text-lg sm:text-2xl md:text-[32px] leading-none font-bold tracking-tight">{item.value}</strong>
                <span className="block text-[#65746d] text-[10px] sm:text-xs md:text-sm mt-2 leading-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solucoes-home" className="bg-white py-20 md:py-28">
        <div className="container mx-auto max-w-[1240px] px-5 md:px-9">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
            <div>
              <span className="text-[#1C5F1F] font-semibold tracking-[.2em] uppercase text-[11px]">O que fazemos</span>
              <h2 className="text-[#122c26] text-3xl md:text-[43px] font-semibold tracking-tight leading-[1.14] mt-3">
                Soluções para operações que não podem parar.
              </h2>
            </div>
            <Link to="/solucoes" className="inline-flex items-center gap-2 text-[#1C5F1F] text-sm font-semibold hover:underline shrink-0">
              Conheça nossos serviços <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7 md:gap-8">
            {services.map((item) => (
              <article key={item.title} className="group">
                <div className="h-[240px] sm:h-[275px] md:h-[300px] overflow-hidden bg-[#e7ece8]">
                  <img
                    src={item.image}
                    alt={`Imagem do segmento ${item.title}`}
                    loading="lazy"
                    onError={(e) => { if (!e.currentTarget.src.endsWith("/assets/carroussel/corporativo.jpg")) e.currentTarget.src="/assets/carroussel/corporativo.jpg" }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="pt-6">
                  <span className="text-[#1C5F1F] uppercase tracking-[.17em] text-[10px] font-semibold">{item.category}</span>
                  <h3 className="text-[#1a3028] text-xl md:text-2xl font-semibold mt-2">{item.title}</h3>
                  <p className="text-[#61706a] leading-relaxed text-sm md:text-base mt-3">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
