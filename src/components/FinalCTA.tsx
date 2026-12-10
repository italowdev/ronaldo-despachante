import { ArrowUpRight } from 'lucide-react'
import { openWhatsApp } from '../lib/whatsapp'
import { SectionWrapper } from './SectionWrapper'

export function FinalCTA() {
  return (
    <SectionWrapper className="bg-white px-4 pb-16 pt-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-8 py-14 text-center text-white shadow-editorial sm:px-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,86,184,0.35),rgba(3,16,38,0.95)_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(216,155,43,0.14),transparent_60%)]"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="pill-badge-dark">Atendimento Imediato</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Pare de perder tempo com{' '}
              <span className="text-ochre-400">burocracia</span>.
            </h2>
            <p className="mt-4 text-base text-white/65 sm:text-lg">
              Fale agora com nossa equipe pelo WhatsApp e resolva sua
              documentação veicular de forma rápida e segura.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="btn-ochre py-2 pl-6 pr-2 text-base"
              >
                <span>Chamar no WhatsApp</span>
                <span className="btn-ochre-icon h-9 w-9">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
