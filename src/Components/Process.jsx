import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE, SECTION_REVEAL, STAGGER } from '../constants/motion'

const steps = [
  {
    number: '01',
    title: 'Understand',
    description:
      'I start by understanding the problem space — who it\'s for, what constraints exist, and what success actually looks like. No code until the question is sharp.',
  },
  {
    number: '02',
    title: 'Structure',
    description:
      'I map out the system architecture, data flows, and interaction patterns. This is where API contracts, state management, and component hierarchy get defined.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Clean, modular code. I work in vertical slices — each feature fully wired end-to-end before moving to the next. No placeholder backends, no TODO comments.',
  },
  {
    number: '04',
    title: 'Refine',
    description:
      'Performance passes, accessibility checks, edge case handling. The last 10% that separates "it works" from "it ships." I don\'t stop at functional.',
  },
]

const ProcessStep = ({ step, index, isInView }) => {
  const stepRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: stepRef,
    offset: ['start end', 'end start'],
  })

  const numberY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const contentY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <motion.div
      ref={stepRef}
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ ...SECTION_REVEAL, delay: STAGGER(index, 0.2, 0.1) }}
    >
      <div className="flex items-start gap-6 lg:gap-8">
        {/* Number — slower parallax */}
        <motion.span
          className="text-[clamp(3rem,4vw,4.5rem)] font-medium tracking-tight text-[#e8e8e8] leading-none shrink-0 transition-colors duration-500 group-hover:text-[#cacaca]"
          style={{ y: reducedMotion ? 0 : numberY }}
        >
          {step.number}
        </motion.span>

        <div className="pt-1" style={{ y: reducedMotion ? 0 : contentY }}>
          {/* Title */}
          <h3 className="text-[clamp(1.4rem,2vw,1.8rem)] font-medium tracking-[-0.01em] mb-4 group-hover:text-[#949494] transition-colors duration-300 uppercase">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.7] text-[#949494] max-w-md">
            {step.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

const Process = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const labelY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section id="process" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30 section-alt">
      <div className="container-page">
        {/* Section label */}
        <motion.div
          className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ y: labelY }}
        >
          05 — process
        </motion.div>

        {/* Heading */}
        <div className="mb-20">
          <motion.h2
            className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em] max-w-4xl uppercase mb-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
          >
            How I approach
          </motion.h2>
          <motion.h2
            className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em] max-w-4xl text-[#949494] uppercase"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          >
            every project.
          </motion.h2>
        </div>

        {/* Steps grid */}
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
