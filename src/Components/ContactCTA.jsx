import { useRef } from 'react'
import { motion } from 'framer-motion'
import { CONTACT } from '../constants'
import { EASE, FADE_UP } from '../constants/motion'

const headingLines = [
  { text: "If what you've seen here", direction: 'left' },
  { text: 'makes sense for what', direction: 'right' },
  { text: "you're doing —", direction: 'left' },
  { text: "let's talk.", direction: 'scale', size: true },
]

const ContactCTA = () => {
  const ref = useRef(null)

  const getInitial = (direction) => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -40, y: 0 }
      case 'right':
        return { opacity: 0, x: 40, y: 0 }
      case 'scale':
        return { opacity: 0, scale: 0.8, y: 0 }
      default:
        return { opacity: 0, y: 30 }
    }
  }

  const getAnimate = (direction) => {
    switch (direction) {
      case 'left':
      case 'right':
        return { opacity: 1, x: 0, y: 0 }
      case 'scale':
        return { opacity: 1, scale: 1, y: 0 }
      default:
        return { opacity: 1, y: 0 }
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 lg:py-32 border-t border-[#cacaca]/30 section-alt"
    >
      <div className="container-page text-center">
        {/* Label */}
        <motion.div
          className="text-[0.7rem] tracking-[0.18em] uppercase text-[#949494] mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          07 — contact
        </motion.div>

        {/* Massive statement — alternating reveal directions */}
        <div className="mb-14">
          {headingLines.map((line, index) => (
            <motion.h2
              key={index}
              className={`font-medium leading-[1.05] tracking-[-0.02em] max-w-5xl mx-auto uppercase mb-2 ${
                line.size
                  ? 'text-[clamp(3rem,6.5vw,7rem)]'
                  : 'text-[clamp(2.5rem,5.5vw,5.5rem)]'
              } ${line.size ? '' : index % 2 === 1 ? 'text-[#949494]' : ''}`}
              initial={getInitial(line.direction)}
              whileInView={getAnimate(line.direction)}
              viewport={{ once: true }}
              transition={{
                duration: 1.1,
                ease: EASE,
                delay: 0.1 + index * 0.08,
              }}
            >
              {line.text}
            </motion.h2>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...FADE_UP, delay: 0.4 }}
        >
          <motion.a
            href={`mailto:${CONTACT.email}`}
            className="group inline-flex items-center gap-3 text-[0.85rem] font-medium tracking-[0.08em] uppercase border border-black px-10 py-5 hover:bg-black hover:text-white transition-all duration-500"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative pb-0.5">
              Reach out to me
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-current opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </span>
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </motion.a>

          <motion.a
            href={`mailto:${CONTACT.email}`}
            className="text-[0.9rem] text-[#949494] hover:text-black transition-colors duration-300"
          >
            {CONTACT.email}
          </motion.a>
        </motion.div>

        <motion.p
          className="text-[0.8rem] text-[#cacaca] mt-20 uppercase tracking-[0.1em]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
        >
          Based in {CONTACT.address}. Available for remote work worldwide.
        </motion.p>
      </div>
    </section>
  )
}

export default ContactCTA
