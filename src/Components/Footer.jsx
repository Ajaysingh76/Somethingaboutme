import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FADE_UP, STAGGER } from '../constants/motion'

const Footer = () => {
  const ref = useRef(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Work', href: '#featured-work' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'About', href: '#about' },
  ]

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/Ajaysingh76' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ajay-singh-771947306/' },
    { label: 'Twitter', href: 'https://x.com/AjaySingh763' },
  ]

  return (
    <footer ref={ref} className="py-16 lg:py-20 border-t border-[#cacaca]/30">
      <div className="container-page">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand + description */}
          <div className="lg:col-span-5">
            <motion.div
              className="text-[1.25rem] font-medium tracking-tight mb-4 uppercase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(0, 0.1, 0.05) }}
            >
              Ajay Singh Rathore
            </motion.div>
            <motion.p
              className="text-[0.85rem] text-[#949494] max-w-xs leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(1, 0.1, 0.05) }}
            >
              A portfolio built around editorial structure, strong systems, and
              clean execution.
            </motion.p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <motion.h4
              className="text-[0.6rem] tracking-[0.18em] uppercase text-[#cacaca] mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(2, 0.1, 0.05) }}
            >
              Navigation
            </motion.h4>
            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(3, 0.1, 0.05) }}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {navLinks.map((link, i) => {
                const isHovered = hoveredIndex === i
                const isOtherHovered = hoveredIndex !== null && hoveredIndex !== i

                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[0.85rem] transition-colors duration-500 inline-block"
                      style={{
                        color: isHovered ? '#000000' : isOtherHovered ? '#cacaca' : '#949494',
                      }}
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </motion.ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-2">
            <motion.h4
              className="text-[0.6rem] tracking-[0.18em] uppercase text-[#cacaca] mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(4, 0.1, 0.05) }}
            >
              Socials
            </motion.h4>
            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(5, 0.1, 0.05) }}
            >
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.85rem] text-[#949494] hover:text-black transition-colors duration-300 inline-flex items-center gap-2"
                  >
                    {social.label}
                    <svg
                      className="w-3 h-3 opacity-40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <motion.h4
              className="text-[0.6rem] tracking-[0.18em] uppercase text-[#cacaca] mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(6, 0.1, 0.05) }}
            >
              Contact
            </motion.h4>
            <motion.a
              href="mailto:ajaysinghtogawas@outlook.com"
              className="text-[0.8rem] text-[#949494] hover:text-black transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...FADE_UP, delay: STAGGER(7, 0.1, 0.05) }}
            >
              ajaysinghtogawas@outlook.com
            </motion.a>
          </div>
        </div>

        {/* Bottom line */}
        <motion.div
          className="mt-16 pt-8 border-t border-[#cacaca]/30 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ ...FADE_UP, delay: 0.5 }}
        >
          <p className="text-[0.65rem] tracking-[0.1em] uppercase text-[#cacaca]">
            © {new Date().getFullYear()} Ajay Singh Rathore. All rights
            reserved.
          </p>
          <p className="text-[0.65rem] tracking-[0.1em] uppercase text-[#cacaca]">
            Built with React, Tailwind & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
