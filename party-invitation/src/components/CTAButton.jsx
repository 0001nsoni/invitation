import { motion } from 'framer-motion';

export default function CTAButton({ children, onClick, className = '' }) {
    return (
        <motion.button
            onClick={onClick}
            className={`relative group px-12 py-5 font-body font-semibold text-lg rounded-full overflow-hidden ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
        >
            {/* Animated gradient background */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-luxury-gold via-luxury-pink to-luxury-cyan"
                animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                }}
                style={{ backgroundSize: '200% 200%' }}
            />

            {/* Glow effect */}
            <motion.div
                className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                style={{
                    background: 'radial-gradient(circle, rgba(244,196,48,0.6) 0%, rgba(255,0,110,0.4) 50%, rgba(6,255,165,0.3) 100%)',
                }}
            />

            {/* Ripple effect overlay */}
            <motion.div
                className="absolute inset-0 rounded-full"
                initial={{ scale: 0, opacity: 0.5 }}
                whileHover={{
                    scale: 1.5,
                    opacity: 0,
                    transition: { duration: 0.6 }
                }}
                style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
                }}
            />

            {/* Button text */}
            <span className="relative z-10 text-luxury-black font-bold tracking-wide flex items-center gap-2">
                {children}
                <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    →
                </motion.span>
            </span>

            {/* Border glow */}
            <div className="absolute inset-0 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300" />
        </motion.button>
    );
}
