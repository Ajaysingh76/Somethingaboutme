import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE, STAGGER } from '../constants/motion'

const recognitions = [
  {
    label: 'Certification',
    title: 'AWS Certified Cloud Practitioner',
    org: 'Amazon Web Services',
    year: '2024',
  },
  {
    label: 'Achievement',
    title: 'Hackathon Finalist — Smart India Hackathon',
    org: 'Government of India',
    year: '2023',
  },
  {
    label: 'Open Source',
    title: '10+ public repositories on GitHub',
    org: 'github.com/Ajaysingh76',
    year: '2023 — present',
  },
]

const RecognitionItem = ({ item, index }) => {
  const isEven = index % 2 === 0

  return (
    <motion.div
      className="group border-b border-[#cacaca]/30 py-8 lg:py-10 cursor-default"
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: STAGGER(index, 0.2, 0.08), ease: EASE }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
        {/* Label */}
        <span className="text-[0.65rem] tracking-[0.12em] uppercase text-[#cacaca] lg:w-32 shrink-0">
          {item.label}
        </span>

        {/* Title */}
        <h3 className="text-[clamp(1.1rem,1.5vw,1.35rem)] font-medium tracking-[-0.01em] lg:flex-1 group-hover:text-[#949494] transition-colors duration-300">
          {item.title}
        </h3>

        {/* Org + Year */}
        <div className="flex items-center gap-4 lg:w-64 shrink-0">
          <span className="text-[0.85rem] text-[#949494]">
            {item.org}
          </span>
          <span className="text-[0.65rem] tracking-[0.1em] text-[#cacaca]">
            {item.year}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

const Testimonials = () => {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const labelY = useTransform(scrollYProgress, [0, 1], [20, -20])
  const headingY = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section id="recognition" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30">
      <div className="container-page">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left — heading */}
          <div className="lg:col-span-5">
            <motion.div
              className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
              style={{ y: reducedMotion ? 0 : labelY }}
            >
              06 — recognition
            </motion.div>

            <div style={{ y: reducedMotion ? 0 : headingY }}>
              <motion.h2
                className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em] uppercase mb-2"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: EASE }}
              >
                Proof of work,
              </motion.h2>
              <motion.h2
                className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#949494] uppercase"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.15, ease: EASE }}
              >
                not promises.
              </motion.h2>
            </div>
          </div>

          {/* Right — recognition list */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#cacaca]/30">
              {recognitions.map((item, index) => (
                <RecognitionItem
                  key={item.title}
                  item={item}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
