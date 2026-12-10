import { ArrowUpRight } from 'lucide-react'
import { openWhatsApp } from '../lib/whatsapp'

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.07] bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <a href="#" className="flex items-center gap-2.5">
          <img
            src="/favicon.png"
            alt="Ronaldo Despachante"
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Ronaldo<span className="text-ochre-400">.</span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-white/75 transition-[color,background-color] duration-150 hover:bg-white/[0.08] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => openWhatsApp('Olá, vim pelo site e gostaria de um orçamento gratuito.')}
          className="btn-ochre"
        >
          <span>Orçamento Grátis</span>
          <span className="btn-ochre-icon">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </header>
  )
}
