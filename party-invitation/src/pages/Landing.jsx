import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hero from '../components/Hero';
import EventDetails from '../components/EventDetails';
import FloatingElements from '../components/FloatingElements';
import CTAButton from '../components/CTAButton';

export default function Landing() {
    const navigate = useNavigate();
    const { scrollY } = useScroll();

    // Parallax effect for hero content
    const heroY = useTransform(scrollY, [0, 500], [0, 150]);
    const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <div className="relative min-h-screen">
            <FloatingElements />

            {/* Hero Section with parallax */}
            <motion.div style={{ y: heroY, opacity: heroOpacity }}>
                <Hero />
            </motion.div>

            {/* Event Details Section */}
            <div className="relative z-10 bg-gradient-to-b from-transparent via-luxury-black to-luxury-purple">
                <EventDetails />

                {/* CTA Section */}
                <motion.div
                    className="py-20 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <CTAButton onClick={() => navigate('/confirm')}>
                        Accept Invitation
                    </CTAButton>

                    <motion.p
                        className="mt-8 text-gray-500 font-body text-sm"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        RSVP by February 7th, 2026
                    </motion.p>
                </motion.div>

                {/* Footer Decorative Element */}
                <motion.div
                    className="py-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="max-w-2xl mx-auto px-6">
                        <motion.div
                            className="w-16 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mx-auto mb-6"
                            initial={{ width: 0 }}
                            whileInView={{ width: 64 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        />
                        <p className="text-gray-500 font-body text-sm italic">
                            "Dress code: Black Tie & Mask Required"
                        </p>
                        <p className="text-gray-600 font-body text-xs mt-4">
                            For inquiries: events@grandlumiere.com | +1 (555) 123-4567
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
