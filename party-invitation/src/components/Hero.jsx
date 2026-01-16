import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-luxury-purple via-luxury-blue to-luxury-black animate-gradient bg-200%"
                style={{ backgroundSize: '200% 200%' }} />

            {/* Decorative orbs */}
            <motion.div
                className="absolute top-20 left-10 w-64 h-64 bg-luxury-pink opacity-20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-80 h-80 bg-luxury-cyan opacity-20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
            />

            {/* Content */}
            <motion.div
                className="relative z-10 text-center max-w-5xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                {/* Host name */}
                <motion.p
                    className="text-luxury-gold font-body font-light text-sm md:text-base tracking-widest uppercase mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    You're Invited by
                </motion.p>

                <motion.h2
                    className="font-display text-2xl md:text-3xl text-white mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Alexandra & Michael Sterling
                </motion.h2>

                {/* Event Title */}
                <motion.h1
                    className="font-display font-bold text-5xl md:text-7xl lg:text-8xl xl:text-9xl mb-6 gradient-text"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 0.7,
                        duration: 1,
                        type: "spring",
                        stiffness: 100
                    }}
                >
                    Midnight
                    <br />
                    Masquerade
                </motion.h1>

                {/* Event Type */}
                <motion.p
                    className="font-body text-lg md:text-xl lg:text-2xl text-gray-300 mb-4 tracking-wide"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    An Evening of Elegance & Mystery
                </motion.p>

                {/* Decorative line */}
                <motion.div
                    className="mx-auto w-24 h-1 bg-gradient-to-r from-luxury-gold via-luxury-pink to-luxury-cyan rounded-full mb-8"
                    initial={{ width: 0 }}
                    animate={{ width: 96 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                />

                {/* Tagline */}
                <motion.p
                    className="font-body text-sm md:text-base text-gray-400 italic max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                >
                    "Where enchantment meets extravagance under the stars"
                </motion.p>
            </motion.div>
        </div>
    );
}
