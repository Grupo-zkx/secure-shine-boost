import { Clock3, ShieldCheck, Handshake } from "lucide-react"

const values = [
  { icon: ShieldCheck, name: "Segurança operacional", description: "Planejamento e procedimentos adequados a cada operação." },
  { icon: Clock3, name: "Pontualidade", description: "Organização de coletas e respeito aos horários combinados." },
  { icon: Handshake, name: "Compromisso", description: "Atendimento próximo e respeito à confiança de cada cliente." },
]

export default function AboutSection() {
  return (
    <>
      <section id="sobre" className="bg-white py-20 md:py-28">
        <div className="container max-w-[1240px] mx-auto px-5 md:px-9 grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-20 items-center">
          <div className="relative h-[330px] sm:h-[430px] lg:h-[470px] overflow-hidden bg-[#e4e9e5]">
            <img src="/assets/hero-frota.jpg" loading="lazy" alt="Frota ZKX na sede" className="h-full w-full object-cover object-center" />
          </div>
          <div>
            <span className="text-[#1C5F1F] text-[11px] font-semibold tracking-[.2em] uppercase">Sobre a ZKX</span>
            <h2 className="text-[#152f27] text-3xl md:text-[43px] font-semibold tracking-tight leading-[1.16] mt-4">
              Uma nova empresa. Experiência construída ao longo de décadas.
            </h2>
            <div className="h-[2px] w-14 bg-[#1C5F1F] mt-7 mb-7" aria-hidden="true" />
            <p className="text-[#637168] leading-[1.85] text-base md:text-lg">
              Fundada em 2025, a ZKX Transporte de Valores e Segurança reúne estrutura operacional e a experiência empresarial de seu fundador, com trajetória no setor bancário e na gestão de casas lotéricas.
            </p>
            <p className="text-[#637168] leading-[1.85] mt-4 text-base md:text-lg">
              Nossa atuação é dedicada ao transporte e recolhimento de numerário para empresas no Rio de Janeiro.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#f6f8f6] py-15 md:py-20 border-y border-[#e6eae6]" aria-label="Nossos pilares">
        <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
          <h2 className="text-[#163128] text-2xl md:text-3xl font-semibold mb-9 md:mb-12">O que orienta nosso trabalho</h2>
          <div className="grid md:grid-cols-3 gap-8 md:gap-0">
            {values.map(({icon: Icon,name,description},index)=>(
              <div key={name} className={`md:px-8 ${index===0 ? "md:pl-0" : "md:border-l md:border-[#d8dfd9]"}`}>
                <Icon className="w-7 h-7 text-[#1C5F1F]" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-[#172f25] text-lg font-semibold mt-5">{name}</h3>
                <p className="text-[#6c7870] text-sm md:text-base leading-relaxed mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
