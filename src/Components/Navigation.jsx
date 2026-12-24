import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { CONTACT } from '../constants'

const navLinks = [
  { href: '#intro', label: 'Intro' },
  { href: '#featured-work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#about', label: 'About' },
]

const NavLink = ({ link, index, hoveredIndex, setHoveredIndex }) => {
  const isHovered = hoveredIndex === index
  const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index

  return (
    <motion.a
      href={link.href}
      className="text-[0.8rem] tracking-[0.1em] uppercase transition-colors duration-300"
      style={{
        color: isHovered ? '#000000' : isOtherHovered ? '#cacaca' : '#949494',
      }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      {link.label}
    </motion.a>
  )
}

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll progress bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-black origin-left"
        style={{ scaleX }}
      />
      <div className="container-page py-6">
        <div className="flex items-center justify-between">
          <motion.a
            href="#hero"
            className="text-[1.5rem] font-semibold tracking-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            AS
          </motion.a>

          <div
            className="hidden md:flex items-center gap-10"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navLinks.map((link, i) => (
              <NavLink
                key={link.href}
                link={link}
                index={i}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-8">
            <motion.a
              href={`mailto:${CONTACT.email}`}
              className="group text-[0.8rem] tracking-[0.1em] uppercase text-[#949494] hover:text-black transition-colors duration-300 relative pb-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="relative z-10">Let&apos;s talk</span>
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#cacaca] group-hover:bg-black transition-colors duration-300" />
            </motion.a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <motion.div
              className="w-6 h-5 relative flex flex-col justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.span
                className="absolute left-0 w-full h-[1.5px] bg-black origin-center"
                animate={{
                  top: isOpen ? '50%' : '0%',
                  rotate: isOpen ? 45 : 0,
                  y: isOpen ? '-50%' : '0%',
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.span
                className="absolute left-0 w-full h-[1.5px] bg-black top-1/2 -translate-y-1/2"
                animate={{ opacity: isOpen ? 0 : 1, scaleX: isOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 w-full h-[1.5px] bg-black origin-center"
                animate={{
                  bottom: isOpen ? '50%' : '0%',
                  rotate: isOpen ? -45 : 0,
                  y: isOpen ? '50%' : '0%',
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 bg-black z-40 flex flex-col justify-center"
            initial={{ clipPath: 'circle(0% at calc(100% - 2rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2rem) 2.5rem)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-page py-8">
              <nav className="space-y-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="block text-[clamp(2.5rem,7vw,4rem)] font-medium tracking-tight text-white hover:text-white/50 transition-colors duration-300"
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mt-12 pt-8 border-t border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-[0.8rem] tracking-[0.1em] uppercase text-white/50 hover:text-white transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Let&apos;s talk
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navigation