import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Stripe Payment Link — create one at https://dashboard.stripe.com/payment-links
const paymentLink = import.meta.env.VITE_STRIPE_PAYMENT_LINK;

export default function CheckoutModal({ isOpen, onClose }) {
    const [email, setEmail] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!paymentLink) {
            setError(
                'Stripe is not configured yet. Add VITE_STRIPE_PAYMENT_LINK to your .env file. Create a Payment Link at dashboard.stripe.com/payment-links'
            );
            return;
        }

        // Redirect to Stripe Payment Link with prefilled email
        const separator = paymentLink.includes('?') ? '&' : '?';
        const url = `${paymentLink}${separator}prefilled_email=${encodeURIComponent(email)}`;
        window.open(url, '_blank');
    };

    const resetAndClose = () => {
        setIsSuccess(false);
        setError('');
        setEmail('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={resetAndClose} />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#1A1A1A] shadow-2xl overflow-hidden"
                    >
                        {/* Close button */}
                        <button
                            onClick={resetAndClose}
                            className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors z-10"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {isSuccess ? (
                            /* Success state */
                            <div className="p-8 flex flex-col items-center text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                                    className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6"
                                >
                                    <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2">You're in! 🎉</h3>
                                <p className="text-sm text-[var(--color-text)]/60 mb-6 max-w-xs">
                                    Check your email for the PDF download link. Import it to your favorite app and start organizing the chaos.
                                </p>
                                <button
                                    onClick={resetAndClose}
                                    className="cta-btn text-sm px-8 py-3"
                                >
                                    Close
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Header */}
                                <div className="p-6 pb-0">
                                    <div className="flex items-center gap-3 mb-1">
                                        <svg className="w-5 h-5 text-[var(--color-cyan)]" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        <span className="text-sm font-semibold text-white">ADHD Hustler</span>
                                    </div>
                                </div>

                                {/* Order summary */}
                                <div className="mx-6 mt-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-white">ADHD Hustler Digital Planner</p>
                                            <p className="text-xs text-[var(--color-text)]/40 mt-0.5">Lifetime access · Instant delivery</p>
                                        </div>
                                        <span className="text-lg font-bold text-white">$8.99</span>
                                    </div>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                    {/* Email */}
                                    <div>
                                        <label className="block text-xs font-medium text-[var(--color-text)]/50 mb-1.5">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[var(--color-cyan)]/50 focus:ring-1 focus:ring-[var(--color-cyan)]/20 transition-colors"
                                        />
                                        <p className="text-[10px] text-[var(--color-text)]/30 mt-1.5">
                                            We'll send the PDF download link to this email
                                        </p>
                                    </div>

                                    {/* Error message */}
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        className="w-full mt-2 py-3.5 rounded-lg font-semibold text-sm transition-all duration-300 cursor-pointer relative overflow-hidden"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(0,229,255,0.05))',
                                            border: '1px solid var(--color-cyan)',
                                            color: 'var(--color-cyan)',
                                            boxShadow: '0 0 20px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.05)',
                                        }}
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            {/* Stripe logo */}
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.918 3.757 7.076c0 4.72 2.891 6.559 6.03 7.698 2.257.84 3.022 1.44 3.022 2.394 0 .955-.77 1.52-2.2 1.52-1.905 0-4.713-.839-6.762-2.077L2.945 22.1C4.667 23.264 7.748 24 10.583 24c2.6 0 4.743-.6 6.28-1.79 1.668-1.283 2.507-3.156 2.507-5.409 0-4.876-2.978-6.7-5.394-7.651z" />
                                            </svg>
                                            Pay $8.99 with Stripe
                                        </span>
                                    </button>

                                    {/* Trust badges */}
                                    <div className="flex items-center justify-center gap-4 pt-2 text-[10px] text-[var(--color-text)]/30">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                            SSL Encrypted
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                            Secure Checkout
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                            </svg>
                                            Stripe Powered
                                        </span>
                                    </div>
                                </form>
                            </>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
