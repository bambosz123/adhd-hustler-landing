export default function Footer() {
    return (
        <footer className="px-6 py-10 border-t border-white/5">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[var(--color-cyan)]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-sm font-semibold text-white">Organize your ADHD</span>
                </div>

                <p className="text-xs text-[var(--color-text)]/40 text-center">
                    Download instantly as a PDF. Built with ♡ for the neurodivergent.
                </p>

                <div className="flex items-center gap-4 text-xs text-[var(--color-text)]/30">
                    <a href="/terms.html" className="hover:text-[var(--color-text)]/60 transition-colors">Terms</a>
                    <a href="/privacy.html" className="hover:text-[var(--color-text)]/60 transition-colors">Privacy</a>
                    <a href="/contact.html" className="hover:text-[var(--color-text)]/60 transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
}
