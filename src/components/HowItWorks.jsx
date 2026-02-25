import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const steps = [
    {
        number: '01',
        title: 'Download',
        description: 'Check your email, click the link, and download your ADHD Hustler Digital Planner (PDF) instantly.',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Import',
        description: (
            <>
                Import the PDF into GoodNotes, Notability, <a href="https://www.pdfgear.com/edit-pdf/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-cyan)] hover:underline whitespace-nowrap">PDFgear</a>, or your favorite note-taking app. Alternatively, print it out.
            </>
        ),
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Execute',
        description: 'Start dumping thoughts, tracking habits, and reviewing your week. Watch the chaos transform into clarity.',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.58-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
        ),
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.25,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

export default function HowItWorks() {
    return (
        <section className="px-6 py-20 md:py-28 max-w-6xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-16">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[var(--color-cyan)] text-sm font-semibold uppercase tracking-widest mb-3"
                >
                    How it works
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
                >
                    Up and running in 3 steps
                </motion.h2>
            </div>

            {/* Steps */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
            >
                {steps.map((step, i) => (
                    <motion.div key={step.number} variants={itemVariants}>
                        <TiltCard
                            className="relative flex flex-col items-center text-center p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors h-full group"
                            intensity={10}
                        >
                            {/* Step number */}
                            <motion.span
                                className="absolute top-4 right-4 text-xs font-mono text-white/20"
                                whileHover={{ color: 'rgba(0,229,255,0.5)', scale: 1.2 }}
                            >
                                {step.number}
                            </motion.span>

                            {/* Animated icon with pulsing glow */}
                            <motion.div
                                className="w-16 h-16 rounded-2xl bg-[var(--color-cyan)]/10 border border-[var(--color-cyan)]/20 flex items-center justify-center text-[var(--color-cyan)] mb-6 relative"
                                whileHover={{
                                    scale: 1.1,
                                    borderColor: 'rgba(0,229,255,0.5)',
                                    boxShadow: '0 0 30px rgba(0,229,255,0.2)',
                                }}
                                transition={{ type: 'spring', stiffness: 200 }}
                            >
                                {step.icon}
                                {/* Pulse ring */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl border border-[var(--color-cyan)]/30"
                                    animate={{
                                        scale: [1, 1.3],
                                        opacity: [0.3, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.4,
                                    }}
                                />
                            </motion.div>

                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[var(--color-cyan)] transition-colors duration-300">{step.title}</h3>
                            <p className="text-sm text-[var(--color-text)]/60 leading-relaxed">{step.description}</p>

                            {/* Animated connector line */}
                            {i < steps.length - 1 && (
                                <motion.div
                                    className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-px"
                                    style={{
                                        background: 'linear-gradient(90deg, rgba(0,229,255,0.3), transparent)',
                                    }}
                                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                                />
                            )}
                        </TiltCard>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
