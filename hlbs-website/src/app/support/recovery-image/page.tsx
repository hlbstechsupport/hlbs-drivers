"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Download,
    HardDrive,
    Info,
    ChevronDown,
    AlertTriangle,
} from "lucide-react";

type RecoveryImage = {
    product: string;
    model: string;
    os: string;
    version: string;
    size: string;
    lastUpdated: string;
    checksum: string;
};

const recoveryImages: RecoveryImage[] = [
    { product: "CMW-1000T Workstation (i9)", model: "CMW-1000T-i9", os: "Windows 11 Pro 23H2", version: "v2025.01", size: "8.2 GB", lastUpdated: "Jan 2025", checksum: "SHA256: a3b2c1d4...e5f6" },
    { product: "CMW-1000T Workstation (Xeon)", model: "CMW-1000T-XEON", os: "Windows 11 Pro for Workstations", version: "v2025.01", size: "8.5 GB", lastUpdated: "Jan 2025", checksum: "SHA256: b4c3d2e5...f6a7" },
    { product: "CM44 Desktop", model: "CM44", os: "Windows 11 Pro 23H2", version: "v2024.12", size: "7.1 GB", lastUpdated: "Dec 2024", checksum: "SHA256: c5d4e3f6...a7b8" },
    { product: "CM44 Desktop", model: "CM44", os: "Windows 10 Pro 22H2", version: "v2024.12", size: "6.8 GB", lastUpdated: "Dec 2024", checksum: "SHA256: d6e5f4a7...b8c9" },
    { product: "N24 All-in-One PC (i5)", model: "N24-i5", os: "Windows 11 Pro 23H2", version: "v2024.11", size: "7.4 GB", lastUpdated: "Nov 2024", checksum: "SHA256: e7f6a5b8...c9d0" },
    { product: "N24 All-in-One PC (i7)", model: "N24-i7", os: "Windows 11 Pro 23H2", version: "v2024.12", size: "7.6 GB", lastUpdated: "Dec 2024", checksum: "SHA256: f8a7b6c9...d0e1" },
    { product: "Daksh Mini PC", model: "DAKSH", os: "Windows 11 Pro 23H2", version: "v2025.01", size: "6.5 GB", lastUpdated: "Jan 2025", checksum: "SHA256: a9b8c7d0...e1f2" },
    { product: "Daksh Mini PC", model: "DAKSH", os: "Windows 10 IoT Enterprise", version: "v2024.10", size: "6.2 GB", lastUpdated: "Oct 2024", checksum: "SHA256: b0c9d8e1...f2a3" },
    { product: "INFOK KIOSK", model: "INFOK", os: "Windows 10 IoT Enterprise LTSC", version: "v2024.10", size: "5.8 GB", lastUpdated: "Oct 2024", checksum: "SHA256: c1d0e9f2...a3b4" },
    { product: "CMX2000T Server", model: "CMX2000T", os: "Windows Server 2022", version: "v2025.02", size: "9.1 GB", lastUpdated: "Feb 2025", checksum: "SHA256: d2e1f0a3...b4c5" },
    { product: "CMX2000T Server", model: "CMX2000T", os: "Windows Server 2025", version: "v2025.02", size: "9.4 GB", lastUpdated: "Feb 2025", checksum: "SHA256: e3f2a1b4...c5d6" },
];

const productModels = ["All Products", ...Array.from(new Set(recoveryImages.map((img) => img.product)))];

const recoverySteps = [
    { step: 1, title: "Download Image", desc: "Download the recovery image file (.iso) for your specific product model from the list below." },
    { step: 2, title: "Create Bootable USB", desc: "Use Rufus (Windows) or Balena Etcher to write the .iso file to a USB drive (16GB+ recommended)." },
    { step: 3, title: "Boot from USB", desc: "Insert the USB drive, restart your system, and press F12/F11 to access the boot menu. Select the USB drive." },
    { step: 4, title: "Follow Recovery Wizard", desc: "Follow the on-screen instructions to restore your system to factory settings. All data will be erased." },
];

export default function RecoveryImagePage() {
    const [selectedProduct, setSelectedProduct] = useState("All Products");

    const filteredImages = selectedProduct === "All Products"
        ? recoveryImages
        : recoveryImages.filter((img) => img.product === selectedProduct);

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
                            Recovery <span className="gradient-text">Image</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Download factory recovery images to restore your HLBS product to its original state.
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
                        <span className="text-navy font-semibold">Recovery Image</span>
                    </nav>
                </div>
            </div>

            {/* Recovery Steps */}
            <section className="section-padding bg-offwhite pb-12">
                <div className="container-max">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
                        <p className="section-label justify-center">Getting Started</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Recovery <span className="gradient-text">Guide</span>
                        </h2>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-8">
                        {recoverySteps.map((item, i) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center relative"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-navy text-cyan font-heading font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                    {item.step}
                                </div>
                                {i < recoverySteps.length - 1 && (
                                    <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-px bg-gradient-to-r from-cyan/30 to-transparent" />
                                )}
                                <h3 className="text-sm font-heading font-bold text-navy mb-1.5">{item.title}</h3>
                                <p className="text-xs text-slate leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Warning */}
                    <div className="max-w-3xl mx-auto p-4 rounded-xl bg-saffron/5 border border-saffron/10 flex items-start gap-3">
                        <AlertTriangle size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs font-heading font-bold text-navy mb-1">Important Warning</p>
                            <p className="text-xs text-slate leading-relaxed">
                                Restoring a recovery image will erase all data on the system drive. Please back up all important files before proceeding.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Downloads */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
                        <p className="section-label justify-center">Downloads</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Available <span className="gradient-text">Recovery Images</span>
                        </h2>
                    </motion.div>

                    {/* Product Filter */}
                    <div className="max-w-sm mx-auto mb-8 relative">
                        <label className="block text-xs font-semibold text-navy mb-2 uppercase tracking-wider text-center">
                            Filter by Product
                        </label>
                        <div className="relative">
                            <select
                                value={selectedProduct}
                                onChange={(e) => setSelectedProduct(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm appearance-none pr-10"
                            >
                                {productModels.map((p) => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate/40 pointer-events-none" />
                        </div>
                    </div>

                    {/* Results */}
                    <p className="text-xs text-slate mb-4 font-semibold uppercase tracking-wider">
                        {filteredImages.length} image{filteredImages.length !== 1 ? "s" : ""} available
                    </p>

                    <div className="space-y-3">
                        {filteredImages.map((img, i) => (
                            <motion.div
                                key={`${img.model}-${img.os}-${i}`}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                                className="bg-gray-50/80 rounded-xl p-5 border border-gray-100/50 hover:shadow-md hover:border-cyan/10 transition-all group"
                            >
                                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-navy/5 group-hover:bg-cyan/10 flex items-center justify-center flex-shrink-0 transition-colors">
                                        <HardDrive size={20} className="text-navy/50 group-hover:text-cyan transition-colors" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-heading font-bold text-navy">{img.product}</h3>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                                            <span className="text-[11px] text-slate flex items-center gap-1">
                                                <Info size={10} /> {img.os}
                                            </span>
                                            <span className="text-[11px] text-slate">{img.version}</span>
                                            <span className="text-[11px] text-slate">{img.size}</span>
                                            <span className="text-[11px] text-slate">Updated: {img.lastUpdated}</span>
                                        </div>
                                        <p className="text-[10px] text-slate/50 mt-1 font-mono">{img.checksum}</p>
                                    </div>
                                    <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy/5 hover:bg-cyan/10 text-navy hover:text-cyan rounded-xl text-xs font-semibold transition-all flex-shrink-0">
                                        <Download size={14} /> Download ISO
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
