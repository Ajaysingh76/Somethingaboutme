import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE, LINE_REVEAL, STAGGER } from '../constants/motion'

const capabilities = [
  {
    number: '(01)',
    name: 'Strategy',
    description:
      'Defines direction, framing, and the constraints that guide every technical decision.',
    subcategories: [
      'Architecture planning',
      'Technical roadmapping',
      'API contract design',
      'System requirements',
    ],
  },
  {
    number: '(02)',
    name: 'Development',
    description:
      'Turns systems into usable interfaces across web, mobile, and product — with clean code.',
    subcategories: [
      'Product UI and UX',
      'Responsive layouts',
      'Component-based systems',
      'Cross-platform apps',
    ],
  },
  {
    number: '(03)',
    name: 'Cloud & DevOps',
    description:
      'Builds infrastructure that scales and deployments that just work — from local to production.',
    subcategories: [
      'AWS and Firebase',
      'CI/CD pipelines',
      'Container orchestration',
      'Monitoring and alerts',
    ],
  },
  {
    number: '(04)',
    name: 'Systems',
    description:
      'Adds clarity through state management, data flow, and intentional interaction design.',
    subcategories: [
      'State management',
      'Performance optimization',
      'Error handling',
      'Accessibility standards',
    ],
  },
]

const CapabilityRow = ({ capability, index, isInView }) => {
  const rowRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })

  const numberY = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <motion.div
      ref={rowRef}
      className="group border-b border-[#cacaca]/30 py-10 lg:py-14"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.9, delay: STAGGER(index, 0.15, 0.08), ease: EASE }}
    >
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-12">
        {/* Number + Name */}
        <div className="lg:col-span-4 flex items-start gap-6">
          <motion.span
            className="text-[0.7rem] tracking-[0.12em] text-[#cacaca] shrink-0 mt-2"
            style={{ y: reducedMotion ? 0 : numberY }}
          >
            {capability.number}
          </motion.span>
          <h3 className="text-[clamp(1.5rem,2.5vw,2.2rem)] font-medium tracking-[-0.01em] uppercase">
            {capability.name}
          </h3>
        </div>

        {/* Description */}
        <div className="lg:col-span-4">
          <p className="text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.7] text-[#949494]">
            {capability.description}
          </p>
        </div>

        {/* Subcategories */}
        <div className="lg:col-span-4">
          <ul className="space-y-2">
            {capability.subcategories.map((sub) => (
              <li
                key={sub}
                className="text-[0.8rem] text-[#cacaca] group-hover:text-[#949494] transition-colors duration-500"
              >
                {sub}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

const Capabilities = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const labelY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section id="capabilities" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30">
      <div className="container-page">
        {/* Section label */}
        <motion.div
          className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ y: reducedMotion ? 0 : labelY }}
        >
          03 — capabilities
        </motion.div>

        {/* Heading */}
        <div className="mb-20 max-w-4xl">
          <div className="overflow-hidden">
            <motion.h2
              className="text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em] uppercase"
              initial={{ y: '115%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ ...LINE_REVEAL, delay: 0.1 }}
            >
              From concept to deployment,
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              className="text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#949494] uppercase"
              initial={{ y: '115%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ ...LINE_REVEAL, delay: 0.15 }}
            >
              we build the full stack.
            </motion.h2>
          </div>
        </div>

        {/* Capability rows */}
        <div>
          {capabilities.map((capability, index) => (
            <CapabilityRow
              key={capability.name}
              capability={capability}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
