"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { certifications } from "@/lib/data";
import { ShieldCheck, Award, Building2, Check, Download, ArrowRight } from "lucide-react";

export default function CertificationsPage() {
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
                        <p className="section-label justify-center">Quality Assurance</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Certifications & <span className="gradient-text">Compliance</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            HLBS Tech maintains the highest quality standards with 13+
                            international certifications and compliance standards.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Summary Strip */}
            <section className="bg-offwhite pb-0 pt-10 px-4 sm:px-6 lg:px-8">
                <div className="container-max">
                    <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                        {[
                            { count: certifications.quality.length, label: "Quality Certs", color: "text-cyan", bg: "bg-cyan/10" },
                            { count: certifications.product.length, label: "Product Certs", color: "text-saffron", bg: "bg-saffron/10" },
                            { count: certifications.registrations.length, label: "Registrations", color: "text-cyan", bg: "bg-cyan/10" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white rounded-2xl p-5 text-center shadow-sm border border-gray-100/50">
                                <p className={`text-3xl font-heading font-bold ${s.color}`}>{s.count}</p>
                                <p className="text-xs text-slate mt-1 font-medium">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications Grid */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Quality Certs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center">
                                <ShieldCheck size={24} className="text-cyan" />
                            </div>
                            <div>
                                <h2 className="heading-md text-navy">Quality Management Certifications</h2>
                                <p className="text-sm text-slate">International quality standards</p>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {certifications.quality.map((cert, i) => (
                                <motion.div
                                    key={cert.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-gray-100/50 relative overflow-hidden"
                                >
                                    {cert.image ? (
                                        <div className="w-full h-20 mb-4 flex items-center justify-center">
                                            <Image src={cert.image} alt={cert.name} width={80} height={80} className="object-contain h-16 w-auto" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <Check size={22} className="text-cyan" />
                                        </div>
                                    )}
                                    <h3 className="font-mono text-lg font-bold text-navy mb-1">{cert.name}</h3>
                                    <p className="text-sm text-slate leading-relaxed mb-3">{cert.desc}</p>
                                    {cert.pdf && (
                                        <a href={cert.pdf} target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-cyan hover:text-navy transition-colors">
                                            <Download size={12} /> Download PDF
                                        </a>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan to-cyan/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 rounded-b-2xl" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Product Certs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-saffron/10 flex items-center justify-center">
                                <Award size={24} className="text-saffron" />
                            </div>
                            <div>
                                <h2 className="heading-md text-navy">Product Certifications</h2>
                                <p className="text-sm text-slate">Product safety and compliance</p>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {certifications.product.map((cert, i) => (
                                <motion.div
                                    key={cert.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-gray-100/50 relative overflow-hidden"
                                >
                                    {cert.image ? (
                                        <div className="w-full h-20 mb-4 flex items-center justify-center">
                                            <Image src={cert.image} alt={cert.name} width={80} height={80} className="object-contain h-16 w-auto" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <Award size={22} className="text-saffron" />
                                        </div>
                                    )}
                                    <h3 className="font-mono text-lg font-bold text-navy mb-1">{cert.name}</h3>
                                    <p className="text-sm text-slate leading-relaxed mb-3">{cert.desc}</p>
                                    {cert.pdf && (
                                        <a href={cert.pdf} target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-saffron hover:text-navy transition-colors">
                                            <Download size={12} /> Download PDF
                                        </a>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-saffron to-saffron/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 rounded-b-2xl" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Registrations */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center">
                                <Building2 size={24} className="text-cyan" />
                            </div>
                            <div>
                                <h2 className="heading-md text-navy">Government Registrations</h2>
                                <p className="text-sm text-slate">Official registrations and licenses</p>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {certifications.registrations.map((cert, i) => (
                                <motion.div
                                    key={cert.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-gray-100/50 relative overflow-hidden"
                                >
                                    <h3 className="font-mono text-lg font-bold text-navy mb-1">{cert.name}</h3>
                                    <p className="text-sm text-slate leading-relaxed">{cert.desc}</p>
                                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan to-cyan/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 rounded-b-2xl" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Download CTA */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-hero-gradient" />
                <div className="absolute inset-0 mesh-bg" />
                <div className="container-max relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-6">
                            <Download size={28} className="text-cyan" />
                        </div>
                        <h2 className="heading-lg text-white mb-4">Need Certification Documents?</h2>
                        <p className="text-slate-light max-w-xl mx-auto mb-8 leading-relaxed">
                            Download our complete certification portfolio or contact us for specific compliance documentation.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a href="/contact" className="inline-flex items-center px-8 py-4 bg-white text-navy font-heading font-bold rounded-xl hover:bg-gray-50 hover:scale-[1.02] transition-all shadow-xl group">
                                Request Documents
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
