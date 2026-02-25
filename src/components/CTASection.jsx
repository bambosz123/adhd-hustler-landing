import { useMemo, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';

const avatars = [
    '/avatars/avatar1.png',
    '/avatars/avatar2.png',
    '/avatars/avatar3.png',
    '/avatars/avatar4.png',
    '/avatars/avatar5.png',
];

function FloatingParticles({ count = 20 }) {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            size: 2 + Math.random() * 4,
            delay: Math.random() * 8,
            duration: 6 + Math.random() * 8,
            opacity: 0.15 + Math.random() * 0.35,
        }));
    }, [count]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle-float absolute rounded-full"
                    style={{
                        left: p.left,
                        bottom: '-10px',
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: 'var(--color-cyan)',
                        opacity: p.opacity,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                        boxShadow: `0 0 ${p.size * 3}px var(--color-cyan-dim)`,
                    }}
                />
            ))}
        </div>
    );
}

function MouseParallax({ children }) {
    const containerRef = useRef(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        setOffset({ x, y });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setOffset({ x: 0, y: 0 });
    }, []);

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative"
        >
            <div
                style={{
                    transform: `translate(${offset.x}px, ${offset.y}px)`,
                    transition: 'transform 0.3s ease-out',
                }}
            >
                {children}
            </div>
        </div>
    );
}

export default function CTASection({ onCheckout }) {
    return (
        <section id="cta" className="px-6 py-24 md:py-32 relative">
            <FloatingParticles />
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative max-w-3xl mx-auto text-center"
            >
                {/* Background glow */}
                <div className="absolute -inset-20 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.06)_0%,_transparent_70%)] pointer-events-none" />

                <div className="relative z-10">
                    <MouseParallax>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                            Stop fighting your brain.
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-cyan)] to-[#00B8D4]">
                                Start working with it.
                            </span>
                        </h2>
                    </MouseParallax>

                    <p className="text-[var(--color-text)]/70 text-lg mb-10 max-w-xl mx-auto">
                        Join hundreds of ADHD hustlers who finally found a system that sticks.
                        One template. One price. Lifetime access.
                    </p>

                    <div className="flex flex-col items-center gap-4">
                        <motion.button
                            onClick={onCheckout}
                            className="cta-btn text-lg px-10 py-4"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Get the System — $8.99
                        </motion.button>
                        <p className="text-xs text-[var(--color-text)]/40">
                            Secure checkout · Instant delivery · No account needed
                        </p>
                    </div>

                    {/* Social proof */}
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-text)]/50">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-3">
                                {avatars.map((src, i) => (
                                    <motion.img
                                        key={i}
                                        src={src}
                                        alt={`User ${i + 1}`}
                                        className="w-8 h-8 rounded-full border-2 border-[var(--color-bg)] object-cover"
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                                    />
                                ))}
                            </div>
                            <span className="font-medium">851 users</span>
                        </div>
                        <span className="w-px h-4 bg-white/10" />
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <motion.svg
                                    key={i}
                                    className="w-4 h-4 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    initial={{ opacity: 0, rotate: -30 }}
                                    whileInView={{ opacity: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + i * 0.08 }}
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </motion.svg>
                            ))}
                            <span className="ml-1">4.9/5 rating</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
