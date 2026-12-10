import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { TRUST_ITEMS } from '../lib/constants'
import { openWhatsApp } from '../lib/whatsapp'
import { SectionWrapper } from './SectionWrapper'

export function About() {
  return (
    <SectionWrapper id="sobre" className="bg-white text-slate-900 section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <span className="pill-badge-light">Sobre Nós</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] text-slate-950 sm:text-4xl lg:text-[2.65rem]">
              Feito Com Agilidade, Guiado Pela Confiança
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
              Somos um escritório especializado em documentação veicular dedicado a
              proteger seu tempo e entregar soluções claras, rápidas e sem
              burocracia.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Com mais de 10 anos de experiência em processos junto ao DETRAN,
              unimos atendimento humanizado pelo WhatsApp com execução precisa para
              resolver transferências, licenciamentos, CNH e multas com total
              transparência nos prazos e valores.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="btn-ochre"
              >
                <span>Solicitar Orçamento</span>
                <span className="btn-ochre-icon">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean 4-item trust strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4 sm:gap-6">
          {TRUST_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ochre-500/10 text-ochre-600">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
