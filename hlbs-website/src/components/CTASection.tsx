"use client";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Zap } from "lucide-react";

export default function CTASection() {
    return (
        <section className="relative py-24 lg:py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-cta-gradient" />

            {/* Animated mesh */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                    }}
                />
                {/* Dot pattern */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                        backgroundSize: '32px 32px'
                    }}
                />
            </div>

            {/* Floating geometric shapes */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-10 right-20 w-20 h-20 border border-white/10 rounded-xl"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-10 left-20 w-16 h-16 border border-white/10 rounded-full"
            />
            <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 left-10 w-3 h-3 bg-white/20 rounded-full"
            />
            <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/3 right-10 w-4 h-4 bg-white/15 rounded-full"
            />

            <div className="container-max relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <Zap size={18} className="text-white/80" />
                        <span className="text-sm font-heading font-semibold text-white/80 uppercase tracking-wider">Get Started Today</span>
                    </div>

                    <h2 className="heading-lg text-white mb-5 text-shadow max-w-3xl mx-auto">
                        Ready to Build Your IT Infrastructure?
                    </h2>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Get a customized quote for workstations, desktops, servers, and
                        more. Made in India, built for excellence.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a
                            href="/contact"
                            className="inline-flex items-center px-8 py-4 bg-white text-saffron font-heading font-bold rounded-xl hover:bg-gray-50 hover:scale-[1.02] transition-all shadow-xl group text-base"
                        >
                            Request a Quote
                            <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="tel:18002701244"
                            className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-xl hover:bg-white/10 hover:border-white/50 transition-all backdrop-blur-sm"
                        >
                            <Phone size={16} className="mr-2" />
                            Call: 1800 270 1244
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
