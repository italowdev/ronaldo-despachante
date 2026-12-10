import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../lib/constants'
import { SectionWrapper } from './SectionWrapper'

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const testimonial = TESTIMONIALS[current]

  const prev = () =>
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)

  return (
    <SectionWrapper id="depoimentos" className="bg-slate-950 text-white section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="pill-badge-dark">Depoimentos</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              O que nossos <span className="text-ochre-400">clientes</span> dizem
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Depoimento anterior"
              className="btn-circle-action border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo depoimento"
              className="btn-circle-action border-white bg-white text-slate-950 hover:border-ochre-400 hover:bg-ochre-400 hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-10 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-slate-900/90 p-7 shadow-card-dark sm:p-10"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-8 w-8 text-ochre-400/50" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-ochre-400 text-ochre-400" />
                  ))}
                </div>
              </div>

              <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ochre-500/15 font-display text-sm font-bold text-ochre-400">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-white/50">{testimonial.role}</p>
                </div>
                <div className="ml-auto hidden items-center gap-2 sm:flex">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-display text-xs font-bold text-slate-950">
                    G
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                    Google Reviews
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Depoimento ${index + 1}`}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                index === current
                  ? 'w-7 bg-ochre-400'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
