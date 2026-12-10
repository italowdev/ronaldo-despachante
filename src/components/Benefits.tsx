import { Clock, Lock, Rocket, Route, UserCheck, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BENEFITS } from '../lib/constants'
import { SectionWrapper } from './SectionWrapper'

const iconMap: Record<string, LucideIcon> = {
  clock: Clock,
  'user-check': UserCheck,
  zap: Zap,
  route: Route,
  lock: Lock,
  rocket: Rocket,
}

export function Benefits() {
  return (
    <SectionWrapper className="bg-alabaster text-slate-900 section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="pill-badge-light">Vantagens</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Por que escolher o Ronaldo Despachante?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Atendimento direto com especialistas para evitar erros, multas por
            atraso e perda de tempo.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = iconMap[benefit.icon] ?? Clock

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card-light transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-ochre-500/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-ochre-500/10 text-ochre-600 transition-colors duration-200 group-hover:bg-ochre-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
