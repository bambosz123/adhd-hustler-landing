import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function NotionDashboard() {
    const tasks = {
        inbox: [
            { title: 'Research new tools', tag: 'Research', color: '#A78BFA' },
            { title: 'Book dentist appt', tag: 'Personal', color: '#FB923C' },
        ],
        today: [
            { title: 'Write newsletter', tag: 'Content', color: '#00E5FF' },
            { title: 'Review analytics', tag: 'Business', color: '#34D399' },
            { title: 'Reply to emails', tag: 'Admin', color: '#F472B6' },
        ],
        inProgress: [
            { title: 'Landing page redesign', tag: 'Design', color: '#00E5FF' },
            { title: 'Course Module 3', tag: 'Content', color: '#A78BFA' },
        ],
        done: [
            { title: 'Set up automations', tag: 'Tech', color: '#34D399' },
            { title: 'Weekly review', tag: 'System', color: '#FB923C' },
        ],
    };

    const Column = ({ title, items, count }) => (
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">{title}</span>
                <span className="text-[10px] text-white/30 bg-white/5 rounded px-1.5 py-0.5">{count}</span>
            </div>
            <div className="space-y-2">
                {items.map((item, i) => (
                    <div key={i} className="bg-[#2A2A2A] rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                        <p className="text-xs text-white/80 font-medium mb-2 leading-snug">{item.title}</p>
                        <span
                            className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: `${item.color}20`, color: item.color }}
                        >
                            {item.tag}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-full max-w-5xl mx-auto rounded-2xl border border-white/10 bg-[#1A1A1A] overflow-hidden shadow-2xl">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <span className="ml-3 text-xs text-white/40 font-medium">ADHD Command Center</span>
            </div>

            <div className="flex">
                {/* Sidebar */}
                <div className="hidden md:flex flex-col w-48 border-r border-white/5 p-4 gap-1">
                    {['Dashboard', 'Brain Dump', 'Weekly Review', 'Habit Tracker', 'Projects', 'Archive'].map((item, i) => (
                        <div
                            key={item}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${i === 0 ? 'bg-[var(--color-cyan)]/10 text-[var(--color-cyan)]' : 'text-white/40 hover:text-white/60 hover:bg-white/5'
                                }`}
                        >
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? '#00E5FF' : 'rgba(255,255,255,0.2)' }} />
                            {item}
                        </div>
                    ))}
                </div>

                {/* Kanban board */}
                <div className="flex-1 p-4 md:p-5">
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-[var(--color-cyan)]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span className="text-sm font-semibold text-white">Command Center</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-[10px] text-white/30 bg-white/5 rounded-md px-2 py-1">Board View</span>
                            <span className="text-[10px] text-white/20 bg-transparent rounded-md px-2 py-1">List</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                        <Column title="Inbox" items={tasks.inbox} count={tasks.inbox.length} />
                        <Column title="Today" items={tasks.today} count={tasks.today.length} />
                        <Column title="In Progress" items={tasks.inProgress} count={tasks.inProgress.length} />
                        <Column title="Done" items={tasks.done} count={tasks.done.length} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function DashboardReveal() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const rotateX = useTransform(scrollYProgress, [0, 0.5], [25, 0]);
    const rotateY = useTransform(scrollYProgress, [0, 0.5], [-5, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 1]);
    const shadowBlur = useTransform(scrollYProgress, [0, 0.5], [0, 40]);

    return (
        <section ref={ref} className="relative px-6 pb-24 md:pb-32 -mt-8 md:-mt-16">
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    scale,
                    opacity,
                    transformPerspective: 1400,
                    transformOrigin: 'center top',
                }}
                className="relative"
            >
                {/* Glow behind dashboard */}
                <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.08)_0%,_transparent_70%)] pointer-events-none rounded-3xl" />

                {/* Dynamic shadow */}
                <motion.div
                    style={{
                        filter: useTransform(shadowBlur, (v) => `blur(${v}px)`),
                    }}
                    className="absolute -bottom-6 left-[10%] right-[10%] h-12 bg-[rgba(0,229,255,0.08)] rounded-full pointer-events-none"
                />

                <NotionDashboard />

                {/* Reflection */}
                <div
                    className="hidden md:block mt-1 w-full max-w-5xl mx-auto h-24 rounded-b-2xl overflow-hidden pointer-events-none"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(26,26,26,0.3), transparent)',
                        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)',
                        transform: 'scaleY(-1) translateY(1px)',
                    }}
                >
                    <NotionDashboard />
                </div>
            </motion.div>
        </section>
    );
}
