import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function DigitalTicket({ guestData }) {
    const [ticketId, setTicketId] = useState('');

    useEffect(() => {
        // Generate random ticket ID
        const id = `MM-${Math.random().toString(36).substr(2, 4).toUpperCase()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
        setTicketId(id);
    }, []);

    return (
        <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, rotateY: -90, z: -100 }}
            animate={{ opacity: 1, rotateY: 0, z: 0 }}
            transition={{
                type: "spring",
                stiffness: 80,
                damping: 15,
                duration: 1
            }}
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        >
            {/* Success Message */}
            <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <motion.div
                    className="inline-block text-6xl mb-4"
                    animate={{
                        rotate: [0, -10, 10, -10, 0],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    ✨
                </motion.div>
                <h2 className="font-display text-4xl md:text-5xl gradient-text mb-2">
                    You're All Set!
                </h2>
                <p className="text-gray-400 font-body">
                    Your digital invitation has been generated
                </p>
            </motion.div>

            {/* Ticket Card */}
            <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02, rotateY: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                {/* Animated border glow */}
                <motion.div
                    className="absolute inset-0 rounded-3xl"
                    animate={{
                        background: [
                            'linear-gradient(135deg, rgba(244,196,48,0.5), rgba(255,0,110,0.5), rgba(6,255,165,0.5))',
                            'linear-gradient(225deg, rgba(6,255,165,0.5), rgba(244,196,48,0.5), rgba(255,0,110,0.5))',
                            'linear-gradient(315deg, rgba(255,0,110,0.5), rgba(6,255,165,0.5), rgba(244,196,48,0.5))',
                            'linear-gradient(135deg, rgba(244,196,48,0.5), rgba(255,0,110,0.5), rgba(6,255,165,0.5))',
                        ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    style={{ padding: '3px' }}
                >
                    <div className="w-full h-full bg-luxury-purple rounded-3xl" />
                </motion.div>

                {/* Ticket Content */}
                <div className="relative z-10 glass-strong p-8 md:p-12 m-[3px] rounded-3xl">
                    {/* Holographic gradient overlay */}
                    <motion.div
                        className="absolute inset-0 opacity-30 rounded-3xl"
                        animate={{
                            background: [
                                'linear-gradient(45deg, transparent 30%, rgba(244,196,48,0.1) 50%, transparent 70%)',
                                'linear-gradient(90deg, transparent 30%, rgba(255,0,110,0.1) 50%, transparent 70%)',
                                'linear-gradient(135deg, transparent 30%, rgba(6,255,165,0.1) 50%, transparent 70%)',
                                'linear-gradient(180deg, transparent 30%, rgba(139,92,246,0.1) 50%, transparent 70%)',
                                'linear-gradient(45deg, transparent 30%, rgba(244,196,48,0.1) 50%, transparent 70%)',
                            ],
                            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        style={{ backgroundSize: '200% 200%' }}
                    />

                    {/* Header */}
                    <div className="relative z-10 text-center mb-8 pb-8 border-b border-white/10">
                        <p className="text-luxury-gold font-body text-xs md:text-sm uppercase tracking-widest mb-2">
                            VIP Digital Invitation
                        </p>
                        <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-2">
                            Midnight Masquerade
                        </h3>
                        <p className="text-gray-400 font-body text-sm">
                            An Evening of Elegance & Mystery
                        </p>
                    </div>

                    {/* Guest Info */}
                    <div className="relative z-10 mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-pink flex items-center justify-center text-2xl">
                                👤
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase tracking-wider">Guest Name</p>
                                <p className="text-white font-display text-2xl">{guestData.name}</p>
                            </div>
                        </div>

                        {/* Event Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <p className="text-luxury-gold text-xs uppercase tracking-wider mb-1">Date</p>
                                <p className="text-white font-body">Feb 14, 2026</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <p className="text-luxury-gold text-xs uppercase tracking-wider mb-1">Time</p>
                                <p className="text-white font-body">9:00 PM</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <p className="text-luxury-gold text-xs uppercase tracking-wider mb-1">Venue</p>
                                <p className="text-white font-body text-sm">The Grand Lumière</p>
                            </div>
                        </div>
                    </div>

                    {/* Ticket ID & QR */}
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
                        <div className="mb-4 md:mb-0">
                            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Ticket ID</p>
                            <p className="text-white font-mono text-lg font-semibold">{ticketId}</p>
                        </div>

                        {/* QR Code Placeholder with gradient */}
                        <motion.div
                            className="w-24 h-24 rounded-xl overflow-hidden border-2 border-white/20"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                            <div className="w-full h-full bg-gradient-to-br from-luxury-gold via-luxury-pink to-luxury-cyan opacity-80 flex items-center justify-center">
                                <span className="text-white text-4xl">⬜</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Status Badge */}
                    {guestData.willAttend && (
                        <motion.div
                            className="relative z-10 mt-6 flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-luxury-cyan/20 to-luxury-violet/20 rounded-full border border-luxury-cyan/40"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                        >
                            <span className="text-xl">✓</span>
                            <span className="text-luxury-cyan font-body font-semibold">Attendance Confirmed</span>
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                className="flex flex-col sm:flex-row gap-4 mt-8 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
            >
                <motion.button
                    className="px-8 py-4 glass rounded-xl font-body font-semibold hover:glass-strong transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    📥 Download Ticket
                </motion.button>
                <motion.button
                    className="px-8 py-4 glass rounded-xl font-body font-semibold hover:glass-strong transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    📧 Email to Me
                </motion.button>
            </motion.div>
        </motion.div>
    );
}
