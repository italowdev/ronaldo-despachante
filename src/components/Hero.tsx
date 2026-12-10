import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, FileCheck2, ShieldCheck, Star, ThumbsUp } from 'lucide-react'
import { COMPANY, HERO_STATS } from '../lib/constants'
import { openWhatsApp } from '../lib/whatsapp'

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D })),
)

const statIcons = {
  award: Award,
  'thumbs-up': ThumbsUp,
  'file-check': FileCheck2,
  shield: ShieldCheck,
} as const

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-24 text-white">
      {/* Royal navy studio lighting matching brand banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(18,60,130,0.65)_0%,rgba(6,26,58,0.92)_48%,rgba(3,16,38,1)_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_38%,rgba(216,155,43,0.12),transparent_52%)]"
      />
      {/* Subtle diagonal geometric light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rotate-45 rounded-[3rem] border border-navy-600/25 bg-gradient-to-br from-navy-700/20 to-transparent"
      />

      {/* Interactive 3D WebGL architectural seal in background */}
      <div className="pointer-events-none absolute inset-x-0 top-12 h-[540px]">
        <Suspense fallback={null}>
          <HeroScene3D />
        </Suspense>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left - Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="pill-badge-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-ochre-400" />
              {COMPANY.credential}
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Seu Parceiro Em{' '}
              <span className="block text-ochre-400">Documentação Veicular</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              Transferência, licenciamento, CNH e regularização sem filas. Você
              envia os documentos pelo WhatsApp e nossa equipe resolve toda a
              burocracia com segurança.
            </p>
          </motion.div>

          {/* Right - Editorial Trust Card + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-card-dark backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-display text-xs font-bold text-navy-950">
                    G
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ochre-500/20 text-ochre-400">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="flex text-ochre-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-ochre-400" />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-medium text-white">4.9</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Orientação especializada para regularizar seu veículo, CNH ou
                multas com agilidade e transparência.
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  +500 Avaliações Reais
                </span>
                <span className="font-mono text-[11px] text-ochre-400">
                  {COMPANY.hours}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="btn-ochre w-full max-w-sm sm:w-auto"
            >
              <span>Iniciar Atendimento</span>
              <span className="btn-ochre-icon">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Stats Strip */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4 lg:gap-8">
          {HERO_STATS.map((stat, index) => {
            const Icon = statIcons[stat.icon]
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.14 + index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ochre-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-white/55 sm:text-sm">{stat.label}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
