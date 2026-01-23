import logo from "../assets/Di.png"
import { motion } from "framer-motion"
import { FaLinkedin } from 'react-icons/fa'
import { FaGithub } from 'react-icons/fa'
import { FaSquareXTwitter } from 'react-icons/fa6'

const NavBar = () => {
  return (
    <nav className='mb-20 flex items-center justify-between py-6 px-8 backdrop-blur-md sticky top-0 z-50 bg-neutral-950/50 border-b border-neutral-800/50'>
      <div className="flex flex-shrink-0 items-center">
        {/* Logo with better sizing and hover scale */}
        <motion.img
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="mx-2 w-12 hover:scale-110 transition-transform duration-300 cursor-pointer"
          src={logo} alt="logo"
        />
      </div>
      <div className="flex items-center justify-center gap-6 text-2xl text-neutral-400">
        {/* Social Icons with hover glow effects */}
        <a href="https://github.com/Ajaysingh76" target="_blank" className="hover:text-white transition-colors duration-300 hover:scale-110"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/ajay-singh-771947306/" target="_blank" className="hover:text-blue-400 transition-colors duration-300 hover:scale-110"><FaLinkedin /></a>
        <a href="https://x.com/AjaySingh763" target="_blank" className="hover:text-cyan-400 transition-colors duration-300 hover:scale-110"><FaSquareXTwitter /></a>
      </div>
    </nav>
  )
}

export default NavBar
