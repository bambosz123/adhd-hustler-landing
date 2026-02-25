import { Suspense, lazy, useRef, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingBrain3D = lazy(() => import('./FloatingBrain3D'));

/* Floating decorative shapes */
function FloatingShapes() {
    const shapes = useMemo(() => [
        { top: '15%', left: '8%', size: 60, delay: 0, duration: 7, type: 'ring' },
        { top: '25%', right: '10%', size: 40, delay: 1.5, duration: 8, type: 'dot' },
        { top: '70%', left: '5%', size: 30, delay: 2, duration: 6, type: 'dot' },
        { top: '60%', right: '7%', size: 50, delay: 0.5, duration: 9, type: 'ring' },
        { top: '80%', left: '15%', size: 20, delay: 3, duration: 7, type: 'plus' },
        { top: '10%', right: '20%', size: 25, delay: 1, duration: 8, type: 'plus' },
    ], []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {shapes.map((s, i) => (
                <motion.div
                    key={i}
                    className="absolute"
                    style={{ top: s.top, left: s.left, right: s.right }}
                    animate={{
                        y: [0, -15, 0],
                        rotate: [0, s.type === 'plus' ? 90 : 360],
                        opacity: [0.15, 0.3, 0.15],
                    }}
                    transition={{
                        duration: s.duration,
                        repeat: Infinity,
                        delay: s.delay,
                        ease: 'easeInOut',
                    }}
                >
                    {s.type === 'ring' && (
                        <div
                            style={{ width: s.size, height: s.size }}
                            className="rounded-full border border-[var(--color-cyan)]/20"
                        />
                    )}
                    {s.type === 'dot' && (
                        <div
                            style={{ width: s.size, height: s.size }}
                            className="rounded-full bg-[var(--color-cyan)]/10"
                        />
                    )}
                    {s.type === 'plus' && (
                        <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="none" stroke="rgba(0,229,255,0.2)" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

export default function Hero({ onCheckout }) {
    const heroRef = useRef(null);
    const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
        setMouseOffset({ x, y });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setMouseOffset({ x: 0, y: 0 });
    }, []);

    return (
        <section
            ref={heroRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
        >
            {/* Floating shapes */}
            <FloatingShapes />

            {/* 3D Brain Scene */}
            <Suspense fallback={null}>
                <FloatingBrain3D />
            </Suspense>

            {/* Radial glow background — parallax layer */}
            <motion.div
                className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full bg-[radial-gradient(circle,_rgba(0,229,255,0.15)_0%,_transparent_70%)] pointer-events-none"
                animate={{
                    x: mouseOffset.x * 0.5,
                    y: mouseOffset.y * 0.5,
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 30 }}
            />

            {/* Badge */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 mb-8"
            >
                <motion.span
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-[var(--color-text)]"
                    whileHover={{ scale: 1.05, borderColor: 'rgba(0,229,255,0.3)' }}
                >
                    <span className="w-2 h-2 rounded-full bg-[var(--color-cyan)] animate-pulse" />
                    Built for the ADHD brain
                </motion.span>
            </motion.div>

            {/* Main heading — parallax */}
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative z-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center max-w-4xl leading-[1.1] tracking-tight"
                style={{
                    transform: `translate(${mouseOffset.x * -0.15}px, ${mouseOffset.y * -0.15}px)`,
                    transition: 'transform 0.2s ease-out',
                }}
            >
                Organize the{' '}
                <motion.span
                    className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-cyan)] to-[#00B8D4] inline-block"
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    style={{ backgroundSize: '200% 200%' }}
                >
                    Chaos
                </motion.span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative z-10 mt-6 text-lg md:text-xl text-[var(--color-text)] text-center max-w-2xl leading-relaxed"
                style={{
                    transform: `translate(${mouseOffset.x * -0.08}px, ${mouseOffset.y * -0.08}px)`,
                    transition: 'transform 0.3s ease-out',
                }}
            >
                The all-in-one digital planner system that turns your scattered thoughts into a
                streamlined productivity machine. Designed by someone with ADHD, for
                people with ADHD.
            </motion.p>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="relative z-10 mt-10 flex flex-col items-center gap-3"
            >
                <motion.button
                    onClick={onCheckout}
                    className="cta-btn text-base md:text-lg"
                    whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(0,229,255,0.4)' }}
                    whileTap={{ scale: 0.97 }}
                >
                    Get the System — $8.99
                </motion.button>
                <span className="text-sm text-[var(--color-text)]/60">
                    Instant PDF download · No subscription
                </span>
            </motion.div>

            {/* Price anchor */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="relative z-10 mt-6 flex items-center gap-4 text-sm text-[var(--color-text)]/50"
            >
                <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[var(--color-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    One-time purchase
                </span>
                <span className="w-px h-4 bg-white/10" />
                <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[var(--color-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Instant access
                </span>
                <span className="w-px h-4 bg-white/10 hidden sm:block" />
                <span className="hidden sm:flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[var(--color-cyan)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Free updates
                </span>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <svg className="w-5 h-5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </motion.div>
        </section>
    );
}
