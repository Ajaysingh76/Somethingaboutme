import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../constants'
import { EASE, SECTION_REVEAL, STAGGER, MASK_REVEAL } from '../constants/motion'

const FeaturedWork = () => {
  const ref = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const featured = PROJECTS.slice(0, 3)
  const activeProject = PROJECTS[activeIndex]

  return (
      <section id="featured-work" ref={ref} className="py-20 lg:py-32 border-t border-[#cacaca]/30 section-alt">
      <div className="container-page">
        {/* Section label */}
        <motion.div
          className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          02 — selected work
        </motion.div>

        <motion.h2
          className="text-[clamp(2rem,3.5vw,3.2rem)] font-medium leading-[1.1] tracking-[-0.02em] mb-16 max-w-3xl uppercase"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SECTION_REVEAL, delay: 0.1 }}
        >
          Each project begins with a different question and ends in the same
          place — something that couldn&apos;t look any other way.
        </motion.h2>

        {/* Thumbnail row — 3 images like OBSCURA */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...SECTION_REVEAL, delay: 0.2 }}
        >
          {featured.map((project, index) => (
            <motion.button
              key={project.title}
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden aspect-[4/3] cursor-pointer ${
                activeIndex === index ? 'ring-2 ring-black ring-offset-2 ring-offset-[#f9f9f9]' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SECTION_REVEAL, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Overlay on non-active */}
              {activeIndex !== index && (
                <div className="absolute inset-0 bg-black/10 transition-opacity duration-300" />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Detail panel — large image + info like OBSCURA */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Left — large image */}
            <div className="relative overflow-hidden aspect-[4/3]">
              <motion.img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
                initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ ...MASK_REVEAL, delay: 0.1 }}
              />
            </div>

            {/* Right — project info */}
            <div className="flex flex-col justify-center">
              {/* Project number + category */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[0.65rem] tracking-[0.12em] uppercase text-[#cacaca]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[0.65rem] tracking-[0.12em] uppercase text-[#949494]">
                  Case Study
                </span>
              </div>

              {/* Title */}
              <h3 className="text-[clamp(2rem,4vw,3.5rem)] font-medium tracking-[-0.02em] uppercase mb-4">
                {activeProject.title}
              </h3>

              {/* Description */}
              <p className="text-[clamp(1rem,1.15vw,1.1rem)] leading-[1.8] text-[#949494] mb-8 max-w-md">
                {activeProject.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[0.65rem] tracking-[0.08em] uppercase text-[#949494] border border-[#cacaca]/40 px-3 py-1.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <motion.a
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[0.8rem] font-medium tracking-[0.1em] uppercase text-black hover:text-[#949494] transition-colors duration-300 w-fit"
                whileHover={{ x: 6 }}
              >
                <span className="relative pb-1.5">
                  See more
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
        </AnimatePresence>

        {/* Remaining projects — grid below */}
        <div className="mt-20">
          <motion.h3
            className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            More projects
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-4">
            {PROJECTS.slice(3).map((project, index) => (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SECTION_REVEAL, delay: STAGGER(index, 0.1, 0.08) }}
              >
                <div className="overflow-hidden aspect-[4/3] mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h4 className="text-[0.9rem] font-medium tracking-tight group-hover:text-[#949494] transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-[0.75rem] text-[#949494] mt-1">
                  {project.technologies.join(' / ')}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedWork
