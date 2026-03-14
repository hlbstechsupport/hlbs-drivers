"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ShieldCheck,
    CheckCircle,
    ExternalLink,
    Monitor,
    Cpu,
} from "lucide-react";

export default function ISVCertificationsPage() {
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
                        <p className="section-label justify-center">Software Compatibility</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            ISV <span className="gradient-text">Certifications</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            HLBS Branded Professional & Workstation PCs support ISV certified
                            software and graphics cards for optimal performance.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* What is an ISV? */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center mb-6">
                                <Monitor size={28} className="text-cyan" />
                            </div>
                            <h2 className="heading-lg text-navy mb-4">
                                What is an <span className="gradient-text">ISV?</span>
                            </h2>
                            <p className="text-body mb-6">
                                ISV is an acronym for <strong>Independent Software Vendor</strong>. ISVs produce
                                software applications for particular industries.
                            </p>

                            <h3 className="heading-md text-navy mb-3">What are supported ISV applications?</h3>
                            <p className="text-body mb-8">
                                Other ISVs do not offer workstation certification programs for their software.
                                Instead they are providing system requirements for workstation configurations to
                                run their demanding software applications effectively.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100/50"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-saffron/10 flex items-center justify-center mb-6">
                                <ShieldCheck size={28} className="text-saffron" />
                            </div>
                            <h3 className="heading-md text-navy mb-4">What are ISV Certifications?</h3>
                            <p className="text-body mb-6">Some ISVs test computer hardware to ensure:</p>
                            <div className="space-y-3">
                                {[
                                    "Software and hardware compatibility",
                                    "Stable and reliable operation",
                                    "Highest level of support can be provided",
                                    "Optimal system performance for a quality user experience",
                                ].map((item) => (
                                    <div key={item} className="flex items-start gap-3">
                                        <CheckCircle size={18} className="text-cyan flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-slate leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-100/80">
                                <p className="text-sm font-heading font-semibold text-navy mb-3">
                                    Differences in ISV certifications:
                                </p>
                                <div className="space-y-2">
                                    {[
                                        "Some ISVs only certify graphics cards",
                                        "Other ISVs certify complete system configurations including processor, graphics, and operating system",
                                        "Please note that some ISVs do not certify hardware",
                                    ].map((item) => (
                                        <div key={item} className="flex items-start gap-2.5 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-saffron mt-2 flex-shrink-0" />
                                            <p className="text-slate">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* HLBS ISV Support */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <p className="section-label justify-center">HLBS Compatibility</p>
                        <h2 className="heading-lg text-navy mb-4">
                            HLBS <span className="gradient-text">Professional Workstations</span>
                        </h2>
                        <p className="text-body max-w-3xl mx-auto">
                            HLBS Branded Professional & Workstation PCs support the ISV certified
                            Software and the Graphic card. As the graphics card and the corresponding
                            driver play an important role, please refer to NVIDIA certified driver
                            website to download the latest certified driver as well as ISV tested applications.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        <motion.a
                            href="http://www.nvidia.com/object/quadro-certified-drivers.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100/60 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                <Cpu size={28} className="text-green-600" />
                            </div>
                            <h3 className="heading-md text-navy mb-2">NVIDIA RTX & Quadro</h3>
                            <p className="text-sm text-slate leading-relaxed mb-4">
                                Download the latest certified drivers and ISV tested applications
                                for NVIDIA professional graphics cards.
                            </p>
                            <span className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-cyan group-hover:text-navy transition-colors">
                                Visit NVIDIA Drivers <ExternalLink size={14} />
                            </span>
                        </motion.a>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100/60"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">
                                <ShieldCheck size={28} className="text-blue-600" />
                            </div>
                            <h3 className="heading-md text-navy mb-2">HLBS CMW-1000T</h3>
                            <p className="text-sm text-slate leading-relaxed mb-4">
                                Our CMW-1000T Workstation series is designed with ISV compatibility in mind,
                                featuring NVIDIA RTX professional graphics and Intel Xeon processors.
                            </p>
                            <a href="/products#workstations" className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-cyan hover:text-navy transition-colors">
                                View Workstation <ExternalLink size={14} />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
