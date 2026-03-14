"use client";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    Clock,
    Award,
    Globe,
    Wrench,
    BadgeCheck,
} from "lucide-react";

const features = [
    {
        icon: BadgeCheck,
        title: "Make in India Certified",
        description: "Indigenous manufacturing supporting Atmanirbhar Bharat initiative.",
        color: "text-saffron",
        bg: "bg-saffron/10",
    },
    {
        icon: Clock,
        title: "20+ Years of Excellence",
        description: "Two decades of IT hardware manufacturing expertise since 2004.",
        color: "text-cyan",
        bg: "bg-cyan/10",
    },
    {
        icon: Award,
        title: "ISO Certified Quality",
        description: "ISO 9001, 14001, 27001, 45001, and more quality certifications.",
        color: "text-saffron",
        bg: "bg-saffron/10",
    },
    {
        icon: Globe,
        title: "Pan India Support",
        description: "Widespread support network covering all locations in India.",
        color: "text-cyan",
        bg: "bg-cyan/10",
    },
    {
        icon: Wrench,
        title: "Custom Hardware Solutions",
        description: "Bespoke computing solutions tailored to your exact requirements.",
        color: "text-saffron",
        bg: "bg-saffron/10",
    },
    {
        icon: ShieldCheck,
        title: "3-Year Warranty",
        description: "Comprehensive on-site OEM warranty on all products.",
        color: "text-cyan",
        bg: "bg-cyan/10",
    },
];

const certs = [
    "ISO 9001", "ISO 14001", "ISO 27001",
    "ISO 50001", "ISO 45001", "SA 8000",
    "CE", "BIS", "ZED",
];

export default function WhyHLBS() {
    return (
        <section className="relative py-24 lg:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
            <div className="absolute inset-0 mesh-bg" />

            {/* Decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan/[0.04] rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-saffron/[0.03] rounded-full blur-3xl"
                />
            </div>

            <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left - Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <p className="section-label">Why Choose Us</p>
                            <h2 className="heading-lg text-white mb-6">
                                Why Choose{" "}
                                <span className="gradient-text">HLBS Tech?</span>
                            </h2>
                            <p className="text-lg text-slate-light/80 mb-10 leading-relaxed max-w-lg">
                                With over 20 years of manufacturing excellence from Bhopal,
                                India, HLBS Tech delivers world-class computing solutions backed
                                by comprehensive certifications and pan-India support.
                            </p>
                        </motion.div>

                        {/* Bento Grid Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {features.map((feature, i) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.08 }}
                                    className="group flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300"
                                >
                                    <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                        <feature.icon className={feature.color} size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-heading font-semibold text-sm mb-1">
                                            {feature.title}
                                        </h3>
                                        <p className="text-slate/70 text-xs leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Visual Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            {/* Main card */}
                            <div className="glass-card-strong p-8 space-y-6">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-accent-gradient flex items-center justify-center shadow-glow">
                                        <span className="text-navy font-bold text-xl">H</span>
                                    </div>
                                    <div>
                                        <p className="text-white font-heading font-bold text-lg">HLBS Tech (P) Ltd.</p>
                                        <p className="text-xs text-slate/70">Est. December 2004 • Bhopal, India</p>
                                    </div>
                                </div>

                                {/* Certifications grid */}
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate/50 mb-3 font-semibold">Certifications & Standards</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        {certs.map((cert) => (
                                            <div
                                                key={cert}
                                                className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3 text-center hover:bg-white/[0.08] hover:border-cyan/20 transition-all duration-300 group cursor-default"
                                            >
                                                <p className="text-xs font-mono text-cyan/80 group-hover:text-cyan transition-colors font-medium">{cert}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/[0.08]">
                                    <div className="text-center">
                                        <p className="text-2xl font-heading font-bold text-cyan">5000+</p>
                                        <p className="text-[11px] text-slate/60 mt-1">Clients Served</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-heading font-bold text-saffron">7+</p>
                                        <p className="text-[11px] text-slate/60 mt-1">ISO Standards</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-heading font-bold text-cyan">20+</p>
                                        <p className="text-[11px] text-slate/60 mt-1">Years</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating accents */}
                            <motion.div
                                animate={{ y: [-8, 8, -8] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 glass-card-strong px-5 py-3 shadow-lg"
                            >
                                <p className="text-sm text-white font-heading font-semibold flex items-center gap-2">
                                    🏭 <span>Bhopal, India</span>
                                </p>
                            </motion.div>

                            <motion.div
                                animate={{ y: [6, -6, 6] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-4 -left-4 glass-card-strong px-5 py-3 shadow-lg"
                            >
                                <p className="text-sm text-cyan font-heading font-semibold">🇮🇳 Atmanirbhar Bharat</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
