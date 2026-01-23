import { motion } from 'framer-motion';

const GeometricAvatar = () => {
    return (
        <div className="relative w-64 h-80 flex items-center justify-center">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-purple-500/20 blur-3xl" />

            {/* Main composition */}
            <div className="relative z-10 flex flex-col items-center">

                {/* Android-style head */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    {/* Antennas */}
                    <div className="absolute -top-6 left-6 w-1 h-8 bg-emerald-400 rounded-full rotate-[-30deg] origin-bottom" />
                    <div className="absolute -top-6 right-6 w-1 h-8 bg-emerald-400 rounded-full rotate-[30deg] origin-bottom" />

                    {/* Head dome */}
                    <div className="w-28 h-14 bg-emerald-400 rounded-t-full flex items-center justify-center gap-6 pt-2">
                        {/* Eyes */}
                        <div className="w-3 h-3 bg-neutral-900 rounded-full" />
                        <div className="w-3 h-3 bg-neutral-900 rounded-full" />
                    </div>
                </motion.div>

                {/* Blue body/connector */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="w-10 h-20 bg-blue-500 rounded-full -mt-1"
                />

                {/* Orange laptop/screen */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="relative -mt-2"
                >
                    <div className="w-36 h-24 bg-orange-500 rounded-2xl flex items-center justify-center">
                        {/* Screen circle */}
                        <div className="w-12 h-12 border-2 border-white/50 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                    </div>
                </motion.div>

                {/* Bottom ring */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    className="w-12 h-12 border-4 border-lime-300 rounded-full mt-2"
                />
            </div>

            {/* Floating decorative elements */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-4 right-4 w-4 h-4 bg-purple-500 rounded-full"
            />
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-8 left-4 w-3 h-3 bg-cyan-400 rounded-full"
            />
            <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-20 left-2 w-2 h-2 bg-pink-400 rounded-full"
            />
        </div>
    );
};

export default GeometricAvatar;
