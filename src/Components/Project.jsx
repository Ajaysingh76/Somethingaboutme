import { PROJECTS } from "../constants"
import { motion } from "framer-motion"
import { FaGithub, FaArrowUpRightFromSquare, FaFolderOpen } from "react-icons/fa6";

const Project = () => {
  return (
    <div className="border-b border-neutral-900 pb-24">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.8 }}
        className="my-20 text-center text-5xl font-heading font-bold text-white tracking-tight">
        Featured Repositories
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 px-4 lg:px-20">
        {PROJECTS.map((project, index) => (
          <motion.a
            href={project.link || "#"}
            target={project.link ? "_blank" : "_self"}
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col justify-between p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900 transition-all duration-300 hover:-translate-y-2 shadow-lg"
          >
            {/* Top Section: Icon & Link Arrow */}
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-neutral-800 rounded-xl text-purple-400 group-hover:text-purple-300 group-hover:bg-neutral-700 transition">
                <FaFolderOpen className="text-2xl" />
              </div>
              <div className="text-neutral-500 group-hover:text-white transition">
                <FaArrowUpRightFromSquare />
              </div>
            </div>

            {/* Middle Section: Title & Content */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            {/* Bottom Section: Technologies & Git Link (Implicit via card click, but visually reinforced) */}
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.slice(0, 4).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="rounded-full bg-neutral-800 px-3 py-1 text-xs font-medium text-neutral-300 border border-neutral-700/50">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm font-bold text-neutral-300 group-hover:text-white transition">
                <FaGithub className="text-xl" />
                <span>View Source Code</span>
              </div>
            </div>

          </motion.a>
        ))}
      </div>
    </div>
  )
}

export default Project
