"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Download,
    CheckCircle,
    Monitor,
    Cpu,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    FileText,
} from "lucide-react";

const certifications = [
    { product: "CMW-1000T Workstation", icon: Cpu, windows: ["Windows 11 Pro 23H2", "Windows 10 Pro 22H2", "Windows 11 Enterprise"], status: "Certified", certDate: "Jan 2025" },
    { product: "CMW-1000T (Xeon W9)", icon: Cpu, windows: ["Windows 11 Pro for Workstations", "Windows 10 Pro 22H2"], status: "Certified", certDate: "Feb 2025" },
    { product: "CM44 Desktop", icon: Monitor, windows: ["Windows 11 Pro 23H2", "Windows 10 Pro 22H2", "Windows 11 Home"], status: "Certified", certDate: "Dec 2024" },
    { product: "N24 All-in-One (i5)", icon: MonitorSmartphone, windows: ["Windows 11 Pro 23H2", "Windows 10 Pro 22H2"], status: "Certified", certDate: "Nov 2024" },
    { product: "N24 All-in-One (i7)", icon: MonitorSmartphone, windows: ["Windows 11 Pro 23H2", "Windows 11 Home"], status: "Certified", certDate: "Dec 2024" },
    { product: "Daksh Mini PC", icon: HardDrive, windows: ["Windows 11 Pro 23H2", "Windows 10 Pro 22H2", "Windows 10 IoT Enterprise"], status: "Certified", certDate: "Jan 2025" },
    { product: "INFOK KIOSK", icon: Tablet, windows: ["Windows 10 IoT Enterprise LTSC", "Windows 10 Pro 22H2"], status: "Certified", certDate: "Oct 2024" },
    { product: "CMX2000T Server", icon: Server, windows: ["Windows Server 2025", "Windows Server 2022", "Windows Server 2019"], status: "Certified", certDate: "Feb 2025" },
];


export default function WindowsCertificationPage() {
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
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <p className="section-label justify-center">Support</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Windows <span className="gradient-text">Certification</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            All HLBS products are tested and certified for compatibility with Microsoft Windows operating systems.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="bg-offwhite border-b border-gray-100">
                <div className="container-max px-4 sm:px-6 lg:px-8 py-3">
                    <nav className="flex items-center gap-2 text-xs text-slate">
                        <a href="/" className="hover:text-cyan transition-colors">Home</a>
                        <ArrowRight size={10} />
                        <a href="/support" className="hover:text-cyan transition-colors">Support</a>
                        <ArrowRight size={10} />
                        <span className="text-navy font-semibold">Windows Certification</span>
                    </nav>
                </div>
            </div>

            {/* Link to Google Drive */}
            <section className="bg-offwhite pt-12">
                <div className="container-max max-w-3xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-6">
                            <FileText size={28} className="text-cyan" />
                        </div>
                        <h2 className="heading-md text-navy mb-4">
                            View Official <span className="gradient-text">Certificates</span>
                        </h2>
                        <p className="text-body max-w-lg mx-auto mb-8">
                            Access all original Windows Hardware Compatibility List (HCL) and Server certification documents directly from our secure drive.
                        </p>
                        <a
                            href="https://drive.google.com/drive/folders/1Cf4fnPDnPVl_2PJnxUms1GSSKoucLn2l?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary group inline-flex items-center text-sm !px-8"
                        >
                            Open Google Drive
                            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Certification Matrix */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
                        <p className="section-label justify-center">Compatibility</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Product <span className="gradient-text">Certification Matrix</span>
                        </h2>
                        <p className="text-body max-w-2xl mx-auto">
                            All HLBS products undergo rigorous testing to ensure full Windows Hardware Compatibility List (HCL) compliance.
                        </p>
                    </motion.div>

                    {/* Desktop Table  */}
                    <div className="hidden lg:block bg-white rounded-2xl shadow-sm border border-gray-100/50 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-navy text-white">
                                        <th className="text-left px-6 py-4 text-xs font-heading font-semibold uppercase tracking-wider">Product</th>
                                        <th className="text-left px-6 py-4 text-xs font-heading font-semibold uppercase tracking-wider">Supported Windows Versions</th>
                                        <th className="text-center px-6 py-4 text-xs font-heading font-semibold uppercase tracking-wider">Status</th>
                                        <th className="text-center px-6 py-4 text-xs font-heading font-semibold uppercase tracking-wider">Certified Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {certifications.map((cert, i) => (
                                        <tr key={cert.product} className={`border-b border-gray-50 hover:bg-cyan/[0.02] transition-colors ${i % 2 === 1 ? "bg-gray-50/30" : ""}`}>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center">
                                                        <cert.icon size={16} className="text-navy/60" />
                                                    </div>
                                                    <span className="text-sm font-heading font-bold text-navy">{cert.product}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {cert.windows.map((w) => (
                                                        <span key={w} className="px-2.5 py-1 bg-navy/5 rounded-lg text-[11px] text-navy font-medium">{w}</span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-semibold">
                                                    <CheckCircle size={12} /> {cert.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs text-slate">{cert.certDate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mobile Cards */}
                    <div className="lg:hidden space-y-4">
                        {certifications.map((cert, i) => (
                            <motion.div
                                key={cert.product}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100/50"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center">
                                            <cert.icon size={16} className="text-navy/60" />
                                        </div>
                                        <span className="text-sm font-heading font-bold text-navy">{cert.product}</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-[11px] font-semibold">
                                        <CheckCircle size={10} /> {cert.status}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5 mb-2">
                                    {cert.windows.map((w) => (
                                        <span key={w} className="px-2 py-0.5 bg-navy/5 rounded-md text-[10px] text-navy font-medium">{w}</span>
                                    ))}
                                </div>
                                <p className="text-[11px] text-slate">Certified: {cert.certDate}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
