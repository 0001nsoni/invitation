import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GuestForm from '../components/GuestForm';
import DigitalTicket from '../components/DigitalTicket';
import FloatingElements from '../components/FloatingElements';

export default function Confirmation() {
    const [guestData, setGuestData] = useState(null);
    const navigate = useNavigate();

    const handleFormSubmit = (data) => {
        setGuestData(data);
    };

    return (
        <div className="relative min-h-screen py-12 px-6">
            <FloatingElements />

            {/* Background gradient */}
            <div className="fixed inset-0 bg-gradient-to-br from-luxury-purple via-luxury-black to-luxury-blue -z-10" />

            {/* Back button */}
            {!guestData && (
                <motion.button
                    onClick={() => navigate('/')}
                    className="absolute top-6 left-6 glass px-6 py-3 rounded-full font-body text-sm hover:glass-strong transition-all duration-300 flex items-center gap-2 z-20"
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <span>←</span>
                    <span>Back to Invitation</span>
                </motion.button>
            )}

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto pt-20">
                {!guestData ? (
                    // Show form
                    <GuestForm onSubmit={handleFormSubmit} />
                ) : (
                    // Show ticket
                    <div>
                        <DigitalTicket guestData={guestData} />

                        {/* Back to start button */}
                        <motion.div
                            className="text-center mt-12"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                        >
                            <button
                                onClick={() => navigate('/')}
                                className="text-gray-400 font-body text-sm hover:text-luxury-cyan transition-colors duration-300 underline underline-offset-4"
                            >
                                ← Return to Invitation
                            </button>
                        </motion.div>
                    </div>
                )}
            </div>

            {/* Decorative corner elements */}
            <div className="fixed top-0 left-0 w-64 h-64 bg-luxury-gold opacity-5 rounded-full blur-3xl -z-10" />
            <div className="fixed bottom-0 right-0 w-80 h-80 bg-luxury-pink opacity-5 rounded-full blur-3xl -z-10" />
        </div>
    );
}
