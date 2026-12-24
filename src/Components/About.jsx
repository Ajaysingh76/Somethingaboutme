import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE, FADE_UP } from '../constants/motion'

const About = () => {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const labelY = useTransform(scrollYProgress, [0, 1], [20, -20])
  const headingY = useTransform(scrollYProgress, [0, 1], [30, -30])
  const bodyY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30">
      <div className="container-page">
        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <motion.div
            className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ y: reducedMotion ? 0 : labelY }}
          >
            04 — about
          </motion.div>

          {/* Kicker */}
          <motion.p
            className="text-[0.8rem] tracking-[0.12em] text-[#949494] mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...FADE_UP, delay: 0.1 }}
          >
            from vision to reality
          </motion.p>

          {/* Heading — massive full-width */}
          <div className="mb-16" style={{ y: reducedMotion ? 0 : headingY }}>
            <motion.h2
              className="text-[clamp(2.5rem,5.5vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.02em] uppercase mb-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.15, ease: EASE }}
            >
              Code should be boring.
            </motion.h2>
            <motion.h2
              className="text-[clamp(2.5rem,5.5vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#949494] uppercase"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
            >
              Products shouldn&apos;t.
            </motion.h2>
          </div>

          {/* Body — full-width, two paragraphs */}
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            style={{ y: reducedMotion ? 0 : bodyY }}
          >
            <p className="text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.8] text-[#434343]">
              I&apos;m a Full Stack Developer based in Pilani, Rajasthan. Currently
              building mobile applications at nineti GMBH using Flutter and
              React Native, with AWS for scalable backend services.
            </p>
            <p className="text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.8] text-[#949494]">
              Before this, I interned at Console Kit building a full-stack
              gaming marketplace, and at Airtel working on scalable REST APIs
              and Agile workflows. I also shipped three cross-platform apps
              during my Flutter internship at CodSoft.
            </p>
          </motion.div>

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...FADE_UP, delay: 0.5 }}
          >
            {['React', 'Flutter', 'Node.js', 'TypeScript', 'AWS', 'Firebase'].map((tech) => (
              <span
                key={tech}
                className="text-[0.65rem] tracking-[0.1em] uppercase text-[#949494] border border-[#cacaca]/40 px-3 py-1.5"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.a
            href="#contact"
            className="group inline-flex items-center gap-3 text-[0.8rem] font-medium tracking-[0.1em] uppercase text-[#949494] hover:text-black transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...FADE_UP, delay: 0.6 }}
            whileHover={{ x: 6 }}
          >
            <span className="relative pb-1.5">
              Learn more about me
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#cacaca]" />
              <span className="absolute bottom-0 left-0 h-[1px] bg-current w-0 group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            </span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </motion.a>

          {/* Stats — centered */}
          <motion.div
            className="mt-20 flex items-center justify-center gap-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
          >
            <div className="text-center">
              <p className="text-[clamp(2.5rem,4vw,3.5rem)] font-medium tracking-tight leading-none">3+</p>
              <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#949494] mt-2">Years Experience</p>
            </div>
            <div className="w-[1px] h-16 bg-[#cacaca]/50" />
            <div className="text-center">
              <p className="text-[clamp(2.5rem,4vw,3.5rem)] font-medium tracking-tight leading-none">10+</p>
              <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#949494] mt-2">Projects Shipped</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
