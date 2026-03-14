"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    GraduationCap,
    Building2,
    HeartPulse,
    Landmark,
    Shield,
    ArrowRight,
    Check,
} from "lucide-react";

const industries = [
    {
        id: "education",
        name: "Education",
        icon: GraduationCap,
        headline: "Smart Classrooms & Computer Labs",
        description:
            "Empowering the next generation with interactive teaching systems, smart classrooms, and dedicated computer lab solutions built for schools and universities across India.",
        solutions: [
            "Smart Classroom Solutions",
            "Interactive Teaching Systems",
            "Computer Lab Infrastructure",
            "Digital Libraries",
        ],
        product: "Desktop CM44 & AIO N24",
        gradient: "from-blue-500/10 to-cyan/10",
        iconColor: "text-blue-500",
        iconBg: "bg-blue-500/10",
    },
    {
        id: "government",
        name: "Government & PSUs",
        icon: Building2,
        headline: "E-Governance & Digital India",
        description:
            "Supporting India's digital transformation with secure, reliable computing solutions for government departments, PSUs, and public service centers nationwide.",
        solutions: [
            "E-Governance Kiosks",
            "Departmental Computing",
            "Public Service Centers",
            "Citizen Service Points",
        ],
        product: "KIOSK INFOK & Workstations",
        gradient: "from-saffron/10 to-amber-500/10",
        iconColor: "text-saffron",
        iconBg: "bg-saffron/10",
    },
    {
        id: "healthcare",
        name: "Healthcare",
        icon: HeartPulse,
        headline: "Hospital Information Systems",
        description:
            "Reliable computing solutions for hospitals, diagnostic centers, and healthcare facilities. From patient self-service kiosks to back-end data processing workstations.",
        solutions: [
            "Hospital Information Systems",
            "Diagnostic Equipment Integration",
            "Patient Self-Service Kiosks",
            "Medical Data Processing",
        ],
        product: "AIO N24 & KIOSK INFOK",
        gradient: "from-red-500/10 to-pink-500/10",
        iconColor: "text-red-500",
        iconBg: "bg-red-500/10",
    },
    {
        id: "banking",
        name: "Banking & Finance",
        icon: Landmark,
        headline: "Branch Automation Solutions",
        description:
            "Streamline banking operations with our secure desktops, customer service kiosks, and robust server solutions designed for the financial sector.",
        solutions: [
            "Branch Automation",
            "Customer Service Kiosks",
            "Secure Workstations",
            "Back-office Computing",
        ],
        product: "Desktop CM44 & KIOSK",
        gradient: "from-emerald-500/10 to-green-500/10",
        iconColor: "text-emerald-500",
        iconBg: "bg-emerald-500/10",
    },
    {
        id: "defense",
        name: "Defense",
        icon: Shield,
        headline: "Secure Computing Solutions",
        description:
            "High-security, ruggedized computing systems built to meet the stringent requirements of India's defense and security sectors.",
        solutions: [
            "Secure Computing",
            "Custom Hardware",
            "Ruggedized Systems",
            "Mission-Critical Computing",
        ],
        product: "Workstation CMW-1000T",
        gradient: "from-slate/10 to-gray-500/10",
        iconColor: "text-slate",
        iconBg: "bg-slate/10",
    },
];

export default function Industries() {
    const [active, setActive] = useState("education");
    const activeIndustry = industries.find((i) => i.id === active)!;

    return (
        <section className="section-padding bg-offwhite relative overflow-hidden">
            <div className="container-max">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <p className="section-label justify-center">Solutions</p>
                    <h2 className="heading-lg text-navy mb-4">
                        Industries We{" "}
                        <span className="gradient-text">Serve</span>
                    </h2>
                    <p className="text-body max-w-2xl mx-auto">
                        Tailored computing solutions for India&#39;s key sectors, backed by
                        20+ years of manufacturing expertise.
                    </p>
                </motion.div>

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-2 mb-14">
                    {industries.map((ind) => (
                        <button
                            key={ind.id}
                            onClick={() => setActive(ind.id)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-heading font-medium transition-all duration-300 ${active === ind.id
                                ? "bg-navy text-cyan shadow-xl shadow-navy/25 scale-105 border border-cyan/20"
                                : "bg-white text-prose-muted hover:bg-gray-50 hover:text-navy border border-gray-100/80 hover:border-gray-200"
                                }`}
                        >
                            <ind.icon size={18} />
                            {ind.name}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.35 }}
                        className="grid lg:grid-cols-2 gap-8 items-stretch"
                    >
                        {/* Left - Info */}
                        <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-100/50 hover:shadow-lg transition-shadow duration-300">
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-14 h-14 rounded-2xl ${activeIndustry.iconBg} flex items-center justify-center`}>
                                    <activeIndustry.icon className={activeIndustry.iconColor} size={28} />
                                </div>
                                <div>
                                    <h3 className="heading-md text-navy">{activeIndustry.headline}</h3>
                                    <p className="text-xs text-saffron font-heading font-medium mt-1">{activeIndustry.name}</p>
                                </div>
                            </div>
                            <p className="text-body mb-8">{activeIndustry.description}</p>

                            <div className="space-y-3 mb-8">
                                {activeIndustry.solutions.map((sol) => (
                                    <div
                                        key={sol}
                                        className="flex items-center gap-3 text-sm text-navy group"
                                    >
                                        <div className="w-7 h-7 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan/20 transition-colors">
                                            <Check size={14} className="text-cyan" />
                                        </div>
                                        <span className="font-medium">{sol}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-cyan/5 to-transparent rounded-xl border border-cyan/10">
                                <span className="text-xs text-prose-muted uppercase tracking-wider font-semibold">Recommended:</span>
                                <span className="text-sm font-heading font-bold text-navy">
                                    {activeIndustry.product}
                                </span>
                            </div>
                        </div>

                        {/* Right - Visual + Stats */}
                        <div className="space-y-6">
                            <div className={`relative rounded-2xl bg-gradient-to-br ${activeIndustry.gradient} p-12 flex items-center justify-center min-h-[250px] border border-gray-100/50`}>
                                <activeIndustry.icon className="text-navy/[0.06]" size={180} />
                                {/* Floating cards */}
                                <motion.div
                                    animate={{ y: [-5, 5, -5] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute top-6 right-6 bg-white shadow-xl rounded-xl px-5 py-3 border border-gray-100/50"
                                >
                                    <p className="text-xs text-prose-muted">Trusted by</p>
                                    <p className="text-lg font-heading font-bold text-navy">5000+ Clients</p>
                                </motion.div>
                                <motion.div
                                    animate={{ y: [5, -5, 5] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="absolute bottom-6 left-6 bg-navy text-white shadow-xl rounded-xl px-5 py-3"
                                >
                                    <p className="text-xs text-slate-light">Quality Standard</p>
                                    <p className="text-sm font-heading font-bold text-cyan">ISO 9001 Certified</p>
                                </motion.div>
                            </div>

                            {/* Action */}
                            <a
                                href="/solutions"
                                className="btn-primary w-full justify-center text-base group"
                            >
                                View All Solutions
                                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
