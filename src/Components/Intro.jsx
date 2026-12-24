import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE } from '../constants/motion'

const Intro = () => {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const labelY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section id="intro" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30">
      <div className="container-page">
        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <motion.div
            className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ y: reducedMotion ? 0 : labelY }}
          >
            01 — meet ajay
          </motion.div>

          {/* Heading */}
          <div className="mb-16">
            <motion.h2
              className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em] uppercase mb-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
              style={{ y: reducedMotion ? 0 : labelY }}
            >
              A focused portfolio with
            </motion.h2>
            <motion.h2
              className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#949494] uppercase"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              style={{ y: reducedMotion ? 0 : labelY }}
            >
              a clear point of view.
            </motion.h2>
          </div>

          {/* Two-column body */}
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          >
            <div className="space-y-6" style={{ y: reducedMotion ? 0 : y }}>
              <p className="text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.8] text-[#434343]">
                Most developers don&apos;t struggle with what to build — they
                struggle with how to make it last. Without a strong technical
                foundation, even the best product thinking falls apart under
                scale.
              </p>
              <p className="text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.8] text-[#949494]">
                I build the systems and interfaces that give a product its
                shape — so what you&apos;re building is legible at every layer, from
                API contracts to the final pixel, without needing to be
                explained or reworked.
              </p>
            </div>

            <div className="flex flex-col justify-end">
              <motion.a
                href="#featured-work"
                className="group inline-flex items-center gap-3 text-[0.8rem] font-medium tracking-[0.1em] uppercase text-[#949494] hover:text-black transition-colors duration-300 w-fit"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                whileHover={{ x: 6 }}
              >
                <span className="relative pb-1.5">
                  Get to know my work
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#cacaca]" />
                  <span className="absolute bottom-0 left-0 h-[1px] bg-current w-0 group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Intro
