"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { solutions } from "@/lib/data";
import {
    GraduationCap,
    Building2,
    HeartPulse,
    Landmark,
    Shield,
    ArrowRight,
    Check,
    Phone,
    Zap,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
    education: GraduationCap,
    government: Building2,
    healthcare: HeartPulse,
    banking: Landmark,
    defense: Shield,
};

const colorMap: Record<string, { bg: string; text: string; gradient: string; border: string }> = {
    education: { bg: "bg-blue-500/10", text: "text-blue-500", gradient: "from-blue-500/10 to-cyan/10", border: "border-blue-500/20" },
    government: { bg: "bg-saffron/10", text: "text-saffron", gradient: "from-saffron/10 to-amber-500/10", border: "border-saffron/20" },
    healthcare: { bg: "bg-red-500/10", text: "text-red-500", gradient: "from-red-500/10 to-pink-500/10", border: "border-red-500/20" },
    banking: { bg: "bg-emerald-500/10", text: "text-emerald-500", gradient: "from-emerald-500/10 to-green-500/10", border: "border-emerald-500/20" },
    defense: { bg: "bg-slate/10", text: "text-slate", gradient: "from-slate/10 to-gray-500/10", border: "border-slate/20" },
};

export default function SolutionsPage() {
    const [active, setActive] = useState("education");
    const activeSolution = solutions.find((s) => s.id === active)!;
    const ActiveIcon = iconMap[active] || Building2;
    const colors = colorMap[active] || colorMap.education;

    return (
        <main>
            <Navbar />

            {/* Hero */}
            <section className="bg-hero-gradient py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 mesh-bg" />
                <div className="absolute inset-0 particles-bg" />
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-cyan/[0.04] rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 12, repeat: Infinity }}
                        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-saffron/[0.03] rounded-full blur-3xl"
                    />
                </div>
                <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <p className="section-label justify-center">Solutions</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Solutions{" "}
                            <span className="gradient-text">Unlimited</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-3xl mx-auto">
                            We offer complete range of consistently high quality, cost effective
                            solutions and services for Education, Government, Healthcare,
                            Banking, and Defense sectors.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Solutions Detail */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Tab Navigation */}
                    <div className="flex flex-wrap justify-center gap-2 mb-16">
                        {solutions.map((sol) => {
                            const Icon = iconMap[sol.id] || Building2;
                            return (
                                <button
                                    key={sol.id}
                                    onClick={() => setActive(sol.id)}
                                    className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-heading font-medium transition-all duration-300 ${active === sol.id
                                        ? "bg-navy text-cyan shadow-xl shadow-navy/25 scale-105 border border-cyan/20"
                                        : "bg-white text-slate hover:bg-gray-50 hover:text-navy border border-gray-100/80 shadow-sm"
                                        }`}
                                >
                                    <Icon size={18} />
                                    {sol.name}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Solution */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.35 }}
                        >
                            <div className="grid lg:grid-cols-2 gap-10">
                                {/* Info */}
                                <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-100/50 hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center`}>
                                            <ActiveIcon size={32} className={colors.text} />
                                        </div>
                                        <div>
                                            <h2 className="heading-md text-navy">{activeSolution.headline}</h2>
                                            <p className="text-sm text-saffron font-heading font-semibold mt-1">{activeSolution.name}</p>
                                        </div>
                                    </div>

                                    <p className="text-body mb-8 text-lg">{activeSolution.description}</p>

                                    {/* Solutions List */}
                                    <div className="space-y-3 mb-8">
                                        <h3 className="font-heading font-semibold text-navy text-sm uppercase tracking-wider flex items-center gap-2">
                                            <span className="w-5 h-px bg-cyan" />
                                            What We Offer
                                        </h3>
                                        {activeSolution.solutions.map((sol, i) => (
                                            <motion.div
                                                key={sol}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.08 }}
                                                className="flex items-center gap-3 p-4 bg-gray-50/80 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100/50 group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-cyan/10 group-hover:bg-cyan/20 flex items-center justify-center flex-shrink-0 transition-colors">
                                                    <Check size={16} className="text-cyan" />
                                                </div>
                                                <span className="text-sm text-navy font-medium">{sol}</span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <a href="/contact" className="btn-primary group">
                                        Get a Quote
                                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>

                                {/* Right Side */}
                                <div className="space-y-6">
                                    {/* Recommended Products */}
                                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100/50">
                                        <h3 className="font-heading font-bold text-navy mb-5 flex items-center gap-2">
                                            <span className="w-5 h-px bg-saffron" />
                                            Recommended Products
                                        </h3>
                                        <div className="space-y-3">
                                            {activeSolution.products.map((prod) => (
                                                <a
                                                    key={prod}
                                                    href="/products"
                                                    className="flex items-center justify-between p-4 bg-gray-50/80 rounded-xl hover:bg-cyan/[0.03] hover:border-cyan/20 transition-all group border border-gray-100/50"
                                                >
                                                    <span className="text-sm font-heading font-medium text-navy">{prod}</span>
                                                    <ArrowRight size={14} className="text-slate/40 group-hover:text-cyan transition-colors" />
                                                </a>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Visual */}
                                    <div className={`relative bg-gradient-to-br ${colors.gradient} rounded-2xl p-14 flex items-center justify-center overflow-hidden border border-gray-100/50`}>
                                        <ActiveIcon size={140} className="text-navy/[0.05]" />
                                        <motion.div
                                            animate={{ y: [-5, 5, -5] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                            className="absolute top-5 right-5 bg-white shadow-xl rounded-xl px-5 py-3 border border-gray-100/50"
                                        >
                                            <p className="text-xs text-slate">Trusted by</p>
                                            <p className="text-lg font-heading font-bold text-navy">5000+ Clients</p>
                                        </motion.div>
                                        <motion.div
                                            animate={{ y: [5, -5, 5] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute bottom-5 left-5 bg-navy text-white shadow-xl rounded-xl px-5 py-3"
                                        >
                                            <p className="text-xs text-slate-light">Quality Standard</p>
                                            <p className="text-sm font-heading font-bold text-cyan">ISO 9001 Certified</p>
                                        </motion.div>
                                    </div>

                                    {/* Trust */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-navy rounded-2xl p-5 text-center hover:shadow-lg transition-shadow">
                                            <p className="text-2xl font-heading font-bold text-cyan">5000+</p>
                                            <p className="text-xs text-slate-light mt-1">Clients Served</p>
                                        </div>
                                        <div className="bg-navy rounded-2xl p-5 text-center hover:shadow-lg transition-shadow">
                                            <p className="text-2xl font-heading font-bold text-saffron">20+</p>
                                            <p className="text-xs text-slate-light mt-1">Years Experience</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-cta-gradient" />
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                        backgroundSize: '32px 32px'
                    }}
                />
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute top-10 right-20 w-20 h-20 border border-white/10 rounded-xl"
                />
                <div className="container-max relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center justify-center gap-2 mb-5">
                            <Zap size={16} className="text-white/80" />
                            <span className="text-sm text-white/80 uppercase tracking-wider font-heading font-semibold">Custom Solutions</span>
                        </div>
                        <h2 className="heading-lg text-white mb-5 text-shadow">Need a Custom Solution?</h2>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Our team can design and build computing solutions tailored to your specific
                            industry requirements.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-flex items-center px-8 py-4 bg-white text-saffron font-heading font-bold rounded-xl hover:bg-gray-50 hover:scale-[1.02] transition-all shadow-xl group text-base"
                            >
                                Contact Our Solutions Team
                                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a href="tel:18002701244" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-heading font-semibold rounded-xl hover:bg-white/10 hover:border-white/50 transition-all backdrop-blur-sm">
                                <Phone size={16} className="mr-2" />
                                1800 270 1244
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
