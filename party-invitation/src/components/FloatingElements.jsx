import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function FloatingElements() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        // Generate random particles
        const newParticles = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 8 + 4,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 5,
            color: ['luxury-gold', 'luxury-pink', 'luxury-cyan', 'luxury-violet'][Math.floor(Math.random() * 4)]
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Floating particles */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className={`absolute rounded-full bg-${particle.color} opacity-40 blur-sm`}
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                    }}
                    animate={{
                        y: [0, -50, 0],
                        x: [0, Math.random() * 30 - 15, 0],
                        opacity: [0.2, 0.6, 0.2],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: particle.delay,
                    }}
                />
            ))}

            {/* Larger floating orbs */}
            <motion.div
                className="absolute w-32 h-32 rounded-full blur-3xl"
                style={{
                    background: 'radial-gradient(circle, rgba(244,196,48,0.3) 0%, rgba(244,196,48,0) 70%)',
                    top: '10%',
                    left: '15%',
                }}
                animate={{
                    y: [0, -40, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute w-40 h-40 rounded-full blur-3xl"
                style={{
                    background: 'radial-gradient(circle, rgba(255,0,110,0.3) 0%, rgba(255,0,110,0) 70%)',
                    top: '60%',
                    right: '10%',
                }}
                animate={{
                    y: [0, 40, 0],
                    x: [0, -30, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            <motion.div
                className="absolute w-36 h-36 rounded-full blur-3xl"
                style={{
                    background: 'radial-gradient(circle, rgba(6,255,165,0.3) 0%, rgba(6,255,165,0) 70%)',
                    bottom: '20%',
                    left: '20%',
                }}
                animate={{
                    y: [0, -30, 0],
                    x: [0, 25, 0],
                    scale: [1, 1.4, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4,
                }}
            />

            {/* Confetti-like elements */}
            {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                    key={`confetti-${i}`}
                    className="absolute"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        rotate: [0, 360],
                        y: [0, Math.random() * 100 - 50],
                        x: [0, Math.random() * 50 - 25],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: Math.random() * 8 + 5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 3,
                    }}
                >
                    <div
                        className={`w-3 h-3 ${i % 3 === 0 ? 'bg-luxury-gold' : i % 3 === 1 ? 'bg-luxury-pink' : 'bg-luxury-cyan'
                            } opacity-60`}
                        style={{
                            clipPath: i % 2 === 0 ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' : 'polygon(50% 0%, 100% 100%, 0% 100%)'
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
}
