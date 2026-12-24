import { useReducedMotion as framerUseReducedMotion } from 'framer-motion'

const useReducedMotion = () => {
  const shouldReduceMotion = framerUseReducedMotion()
  return shouldReduceMotion
}

export default useReducedMotion
