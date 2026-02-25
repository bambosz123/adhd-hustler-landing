import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const features = [
    {
        title: 'Brain Dump Inbox',
        description: 'Capture every scattered thought instantly. No friction, no structure required — just dump it and sort later.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
        ),
        span: 'col-span-2 md:col-span-2',
        accent: '#A78BFA',
    },
    {
        title: 'Daily Focus Dashboard',
        description: 'See only what matters today. No overwhelming backlog — just your top 3 priorities with time-blocked slots.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
        ),
        span: 'col-span-2 md:col-span-1',
        accent: '#00E5FF',
    },
    {
        title: 'Weekly Review Ritual',
        description: 'A guided weekly check-in that takes 15 minutes. Reflect, reset, and plan the week ahead without burning out.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644l3.18-3.182" />
            </svg>
        ),
        span: 'col-span-2 md:col-span-1',
        accent: '#34D399',
    },
    {
        title: 'Habit Tracker',
        description: 'Visual streak tracking that rewards consistency. Simple toggles — no complex setup, no guilt.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
        span: 'col-span-2 md:col-span-2',
        accent: '#FB923C',
    },
    {
        title: 'Project Command Center',
        description: 'Kanban boards, deadlines, and progress bars — all in one view. Finally see where every project stands.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-1.014.671-1.873 1.594-2.156" />
            </svg>
        ),
        span: 'col-span-2 md:col-span-3',
        accent: '#F472B6',
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 30, rotateX: 10 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function BentoFeatures() {
    return (
        <section className="px-6 py-20 md:py-28 max-w-6xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-14">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[var(--color-cyan)] text-sm font-semibold uppercase tracking-widest mb-3"
                >
                    Features
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
                >
                    Everything your brain needs
                </motion.h2>
            </div>

            {/* Bento grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ perspective: '1000px' }}>
                {features.map((feature, i) => (
                    <motion.div
                        key={feature.title}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                        className={feature.span}
                    >
                        <TiltCard
                            className="glass rounded-2xl p-6 md:p-8 flex flex-col gap-4 transition-all duration-300 h-full group"
                            intensity={12}
                        >
                            {/* Animated icon container */}
                            <motion.div
                                className="w-10 h-10 rounded-xl flex items-center justify-center relative"
                                style={{
                                    background: `${feature.accent}15`,
                                    color: feature.accent,
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    rotate: 5,
                                    boxShadow: `0 0 20px ${feature.accent}40`,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                {feature.icon}
                            </motion.div>
                            <h3 className="text-lg md:text-xl font-semibold text-white group-hover:text-[var(--color-cyan)] transition-colors duration-300">{feature.title}</h3>
                            <p className="text-sm text-[var(--color-text)]/70 leading-relaxed">{feature.description}</p>

                            {/* Bottom accent line on hover */}
                            <div
                                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}40, transparent)` }}
                            />
                        </TiltCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
