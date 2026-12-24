import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useReducedMotion from '../hooks/useReducedMotion'
import { EASE } from '../constants/motion'

import img1 from '../assets/projects/Calorie.jpeg'
import img2 from '../assets/projects/sell Gaming Gear.png'
import img3 from '../assets/projects/7m.png'
import img4 from '../assets/projects/yoga.jpeg'
import img5 from '../assets/projects/E-Com.jpeg'

const SplitLine = ({ text, delay = 0 }) => {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: '120%', rotateX: -40 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{
          duration: 1.4,
          ease: EASE,
          delay,
        }}
      >
        {text}
      </motion.span>
    </span>
  )
}

const heroImages = [
  { src: img1, alt: 'AI Calorie Tracker', x: '70%', y: '10%', rotate: -5, width: '18vw', zIndex: 1 },
  { src: img2, alt: 'Sell Gaming Gear', x: '75%', y: '35%', rotate: 3, width: '16vw', zIndex: 2 },
  { src: img3, alt: '7 Min Workout', x: '68%', y: '55%', rotate: -2, width: '14vw', zIndex: 3 },
  { src: img4, alt: 'Yoga App', x: '80%', y: '15%', rotate: 6, width: '12vw', zIndex: 4 },
  { src: img5, alt: 'eCommerce', x: '82%', y: '50%', rotate: -4, width: '15vw', zIndex: 5 },
]

const Hero = () => {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Layer 0 — slowest (grid lines)
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [0.04, 0])

  // Layer 1 — medium (text content)
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  // Layer 2 — images (varying speeds)
  const img1Y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const img2Y = useTransform(scrollYProgress, [0, 1], [0, -150])
  const img3Y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const img4Y = useTransform(scrollYProgress, [0, 1], [0, -120])
  const img5Y = useTransform(scrollYProgress, [0, 1], [0, -90])
  const imgParallax = [img1Y, img2Y, img3Y, img4Y, img5Y]

  // Layer 3 — fast (scroll cue)
  const scrollCueY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  // Background
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-white"
        style={{ y: reducedMotion ? 0 : bgY }}
      />

      {/* Layer 0 — Grid lines (slowest parallax) */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ y: reducedMotion ? 0 : gridY, opacity: gridOpacity }}
      >
        <div className="absolute top-0 bottom-0 left-[25%] w-[1px] bg-black" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-black" />
        <div className="absolute top-0 bottom-0 left-[75%] w-[1px] bg-black" />
      </motion.div>

      {/* Layer 2 — Stacked images (parallax at different speeds) */}
      <div className="absolute inset-0 z-[2] pointer-events-none hidden lg:block">
        {heroImages.map((img, i) => (
          <motion.div
            key={i}
            className="absolute overflow-hidden rounded-[0.5em]"
            style={{
              left: img.x,
              top: img.y,
              width: img.width,
              zIndex: img.zIndex,
              y: reducedMotion ? 0 : imgParallax[i],
              rotate: img.rotate,
            }}
            initial={{ opacity: 0, scale: 0.8, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8 + i * 0.12, ease: EASE }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-auto object-cover aspect-[3/4]"
            />
          </motion.div>
        ))}
      </div>

      {/* Layer 1 — Main content (medium parallax) */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center container-page pt-32 pb-16"
        style={{
          y: reducedMotion ? 0 : textY,
          opacity: textOpacity,
          scale: reducedMotion ? 1 : textScale,
        }}
      >
        <div className="max-w-[900px]">
          {/* Kicker */}
          <div className="overflow-hidden mb-8">
            <motion.p
              className="text-[0.7rem] tracking-[0.2em] uppercase text-[#949494]"
              initial={{ y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            >
              Full Stack Developer — Flutter, React & Node.js
            </motion.p>
          </div>

          {/* Main headline — massive OBSCURA-style */}
          <h1 className="text-[clamp(3rem,7.5vw,8rem)] font-medium leading-[0.92] tracking-[-0.03em] uppercase mb-12">
            <SplitLine text="I craft digital" delay={0.35} />
            <SplitLine
              text={
                <>
                  products that{' '}
                  <span className="text-muted">couldn&apos;t</span>
                </>
              }
              delay={0.45}
            />
            <SplitLine text="look any other way." delay={0.55} />
          </h1>

          {/* Subtext */}
          <div className="overflow-hidden mb-14">
            <motion.p
              className="text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.7] text-[#949494] max-w-lg"
              initial={{ y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            >
              Building scalable, user-centric applications with clean
              architecture and intentional interaction design.
            </motion.p>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 text-[0.85rem] font-medium tracking-[0.08em] uppercase"
            >
              <span className="relative pb-1.5">
                Get in touch
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-black/20" />
                <span className="absolute bottom-0 left-0 h-[1px] bg-black w-0 group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </span>
              <motion.svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.4, ease: EASE }}
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </motion.svg>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Layer 3 — Scroll cue (fastest parallax) */}
      <motion.div
        className="relative z-10 container-page pb-10"
        style={{
          y: reducedMotion ? 0 : scrollCueY,
          opacity: scrollCueOpacity,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.2 }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="w-[1px] h-14 bg-[#cacaca] origin-top"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="text-[0.65rem] tracking-[0.25em] uppercase text-[#cacaca]">
            scroll
          </span>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
