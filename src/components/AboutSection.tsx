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

    <section id="pilares" className="relative overflow-hidden bg-[#eef5ee] py-16 md:py-24" aria-label="Nossos pilares">
      <div className="absolute top-0 right-0 w-20 md:w-36 h-28 bg-[#1C5F1F] opacity-90 [clip-path:polygon(73%_0,100%_0,45%_100%,18%_100%)]" aria-hidden="true" />
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9 relative">
        <div className="max-w-[780px] mb-10 md:mb-14">
          <div className="flex items-center gap-4">
            <span className="w-3 h-9 md:h-11 skew-x-[-24deg] bg-[#1C5F1F] shrink-0" aria-hidden="true" />
            <h2 className="text-[#142c1c] text-[32px] md:text-[46px] font-extrabold uppercase tracking-tight leading-tight">Nossos Pilares</h2>
          </div>
          <div className="w-20 h-[3px] bg-[#1C5F1F] mt-4 ml-10" aria-hidden="true" />
          <p className="mt-4 ml-0 md:ml-10 text-[#55685c] leading-relaxed text-base md:text-lg">
            Princípios que orientam nossa operação e fortalecem a segurança, a eficiência e a confiança em cada atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-2.5">
          {pillars.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="flex flex-col bg-white border border-[#d4e1d4] rounded-2xl shadow-[0_5px_12px_rgba(13,56,24,.06)] hover:shadow-[0_15px_28px_rgba(13,56,24,.12)] transition-shadow px-5 lg:px-5 py-7 md:py-8 min-h-[295px]">
              <span className="text-[#1C5F1F] font-extrabold text-[21px] tracking-tight">0{index + 1}</span>
              <Icon className="mt-7 mb-6 w-12 h-12 text-[#1C5F1F]" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="text-[#173a22] font-extrabold uppercase text-[14px] lg:text-[15px] leading-[1.3] min-h-[42px]">{title}</h3>
              <span className="w-9 h-[2px] bg-[#3e8b34] my-3.5" aria-hidden="true" />
              <p className="text-[#596b5f] text-[13px] leading-[1.55]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
