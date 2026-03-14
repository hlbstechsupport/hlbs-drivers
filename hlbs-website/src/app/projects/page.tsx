"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Building2,
    GraduationCap,
    Landmark,
    Shield,
    HeartPulse,
    ArrowRight,
} from "lucide-react";

const projects = [
    {
        title: "Smart Classroom Implementation",
        client: "Department of Education",
        location: "Madhya Pradesh",
        year: "2023",
        category: "Education",
        description: "Deployment of 500+ All-in-One PCs and Interactive Lecterns across primary schools.",
        icon: GraduationCap,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        title: "E-Governance Infrastructure",
        client: "State Data Centre",
        location: "Bhopal",
        year: "2022",
        category: "Government",
        description: "Installation of high-performance servers and workstations for database management.",
        icon: Building2,
        color: "text-saffron",
        bg: "bg-saffron/10",
    },
    {
        title: "Branch Automation Systems",
        client: "Major PSU Bank",
        location: "Pan India",
        year: "2023",
        category: "Banking",
        description: "Customized self-service KIOSKs and thin clients for 100+ branches.",
        icon: Landmark,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
    },
    {
        title: "Secure Defense Computing",
        client: "Defense Organization",
        location: "Sensitive Location",
        year: "2021",
        category: "Defense",
        description: "Providing ruggedized workstations with enhanced security features.",
        icon: Shield,
        color: "text-slate",
        bg: "bg-slate/10",
    },
    {
        title: "Hospital Management Terminals",
        client: "Regional Medical Institute",
        location: "Indore",
        year: "2024",
        category: "Healthcare",
        description: "AIO PC deployment for patient records and diagnostic laboratory terminals.",
        icon: HeartPulse,
        color: "text-red-500",
        bg: "bg-red-500/10",
    },
    {
        title: "Public Information KIOSK Network",
        client: "Municipal Corporation",
        location: "Multiple Cities",
        year: "2023",
        category: "Government",
        description: "Outdoor KIOSKs for public information and bill payments.",
        icon: Building2,
        color: "text-saffron",
        bg: "bg-saffron/10",
    },
];

export default function ProjectsPage() {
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
                </div>
                <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <p className="section-label justify-center">Our Impact</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Featured <span className="gradient-text">Projects</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Discover how HLBS Tech is powering India&#39;s digital transformation
                            across various sectors with reliable hardware solutions.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-gray-100/50 relative"
                            >
                                <div className="p-8">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className={`w-14 h-14 rounded-2xl ${project.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            <project.icon size={26} className={project.color} />
                                        </div>
                                        <span className="text-[10px] font-heading font-bold text-saffron uppercase bg-saffron/[0.06] px-3 py-1.5 rounded-lg border border-saffron/10">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-cyan transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="space-y-1 mb-4">
                                        <p className="text-xs text-slate font-heading font-medium">Client: {project.client}</p>
                                        <p className="text-xs text-slate/60">{project.location} • {project.year}</p>
                                    </div>

                                    <p className="text-sm text-slate leading-relaxed mb-6">
                                        {project.description}
                                    </p>

                                    <div className="pt-5 border-t border-gray-100/80 flex items-center justify-between">
                                        <span className="text-xs text-slate/40 italic">Case Study Available</span>
                                        <button className="text-cyan group/btn flex items-center gap-1.5 text-sm font-heading font-semibold">
                                            Read More
                                            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>

                                {/* Bottom accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-20 bg-hero-gradient rounded-3xl p-10 lg:p-16 text-center text-white relative overflow-hidden"
                    >
                        <div className="absolute inset-0 mesh-bg opacity-50" />
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Building2 size={120} />
                        </div>
                        <div className="relative z-10">
                            <h2 className="heading-lg text-white mb-6 text-shadow">Building the Infrastructure for Digital India</h2>
                            <p className="text-lg text-slate-light max-w-2xl mx-auto mb-10">
                                With 20+ years of experience and a strong manufacturing base,
                                HLBS Tech is the preferred partner for large-scale IT hardware projects.
                            </p>
                            <a href="/contact" className="btn-primary group">
                                Partner With Us
                                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
