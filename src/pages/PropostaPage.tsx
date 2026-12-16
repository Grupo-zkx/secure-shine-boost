import React, { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { solutions } from "@/data/solutions"
import { heroTagline } from "@/data/hero"

type FormData = {
  company: string
  contactName: string
  email: string
  phone: string
  service: string
  message?: string
}

const VERDE = "#00723B"
const PRATA = "#BFC8CC"

export default function ProposePage(): JSX.Element {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: { service: "Transporte de Valores" },
  })

  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error"
    message?: string
  }>({ type: "idle" })

  async function onSubmit(data: FormData) {
    try {
      setStatus({ type: "idle" })
      // Exemplo: enviar para /api/propostas — adapte conforme seu backend
      const res = await fetch("/api/propostas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || "Erro ao enviar pedido")
      }

      setStatus({
        type: "success",
        message:
          "Proposta solicitada com sucesso. Nossa equipe entrará em contato pelos dados informados.",
      })
      reset()
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err?.message || "Falha ao enviar. Tente novamente.",
      })
    }
  }

  return (
    <>
      {/* Banner institucional — mesma identidade do Hero da Home */}
      <section
        aria-label="Solicitar Proposta - Banner"
        className="w-full relative flex flex-col"
        style={{ minHeight: "38vh", background: "#08142d" }}
      >
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage: "url(/assets/hero-frota.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,17,40,0.66) 0%, rgba(8,22,52,0.50) 50%, rgba(6,17,40,0.72) 100%)",
          }}
        />
        <motion.div
          className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-16"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", delay: 0.08 }}
          style={{ minHeight: "38vh" }}
        >
          <h1
            className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-white"
            style={{
              letterSpacing: "0.018em",
              textShadow: "0 3px 22px rgba(0,0,0,.45)",
            }}
          >
            Solicitar Proposta
          </h1>
          <p
            className="mt-4 max-w-lg text-white/90 font-medium text-base md:text-lg"
            style={{ textShadow: "0 1px 10px rgba(0,0,0,.5)" }}
          >
            Conte suas necessidades para receber um atendimento comercial personalizado.
          </p>
        </motion.div>
        <div
          className="w-full"
          style={{
            background: `${VERDE}f2`,
            borderTop: "2px solid rgba(255,255,255,.12)",
          }}
        >
          <div className="max-w-[1200px] mx-auto px-6 py-2.5 text-center">
            <span className="text-white font-semibold italic text-sm md:text-base">
              {heroTagline}
            </span>
          </div>
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="max-w-2xl mx-auto py-12 px-4"
      >
        <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-2xl p-6 shadow-md border border-[#f0f3f4]"
      >
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <img
            src="/assets/icone_proposta.png"
            alt="Solicitar Proposta"
            className="w-5 h-5 object-contain"
          />
          Solicitar Proposta
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          Preencha os dados abaixo e nossa equipe entrará em contato.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col">
            <span className="text-sm text-slate-600 mb-1">Empresa *</span>
            <input
              {...register("company", { required: "Informe a empresa" })}
              autoComplete="organization"
              className="px-3 py-2 rounded border border-[#e6eaeb] focus:ring-2 focus:ring-[#00723B]/30"
            />
            {errors.company && (
              <span className="text-xs text-red-600 mt-1">
                {errors.company.message}
              </span>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-slate-600 mb-1">
              Nome do contato *
            </span>
            <input
              {...register("contactName", {
                required: "Informe o nome de contato",
              })}
              autoComplete="name"
              className="px-3 py-2 rounded border border-[#e6eaeb] focus:ring-2 focus:ring-[#00723B]/30"
            />
            {errors.contactName && (
              <span className="text-xs text-red-600 mt-1">
                {errors.contactName.message}
              </span>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-slate-600 mb-1">E-mail *</span>
            <input
              type="email"
              autoComplete="email"
              {...register("email", {
                required: "Informe o e-mail",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "E-mail inválido",
                },
              })}
              className="px-3 py-2 rounded border border-[#e6eaeb] focus:ring-2 focus:ring-[#00723B]/30"
            />
            {errors.email && (
              <span className="text-xs text-red-600 mt-1">
                {errors.email.message}
              </span>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-slate-600 mb-1">Telefone *</span>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              {...register("phone", { required: "Informe o telefone" })}
              className="px-3 py-2 rounded border border-[#e6eaeb] focus:ring-2 focus:ring-[#00723B]/30"
              placeholder="(21) 99999-9999"
            />
            {errors.phone && (
              <span className="text-xs text-red-600 mt-1">
                {errors.phone.message}
              </span>
            )}
          </label>
        </div>

        <label className="flex flex-col mt-3">
          <span className="text-sm text-slate-600 mb-1">
            Serviço de interesse *
          </span>
          <select
            {...register("service", { required: "Selecione um serviço" })}
            className="px-3 py-2 rounded border border-[#e6eaeb] focus:ring-2 focus:ring-[#00723B]/30"
          >
            <option value="" disabled>
              Selecione…
            </option>
            {solutions.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <span className="text-xs text-red-600 mt-1">
              {errors.service.message}
            </span>
          )}
        </label>

        <label className="flex flex-col mt-3">
          <span className="text-sm text-slate-600 mb-1">
            Detalhes / Mensagem
          </span>
          <textarea
            {...register("message")}
            className="px-3 py-2 rounded border border-[#e6eaeb] min-h-[120px] focus:ring-2 focus:ring-[#00723B]/30"
            placeholder="Descreva volume, frequência, locais e observações"
          />
        </label>

        <div className="flex items-center gap-3 mt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#00723B] hover:bg-[#00592D] px-4 py-2"
          >
            {isSubmitting ? "Enviando..." : "Solicitar Proposta"}
          </Button>

          {/* <button
            type="button"
            onClick={() => {
              // download mock
              alert("Download de briefing (mock)")
            }}
            className="text-sm px-3 py-2 rounded border border-[#e6eaeb]"
          >
            Baixar briefing
          </button> */}
        </div>

        {status.type === "success" && (
          <p className="mt-3 text-sm text-green-700">{status.message}</p>
        )}
        {status.type === "error" && (
          <p className="mt-3 text-sm text-red-600">{status.message}</p>
        )}

        <p className="mt-3 text-xs text-slate-500">
          Seus dados serão utilizados para o retorno da solicitação comercial.
        </p>
      </form>
      </motion.div>
    </>
  )
}
