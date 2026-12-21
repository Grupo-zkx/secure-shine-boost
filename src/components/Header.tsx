import { useEffect, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"

const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Atuação", href: "/#atuacao" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Proposta", href: "/proposta" },
]

const access = [
  { label: "Corporativo", href: "https://zkx.satmob.com.br" },
  { label: "Plataforma ZKX", href: "https://routepro.grupozkx.com.br" },
  { label: "E-mail", href: "https://webmail-seguro.com.br/v2/" },
]

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [restrictedOpen, setRestrictedOpen] = useState(false)

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 28)
    check()
    window.addEventListener("scroll", check, { passive: true })
    return () => window.removeEventListener("scroll", check)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setRestrictedOpen(false)
  }, [location.pathname])

  const isHome = location.pathname === "/"
  const floating = isHome && !scrolled && !mobileOpen
  const navColor = floating ? "text-white hover:text-white/75" : "text-[#1d482c] hover:text-[#1C5F1F]"
  const navigateTo = (href: string) => {
    setMobileOpen(false)
    setRestrictedOpen(false)
    if (href === "/") {
      if (location.pathname !== "/") navigate("/")
      else window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    if (href.startsWith("/#")) {
      const id = href.slice(2)
      if (location.pathname !== "/") {
        navigate(href)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } else {
      navigate(href)
    }
  }

  return (
    <header
      className={`${isHome ? "fixed" : "sticky"} top-0 left-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300 ${floating
        ? "bg-[#091c17]/20 border-b border-white/20"
        : "bg-white/95 backdrop-blur-xl border-b border-[#e4eae5] shadow-[0_5px_24px_rgba(14,44,25,.07)]"}`}
      aria-label="Cabeçalho principal"
    >
      <nav className="container max-w-[1440px] mx-auto flex h-[82px] items-center justify-between gap-4 px-5 md:px-7 lg:px-9">
        <Link to="/" onClick={() => setMobileOpen(false)}
          className={`shrink-0 flex items-center justify-center rounded-sm px-3 py-2 transition-colors ${floating ? "bg-white/90 backdrop-blur-sm shadow-[0_4px_18px_rgba(0,0,0,.1)]" : "bg-transparent"}`}
          aria-label="ZKX — voltar ao início">
          <img src="/assets/logo/logo_zkx_horizontal.png" alt="ZKX Transporte de Valores e Segurança"
            className="h-auto w-[190px] sm:w-[220px] lg:w-[260px] max-h-[42px] object-contain" />
        </Link>

        <div className="hidden lg:flex items-center justify-center gap-0 xl:gap-2 ml-auto">
          {nav.map(item => (
            <button key={item.label} type="button" onClick={() => navigateTo(item.href)}
              className={`px-3 py-2 text-[13px] xl:text-sm uppercase tracking-[.065em] font-semibold transition-colors ${navColor}`}>
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2 xl:gap-3 ml-2">
          <a href="https://zkx.satmob.com.br" target="_blank" rel="noopener noreferrer"
            className={`whitespace-nowrap px-4 py-2.5 border text-[11px] xl:text-xs font-semibold uppercase tracking-wide transition-colors ${floating
              ? "bg-white text-[#1C5F1F] border-white hover:bg-[#e9f1eb]"
              : "bg-[#1C5F1F] text-white border-[#1C5F1F] hover:bg-[#164C19]"}`}>
            Área Cliente
          </a>
          <div className="relative" onMouseEnter={() => setRestrictedOpen(true)} onMouseLeave={() => setRestrictedOpen(false)}>
            <button type="button" onClick={() => setRestrictedOpen(v => !v)}
              aria-expanded={restrictedOpen} aria-controls="restricted-links"
              className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-2.5 border text-[11px] xl:text-xs uppercase tracking-wide font-semibold transition-colors ${floating
                ? "text-white border-white/65 hover:bg-white/10"
                : "text-[#1C5F1F] border-[#1C5F1F]/65 hover:bg-[#eef4ef]"}`}>
              Área Restrita <ChevronDown size={13} aria-hidden="true" />
            </button>
            {restrictedOpen && (
              <div id="restricted-links" className="absolute right-0 top-full pt-2 w-[210px]">
                <div className="bg-white shadow-xl border border-[#e2eae2] py-2">
                  {access.map(item => <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                    className="block px-4 py-2.5 text-sm text-[#1d482c] hover:bg-[#edf5ef]">{item.label}</a>)}
                </div>
              </div>
            )}
          </div>
        </div>

        <button type="button" className={`lg:hidden flex items-center justify-center w-10 h-10 transition-colors ${floating ? "text-white" : "text-[#1C5F1F]"}`}
          onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#1C5F1F] border-t border-[#e0e9e2] shadow-lg max-h-[calc(100vh-82px)] overflow-y-auto">
          <div className="px-6 py-5 flex flex-col gap-1">
            {nav.map(item => <button key={item.label} type="button" onClick={() => navigateTo(item.href)}
              className="text-left py-3 border-b border-[#e6ece7] uppercase tracking-wide text-sm font-semibold">{item.label}</button>)}
            <a href="https://zkx.satmob.com.br" target="_blank" rel="noopener noreferrer"
              className="mt-4 bg-[#1C5F1F] text-white text-center py-3 text-sm font-bold uppercase">Área Cliente</a>
            <div className="pt-4">
              <span className="block text-xs font-bold tracking-wider mb-2 uppercase">Área Restrita</span>
              {access.map(item => <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                className="block py-2 text-sm">{item.label}</a>)}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
