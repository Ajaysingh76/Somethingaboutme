import { motion } from "framer-motion"
import { ABOUT_TEXT, ABOUT_TEXT2, ABOUT_TEXT3 } from "../constants"
import GeometricAvatar from "./GeometricAvatar"

const About = () => {
    return (
        <div className="border-b border-neutral-900 pb-20">
            <h2 className="my-20 text-center text-4xl font-heading font-bold">
                About <span className="text-neutral-500">Me</span>
            </h2>
            <div className="flex flex-wrap items-center">
                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-1/2 lg:p-12">
                    <div className="flex items-center justify-center">
                        <GeometricAvatar />
                    </div>
                </motion.div>
                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: 100 }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-1/2">
                    <div className="flex justify-center lg:justify-start px-8">
                        <p className="my-2 max-w-xl py-6 font-light leading-loose text-neutral-200">
                            {ABOUT_TEXT}
                            <br /><br />
                            {ABOUT_TEXT2}
                            <br /><br />
                            {ABOUT_TEXT3}
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default About
