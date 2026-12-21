import { ArrowUpRight, Handshake, Truck, Lightbulb, LockKeyhole, Trophy } from "lucide-react"
import { Link } from "react-router-dom"

/** A trajetória do fundador é anterior à constituição da transportadora, em 2025. */
const milestones = [
  { label: "A ORIGEM", title: "Experiência no setor bancário", text: "A trajetória empresarial começa com o conhecimento do sistema financeiro e das necessidades de quem movimenta valores." },
  { label: "O CONHECIMENTO", title: "Mais de 33 casas lotéricas", text: "A atuação à frente de uma ampla rede de lotéricas no Rio de Janeiro trouxe uma visão prática das rotinas, dos desafios e da importância de cada coleta." },
  { label: "UM NOVO CAPÍTULO", title: "Nasce a ZKX, em 2025", text: "A experiência de quem conhece o cliente por dentro se transforma em uma transportadora de valores com estrutura, planejamento e atendimento próximo." },
]


const pillars = [
  { icon: Handshake, title: "COMPROMISSO COM O CLIENTE", description: "Atendimento próximo, transparente e atento às necessidades de cada operação." },
  { icon: Truck, title: "EFICIÊNCIA OPERACIONAL", description: "Frota blindada, planejamento de rotas e processos organizados." },
  { icon: Lightbulb, title: "INOVAÇÃO CONSTANTE", description: "Aprimoramento contínuo das soluções para acompanhar as necessidades dos clientes." },
  { icon: LockKeyhole, title: "SEGURANÇA TOTAL", description: "Procedimentos rigorosos no recolhimento e transporte de valores." },
  { icon: Trophy, title: "INTEGRIDADE E CREDIBILIDADE", description: "Experiência empresarial e compromisso com a confiança conquistada junto aos clientes." },
]

export default function AboutSection() {
  return (
    <>
    <section id="sobre" className="bg-white py-20 md:py-28" aria-label="Nossa história e trajetória">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-20">
          <div className="lg:sticky lg:top-28 self-start">
            <span className="uppercase text-[#1C5F1F] tracking-[.2em] text-[11px] font-semibold">Nossa trajetória</span>
            <h2 className="text-[#142b20] text-[36px] sm:text-[45px] lg:text-[54px] tracking-tight leading-[1.08] font-semibold mt-5">
              A ZKX nasceu de quem conhece o valor da confiança.
            </h2>
            <div className="w-14 h-[2px] bg-[#1C5F1F] mt-8" aria-hidden="true" />
            <p className="text-[#52645a] text-base md:text-lg leading-[1.85] mt-7">
              Antes de transportar valores, aprendemos a entender a realidade de quem depende deles todos os dias.
            </p>
            <p className="text-[#52645a] text-base md:text-lg leading-[1.85] mt-4">
              Esse conhecimento é a origem da ZKX: uma empresa fundada em 2025, que combina experiência empresarial anterior com uma operação dedicada ao presente e ao futuro dos nossos clientes.
            </p>
            <Link to="/proposta" className="inline-flex items-center gap-2 text-[#1C5F1F] font-semibold text-sm mt-8 hover:underline">
              Conheça nossa forma de atender <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative border-l border-[#d6dfd8] ml-2 lg:ml-4 pl-7 sm:pl-10 md:pl-14">
            {milestones.map((item, index) => (
              <article key={item.title} className={`relative ${index === milestones.length - 1 ? "pb-0" : "pb-12 md:pb-16"}`}>
                <span className="absolute -left-[34px] sm:-left-[46px] md:-left-[62px] top-[7px] w-3.5 h-3.5 rounded-full border-[3px] border-white bg-[#1C5F1F] ring-1 ring-[#1C5F1F]" aria-hidden="true" />
                <span className="text-[#1C5F1F] tracking-[.19em] font-bold text-[10px]">{item.label}</span>
                <h3 className="text-[#163226] mt-3 text-xl sm:text-2xl md:text-[28px] font-semibold leading-tight">{item.title}</h3>
                <p className="text-[#617168] leading-[1.8] text-sm sm:text-base mt-4 max-w-[520px]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-24 border-y border-[#dce5dd] py-8 md:py-10 grid md:grid-cols-[1fr_2fr] gap-4 md:gap-8 items-center">
          <span className="text-[#1C5F1F] text-[11px] font-semibold uppercase tracking-[.2em]">O que essa história significa para você?</span>
          <p className="text-[#20392a] font-medium text-lg md:text-[24px] leading-relaxed tracking-tight">
            Uma transportadora que entende a responsabilidade de cada recolhimento — e a importância de cada cliente.
          </p>
        </div>
      </div>
    </section>

    <section id="pilares" className="relative bg-[#f5f8f5] py-20 md:py-28 overflow-hidden" aria-label="Nossos pilares">
      <div className="absolute top-0 inset-x-0 h-px bg-[#dfe7df]" aria-hidden="true" />
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">
        <div className="max-w-[640px] mx-auto text-center mb-12 md:mb-16">
          <span className="uppercase text-[#1C5F1F] text-[11px] tracking-[.22em] font-bold">Nossa essência</span>
          <h2 className="text-[#193b2b] mt-3 font-semibold text-[34px] md:text-[46px] tracking-tight leading-tight">Nossos pilares</h2>
          <p className="mt-4 text-[#617468] leading-relaxed text-base">Princípios que orientam nossa atuação e a relação que construímos com cada cliente.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
          {pillars.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="group relative bg-white border border-[#dce6de] px-6 pt-9 pb-9 md:px-6 md:pt-10 md:pb-10 min-h-[275px] hover:border-[#8caf94] hover:shadow-[0_18px_36px_rgba(17,57,34,.08)] transition-all duration-300">
              <div className="flex items-start justify-between mb-8">
                <span className="w-[62px] h-[62px] flex items-center justify-center bg-[#eef5f0] border border-[#e0ebe2]">
                  <Icon className="w-8 h-8 text-[#1C5F1F]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="text-[#b2c5b6] font-semibold text-[11px] tracking-widest">0{index+1}</span>
              </div>
              <div className="w-8 h-[2px] bg-[#1C5F1F] mb-5" aria-hidden="true" />
              <h3 className="text-[#193b2b] font-bold uppercase tracking-[.02em] text-[14px] leading-[1.45] min-h-[42px]">{title}</h3>
              <p className="text-[#687a6d] mt-3 text-[13px] leading-[1.75]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
