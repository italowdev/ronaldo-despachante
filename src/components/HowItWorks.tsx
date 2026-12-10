import { ArrowUpRight } from 'lucide-react'
import { PROCESS_CASES } from '../lib/constants'
import { openWhatsApp } from '../lib/whatsapp'
import { SectionWrapper } from './SectionWrapper'

export function HowItWorks() {
  return (
    <SectionWrapper id="processo" className="bg-white text-slate-900 section-padding">
      <div className="mx-auto max-w-7xl">
        {/* Header row matching "Some Of My Legal Works" */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="pill-badge-light">Nosso Processo</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
              Resolva Tudo Em 3 Passos
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-start">
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Um fluxo simples e transparente para você resolver sua documentação
              sem sair de casa.
            </p>
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="btn-ochre"
            >
              <span>Falar no WhatsApp</span>
              <span className="btn-ochre-icon">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Editorial table rows */}
        <div className="mt-14">
          <div className="hidden grid-cols-12 border-b border-slate-200 pb-3 font-mono text-xs font-medium uppercase tracking-wider text-slate-400 md:grid">
            <div className="col-span-5">Etapa</div>
            <div className="col-span-3">Categoria</div>
            <div className="col-span-3">Andamento</div>
            <div className="col-span-1 text-right">Ação</div>
          </div>

          <div className="divide-y divide-slate-200">
            {PROCESS_CASES.map((step) => (
              <div
                key={step.number}
                className="group grid grid-cols-1 items-center gap-4 py-6 transition-colors duration-150 md:grid-cols-12 md:gap-6 md:py-7"
              >
                <div className="md:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-ochre-600">
                      {step.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm text-slate-600">
                    {step.description}
                  </p>
                </div>

                <div className="pl-7 md:col-span-3 md:pl-0">
                  <span className="inline-block rounded-full border border-slate-200 bg-alabaster px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600">
                    {step.category}
                  </span>
                </div>

                <div className="pl-7 font-mono text-xs font-semibold uppercase tracking-wider text-slate-800 md:col-span-3 md:pl-0">
                  {step.timeline}
                </div>

                <div className="flex justify-end md:col-span-1">
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(`Olá, gostaria de iniciar o atendimento (${step.title}).`)
                    }
                    aria-label={`Iniciar ${step.title}`}
                    className="btn-circle-action border-slate-200 bg-white text-ochre-600 hover:border-ochre-500 hover:bg-ochre-500 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
