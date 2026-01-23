import { HERO_CONTENT } from "../constants"
import profilePic from "../assets/My Profile.jpeg"
import { delay, motion, transform } from "framer-motion"

const container = (delay) => ({
    hidden: { x: -100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.5, delay: delay },
    }
})

const Hero = () => {
    return (
        <div className="border-b border-neutral-900 pb-4 lg:mb-35">
            <div className="flex flex-wrap">
                <div className="w-full lg:w-1/2">
                    <div className="flex flex-col items-center lg:items-start z-10">
                        <motion.h1
                            variants={container(0)}
                            initial="hidden"
                            animate="visible"
                            className="pb-16 text-6xl font-heading font-extrabold tracking-tight lg:mt-16 lg:text-8xl text-white">
                            Ajay Singh Rathore
                        </motion.h1>
                        <motion.span
                            variants={container(0.5)}
                            initial="hidden"
                            animate="visible"
                            className="text-4xl tracking-tight text-neutral-200 font-medium">
                            Full Stack Developer
                        </motion.span>
                        <motion.p
                            variants={container(1)}
                            initial="hidden"
                            animate="visible"
                            className="my-2 max-w-xl py-6 font-light tracking-wide leading-relaxed text-neutral-300">
                            {HERO_CONTENT}
                        </motion.p>
                    </div>
                </div>
                <div className="w-full lg:w-1/2 lg:p-8">
                    <div className="flex justify-center">
                        <motion.img
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1, y: [0, -20, 0] }}
                            transition={{
                                x: { duration: 1, delay: 1.2 },
                                opacity: { duration: 1, delay: 1.2 },
                                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                            }}
                            src={profilePic}
                            alt="Profile Picture"
                            className="w-64 h-64 object-cover rounded-3xl opacity-90 transition-opacity duration-500 hover:opacity-100 shadow-2xl" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
