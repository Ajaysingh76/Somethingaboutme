export const EASE = [0.16, 1, 0.3, 1]

export const LINE_REVEAL = { duration: 1.1, ease: EASE }

export const SECTION_REVEAL = { duration: 0.9, ease: EASE }

export const FADE_UP = { duration: 0.7, ease: EASE }

export const STAGGER = (i, base = 0.2, step = 0.08) => base + i * step

export const MASK_REVEAL = { duration: 1.2, ease: EASE }

export const SLOW_REVEAL = { duration: 1.0, ease: EASE }
