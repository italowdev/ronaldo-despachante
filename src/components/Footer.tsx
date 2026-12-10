import { Clock, Instagram, MessageCircle } from 'lucide-react'
import { COMPANY } from '../lib/constants'
import { openWhatsApp } from '../lib/whatsapp'

const quickLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'FAQ', href: '#faq' },
]

export function Footer() {
  return (
    <footer id="contato" className="border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/favicon.png"
                alt="Ronaldo Despachante"
                className="h-10 w-10 rounded-lg object-contain"
              />
              <span className="font-display text-lg font-bold text-white">
                {COMPANY.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Documentação veicular com agilidade, segurança e atendimento
              personalizado. Resolva tudo sem burocracia.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium uppercase tracking-widest text-ochre-400">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors duration-150 hover:text-ochre-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium uppercase tracking-widest text-ochre-400">
              Contato
            </h4>
            <ul className="mt-4 space-y-3.5">
              <li>
                <button
                  type="button"
                  onClick={() => openWhatsApp()}
                  className="flex items-center gap-3 text-sm text-white/65 transition-colors duration-150 hover:text-ochre-400"
                >
                  <MessageCircle className="h-4 w-4 text-ochre-400" />
                  {COMPANY.whatsapp}
                </button>
              </li>
              <li>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/65 transition-colors duration-150 hover:text-ochre-400"
                >
                  <Instagram className="h-4 w-4 text-ochre-400" />
                  {COMPANY.instagram}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/65">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ochre-400" />
                {COMPANY.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-center font-mono text-xs text-white/40">
          © {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
