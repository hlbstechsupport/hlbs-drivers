"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Terminal,
    ArrowRight,
    CheckCircle,
    AlertTriangle,
    Cpu,
    Monitor,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    Info,
    FileText,
} from "lucide-react";

const linuxSupport = [
    {
        product: "CMW-1000T Workstation",
        icon: Cpu,
        distros: [
            { name: "Ubuntu 24.04 LTS", status: "full" },
            { name: "Ubuntu 22.04 LTS", status: "full" },
            { name: "RHEL 9.x", status: "full" },
            { name: "RHEL 8.x", status: "full" },
            { name: "CentOS Stream 9", status: "full" },
            { name: "SUSE Linux Enterprise 15 SP5", status: "full" },
            { name: "Fedora 39/40", status: "partial" },
        ],
        notes: "Full driver support with kernel 6.1+. NVIDIA GPU requires proprietary driver for CUDA workloads.",
    },
    {
        product: "CM44 Desktop",
        icon: Monitor,
        distros: [
            { name: "Ubuntu 24.04 LTS", status: "full" },
            { name: "Ubuntu 22.04 LTS", status: "full" },
            { name: "RHEL 9.x", status: "full" },
            { name: "Linux Mint 21.x", status: "full" },
            { name: "Debian 12", status: "full" },
        ],
        notes: "Intel UHD graphics supported natively in kernel 5.15+. All hardware components detected out of the box.",
    },
    {
        product: "N24 All-in-One PC",
        icon: MonitorSmartphone,
        distros: [
            { name: "Ubuntu 24.04 LTS", status: "full" },
            { name: "Ubuntu 22.04 LTS", status: "full" },
            { name: "RHEL 9.x", status: "partial" },
            { name: "Fedora 39/40", status: "partial" },
        ],
        notes: "Touchscreen requires elan_i2c driver (included in kernel 5.15+). Wi-Fi 6E requires Intel iwlwifi firmware.",
    },
    {
        product: "Daksh Mini PC",
        icon: HardDrive,
        distros: [
            { name: "Ubuntu 24.04 LTS", status: "full" },
            { name: "Ubuntu 22.04 LTS", status: "full" },
            { name: "RHEL 9.x", status: "full" },
            { name: "Debian 12", status: "full" },
            { name: "Arch Linux (latest)", status: "full" },
        ],
        notes: "Compact form-factor with full Linux support. Ideal for embedded and kiosk deployments.",
    },
    {
        product: "INFOK KIOSK",
        icon: Tablet,
        distros: [
            { name: "Ubuntu 22.04 LTS", status: "full" },
            { name: "Ubuntu 20.04 LTS", status: "full" },
            { name: "Debian 11/12", status: "full" },
        ],
        notes: "Industrial touchscreen driver included in mainline kernel. Optimized for unattended kiosk deployments.",
    },
    {
        product: "CMX2000T Server",
        icon: Server,
        distros: [
            { name: "Ubuntu Server 24.04 LTS", status: "full" },
            { name: "Ubuntu Server 22.04 LTS", status: "full" },
            { name: "RHEL 9.x", status: "full" },
            { name: "RHEL 8.x", status: "full" },
            { name: "Rocky Linux 9.x", status: "full" },
            { name: "SUSE Linux Enterprise Server 15", status: "full" },
            { name: "Debian 12", status: "full" },
        ],
        notes: "Xeon Gold processor with full IPMI/BMC support. Intel X710 NIC requires i40e driver (included in kernel 4.15+).",
    },
];

const configNotes = [
    { title: "Kernel Version", desc: "We recommend kernel version 6.1 or newer for optimal hardware support across all HLBS products." },
    { title: "Secure Boot", desc: "Secure Boot is supported on all products. Some distributions may require MOK enrollment for third-party drivers." },
    { title: "UEFI Boot", desc: "All HLBS systems ship with UEFI firmware. Legacy BIOS boot mode is available but not recommended." },
    { title: "GPU Drivers", desc: "Intel integrated graphics work out-of-the-box. NVIDIA discrete GPUs require the proprietary nvidia-driver package." },
    { title: "NVMe Storage", desc: "NVMe SSDs are fully supported in all modern kernels (4.18+). No additional drivers needed." },
    { title: "Network Configuration", desc: "Intel Ethernet adapters use the e1000e/i40e/ice drivers (in-kernel). Wi-Fi requires iwlwifi firmware-nonfree package." },
];

export default function LinuxCertificationsPage() {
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
                            Linux <span className="gradient-text">Certifications</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            HLBS products are tested for compatibility with major Linux distributions for enterprise and developer workloads.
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
                        <span className="text-navy font-semibold">Linux Certifications</span>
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
                            Access all original Linux compatibility and certification documents directly from our secure drive.
                        </p>
                        <a
                            href="https://drive.google.com/drive/folders/1L6yNJ8J8VWpwf-RpeCy6zjO4oNQqKlmp?usp=sharing"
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

            {/* Legend */}
            <section className="bg-offwhite pt-12 px-4 sm:px-6 lg:px-8">
                <div className="container-max">
                    <div className="flex flex-wrap items-center gap-6 justify-center text-xs">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="text-slate font-medium">Full Support — All hardware works out of the box</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-yellow-500" />
                            <span className="text-slate font-medium">Partial Support — May require additional configuration</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Compatibility Matrix */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
                        <p className="section-label justify-center">Compatibility</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Distribution <span className="gradient-text">Support Matrix</span>
                        </h2>
                    </motion.div>

                    <div className="space-y-6">
                        {linuxSupport.map((product, i) => (
                            <motion.div
                                key={product.product}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100/50 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center">
                                        <product.icon size={20} className="text-navy/60" />
                                    </div>
                                    <h3 className="text-base font-heading font-bold text-navy">{product.product}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {product.distros.map((d) => (
                                        <span
                                            key={d.name}
                                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                                                d.status === "full"
                                                    ? "bg-green-50 text-green-700 border border-green-100"
                                                    : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                                            }`}
                                        >
                                            {d.status === "full" ? <CheckCircle size={11} /> : <AlertTriangle size={11} />}
                                            {d.name}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-start gap-2 p-3 bg-navy/[0.02] rounded-xl">
                                    <Info size={14} className="text-slate/60 flex-shrink-0 mt-0.5" />
                                    <p className="text-[11px] text-slate leading-relaxed">{product.notes}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Configuration Notes */}
            <section className="section-padding bg-white">
                <div className="container-max max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
                        <p className="section-label justify-center">Configuration</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Important <span className="gradient-text">Notes</span>
                        </h2>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {configNotes.map((note, i) => (
                            <motion.div
                                key={note.title}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="p-5 bg-gray-50/80 rounded-xl border border-gray-100/50 hover:shadow-sm transition-all"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Terminal size={14} className="text-cyan" />
                                    <h3 className="text-sm font-heading font-bold text-navy">{note.title}</h3>
                                </div>
                                <p className="text-xs text-slate leading-relaxed">{note.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
