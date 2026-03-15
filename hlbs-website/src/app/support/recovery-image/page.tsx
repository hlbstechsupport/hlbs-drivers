"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    AlertTriangle,
    FileText,
} from "lucide-react";

const recoverySteps = [
    { step: 1, title: "Download Image", desc: "Download the recovery image file (.iso) for your specific product model from the list below." },
    { step: 2, title: "Create Bootable USB", desc: "Use Rufus (Windows) or Balena Etcher to write the .iso file to a USB drive (16GB+ recommended)." },
    { step: 3, title: "Boot from USB", desc: "Insert the USB drive, restart your system, and press F12/F11 to access the boot menu. Select the USB drive." },
    { step: 4, title: "Follow Recovery Wizard", desc: "Follow the on-screen instructions to restore your system to factory settings. All data will be erased." },
];

export default function RecoveryImagePage() {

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

            {/* Link to Google Drive */}
            <section className="bg-offwhite pt-12">
                <div className="container-max max-w-3xl text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-6">
                            <FileText size={28} className="text-cyan" />
                        </div>
                        <h2 className="heading-md text-navy mb-4">
                            Download <span className="gradient-text">Recovery Images</span>
                        </h2>
                        <p className="text-body max-w-lg mx-auto mb-8">
                            Access all original factory recovery images (.iso) directly from our secure drive to restore your HLBS product.
                        </p>
                        <a
                            href="https://drive.google.com/drive/folders/17VdqRV85Z25aba_3YzhiP9ukrosjHP5E"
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

            <Footer />
        </main>
    );
}
