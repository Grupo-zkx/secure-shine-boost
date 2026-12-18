import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const areas = [
  {
    title: "Trens",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960",
    span: "md:col-span-2",
  },
  {
    title: "BRT",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rio_01_2013_TransOeste_5824.JPG?width=960",
    span: "",
  },
  {
    title: "Metrô",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Metro_train_at_an_underground_platform%2C_Rio_de_Janeiro.jpg?width=960",
    span: "",
  },
  {
    title: "Grandes redes",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lojas_Americanas_-_BarraShopping.jpg?width=960",
    span: "",
  },
  {
    title: "Postos de combustíveis",
    image: "/assets/carroussel/rede_combustivel.jpg",
    span: "",
  },
  {
    title: "Mercados",
    image: "/assets/carroussel/supermercado.jpg",
    span: "md:col-span-2",
  },
]

export default function GrandesOperacoesSection() {
  return (
    <section id="atuacao" className="bg-[#f5f7f5] py-20 md:py-28">
      <div className="container mx-auto max-w-[1240px] px-5 md:px-9">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-11 md:mb-14">
          <div className="max-w-[750px]">
            <span className="uppercase tracking-[.2em] text-[#1C5F1F] text-[11px] font-semibold">Onde atuamos</span>
            <h2 className="text-[#152c25] text-3xl md:text-[43px] font-semibold tracking-tight leading-[1.14] mt-3">
              Presença em operações de diferentes dimensões.
            </h2>
            <p className="mt-5 text-[#66736b] text-base leading-relaxed max-w-[610px]">
              Do comércio à mobilidade urbana, a ZKX atende diferentes rotinas de recolhimento de valores no Rio de Janeiro.
            </p>
          </div>
          <Link to="/proposta" className="text-[#1C5F1F] font-semibold text-sm inline-flex items-center gap-2 shrink-0 hover:underline">
            Fale com nosso comercial <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-[6px] md:gap-2">
          {areas.map((area) => (
            <div key={area.title} className={`group relative overflow-hidden h-[155px] sm:h-[210px] md:h-[255px] ${area.span} bg-[#dce6df]`}>
              <img src={area.image} alt={`Fotografia ilustrativa: ${area.title}`}
                loading="lazy"
                onError={(e) => { if (!e.currentTarget.src.endsWith("/assets/carroussel/varejo.jpg")) e.currentTarget.src="/assets/carroussel/varejo.jpg" }}
                className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700" />
              <div className="absolute inset-x-0 bottom-0 pt-10 pb-4 px-4 md:px-5 bg-gradient-to-t from-[#102620]/85 to-transparent">
                <span className="text-white font-semibold text-sm sm:text-lg">{area.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
