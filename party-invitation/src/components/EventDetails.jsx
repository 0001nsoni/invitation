import { motion } from 'framer-motion';

const eventDetails = [
    {
        icon: '📅',
        label: 'Date',
        value: 'Saturday, February 14th',
        subValue: '2026'
    },
    {
        icon: '🕘',
        label: 'Time',
        value: '9:00 PM',
        subValue: 'Midnight Countdown'
    },
    {
        icon: '📍',
        label: 'Venue',
        value: 'The Grand Lumière',
        subValue: 'Crystal Ballroom, 5th Avenue'
    }
];

export default function EventDetails() {
    return (
        <div className="relative py-20 px-6">
            <motion.div
                className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.2
                        }
                    }
                }}
            >
                {eventDetails.map((detail, index) => (
                    <motion.div
                        key={index}
                        className="glass rounded-2xl p-8 relative group cursor-pointer"
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    type: "spring",
                                    stiffness: 100,
                                    damping: 12
                                }
                            }
                        }}
                        whileHover={{
                            scale: 1.05,
                            rotateY: 5,
                            rotateX: 5,
                            transition: { type: "spring", stiffness: 300 }
                        }}
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-luxury-gold/20 via-luxury-pink/20 to-luxury-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                        {/* Content */}
                        <div className="relative z-10">
                            {/* Icon */}
                            <motion.div
                                className="text-5xl mb-4"
                                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                                transition={{ duration: 0.5 }}
                            >
                                {detail.icon}
                            </motion.div>

                            {/* Label */}
                            <p className="text-luxury-gold font-body text-sm font-medium uppercase tracking-widest mb-3">
                                {detail.label}
                            </p>

                            {/* Value */}
                            <h3 className="font-display text-2xl lg:text-3xl text-white font-semibold mb-2">
                                {detail.value}
                            </h3>

                            {/* Sub Value */}
                            <p className="text-gray-400 font-body text-sm">
                                {detail.subValue}
                            </p>
                        </div>

                        {/* Corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-pink/30 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
