import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function GuestForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        willAttend: false,
    });
    const [errors, setErrors] = useState({});
    const [isToggling, setIsToggling] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleToggle = () => {
        setIsToggling(true);
        setTimeout(() => setIsToggling(false), 600);
        setFormData(prev => ({ ...prev, willAttend: !prev.willAttend }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.contact.trim()) {
            newErrors.contact = 'Email or phone is required';
        } else if (!formData.contact.includes('@') && !/^\d{10}$/.test(formData.contact.replace(/\D/g, ''))) {
            newErrors.contact = 'Please enter a valid email or 10-digit phone number';
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();

        if (Object.keys(newErrors).length === 0) {
            onSubmit(formData);
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <motion.div
            className="glass-strong rounded-3xl p-8 md:p-12 max-w-2xl mx-auto shadow-2xl"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
            {/* Header */}
            <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h2 className="font-display text-4xl md:text-5xl gradient-text mb-4">
                    Confirm Your Presence
                </h2>
                <p className="text-gray-400 font-body text-sm md:text-base">
                    Join us for an unforgettable evening
                </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <label htmlFor="name" className="block text-luxury-gold font-body text-sm font-medium mb-2 uppercase tracking-wider">
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white font-body placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-luxury-cyan focus:border-transparent transition-all duration-300"
                        placeholder="Enter your full name"
                    />
                    <AnimatePresence>
                        {errors.name && (
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-luxury-pink text-sm mt-2"
                            >
                                {errors.name}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Contact Input */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <label htmlFor="contact" className="block text-luxury-gold font-body text-sm font-medium mb-2 uppercase tracking-wider">
                        Email / Phone
                    </label>
                    <input
                        type="text"
                        id="contact"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white font-body placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-luxury-cyan focus:border-transparent transition-all duration-300"
                        placeholder="your.email@example.com or +1234567890"
                    />
                    <AnimatePresence>
                        {errors.contact && (
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-luxury-pink text-sm mt-2"
                            >
                                {errors.contact}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Attendance Toggle */}
                <motion.div
                    className="pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-xl border border-white/10">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl">🎉</span>
                            <span className="text-white font-body text-lg">I will attend</span>
                        </div>

                        {/* Custom Toggle Switch */}
                        <motion.button
                            type="button"
                            onClick={handleToggle}
                            className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${formData.willAttend ? 'bg-gradient-to-r from-luxury-gold to-luxury-pink' : 'bg-gray-600'
                                }`}
                            whileTap={{ scale: 0.95 }}
                        >
                            <motion.div
                                className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
                                animate={{
                                    x: formData.willAttend ? 32 : 0,
                                }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                            {isToggling && (
                                <motion.div
                                    className="absolute inset-0 rounded-full"
                                    initial={{ scale: 1, opacity: 0.5 }}
                                    animate={{ scale: 1.5, opacity: 0 }}
                                    transition={{ duration: 0.6 }}
                                    style={{
                                        background: 'radial-gradient(circle, rgba(244,196,48,0.6) 0%, rgba(255,0,110,0) 70%)',
                                    }}
                                />
                            )}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                    type="submit"
                    className="w-full relative group px-8 py-5 rounded-xl overflow-hidden font-body font-semibold text-lg mt-8"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    {/* Gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold via-luxury-pink to-luxury-cyan" />

                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-cyan via-luxury-violet to-luxury-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Text */}
                    <span className="relative z-10 text-luxury-black font-bold tracking-wide">
                        Generate My Invitation
                    </span>
                </motion.button>
            </form>
        </motion.div>
    );
}
