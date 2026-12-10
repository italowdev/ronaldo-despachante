import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CarFront,
  CreditCard,
  FileCheck,
  Files,
  IdCard,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { SERVICES } from '../lib/constants'
import { openWhatsApp } from '../lib/whatsapp'
import { SectionWrapper } from './SectionWrapper'

const iconMap: Record<string, LucideIcon> = {
  'car-front': CarFront,
  'file-check': FileCheck,
  'id-card': IdCard,
  'credit-card': CreditCard,
  files: Files,
  'shield-check': ShieldCheck,
  search: Search,
  'badge-check': BadgeCheck,
  scale: Scale,
}

export function Services() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current
    if (!el) return
    const offset = direction === 'next' ? 340 : -340
    el.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <SectionWrapper id="servicos" className="bg-white px-3 py-6 sm:px-6 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-900 px-5 py-14 text-white shadow-editorial sm:px-10 lg:px-12 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(29,86,184,0.35),transparent_55%)]"
        />
        {/* Header row matching reference */}
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="pill-badge-dark">Nossos Serviços</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Nossa <span className="text-ochre-400">Especialidade</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/65 md:text-right">
              Soluções completas em documentação veicular com processos ágeis e
              acompanhamento do início ao fim.
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Serviços anteriores"
                className="btn-circle-action border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30 hover:bg-white/15 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Próximos serviços"
                className="btn-circle-action border-white bg-white text-navy-950 hover:bg-ochre-400 hover:border-ochre-400 hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal card track (snap-x) */}
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] ?? FileCheck
            const isDark = service.featured

            return (
              <article
                key={service.id}
                className={`group relative flex w-[285px] shrink-0 snap-start flex-col justify-between rounded-2xl p-5 transition-[transform,border-color,box-shadow] duration-200 sm:w-[300px] ${
                  isDark
                    ? 'border border-white/15 bg-navy-800/95 text-white shadow-card-dark hover:border-ochre-400/50'
                    : 'border border-slate-200/80 bg-white text-navy-950 shadow-card-light hover:border-ochre-500/50'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${
                      isDark
                        ? 'border-white/15 bg-white/[0.06] text-white/75'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {service.category}
                  </span>

                  <h3
                    className={`mt-4 font-display text-xl font-bold leading-snug ${
                      isDark ? 'text-white' : 'text-navy-950'
                    }`}
                  >
                    {service.title}
                  </h3>

                  {/* Visual architectural frame */}
                  <div
                    className={`relative mt-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border ${
                      isDark
                        ? 'border-white/10 bg-gradient-to-br from-navy-700/60 to-navy-950'
                        : 'border-slate-200/70 bg-gradient-to-br from-alabaster to-slate-100'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${
                        isDark ? 'bg-ochre-500/10' : 'bg-ochre-500/15'
                      }`}
                    />
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-200 group-hover:scale-105 ${
                        isDark
                          ? 'border-ochre-500/30 bg-ochre-500/15 text-ochre-400'
                          : 'border-slate-200 bg-white text-ochre-600 shadow-sm'
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3">
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? 'text-white/65' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        `Olá, vim pelo site e gostaria de um orçamento para ${service.title}.`,
                      )
                    }
                    aria-label={`Solicitar ${service.title}`}
                    className={`btn-circle-action ${
                      isDark
                        ? 'border-white/20 bg-white/10 text-white hover:border-ochre-500 hover:bg-ochre-500'
                        : 'border-slate-200 bg-alabaster text-ochre-600 hover:border-ochre-500 hover:bg-ochre-500 hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
