"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ClipboardList,
    CheckCircle,
    Copy,
    ArrowRight,
} from "lucide-react";

function generateRefId() {
    const date = new Date();
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `HLBS-${y}${m}${d}-${rand}`;
}

export default function ComplaintRegisterPage() {
    const [submitted, setSubmitted] = useState(false);
    const [refId, setRefId] = useState("");
    const [copied, setCopied] = useState(false);
    const formReady = useRef(false);

    // Wait for the form to fully initialize before listening for submission
    // Google Forms triggers multiple load events during initial render
    useEffect(() => {
        const timer = setTimeout(() => {
            formReady.current = true;
        }, 4000); // 4 seconds to let the form fully load
        return () => clearTimeout(timer);
    }, []);

    const handleIframeLoad = useCallback(() => {
        // Only treat as submission after the form has fully initialized
        if (formReady.current) {
            const id = generateRefId();
            setRefId(id);
            setSubmitted(true);
        }
    }, []);

    const copyRef = () => {
        navigator.clipboard.writeText(refId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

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
                        <p className="section-label justify-center">Support</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Complaint <span className="gradient-text">Register</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Having an issue with your HLBS product? Submit a complaint and our
                            team will respond within 24 hours.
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
                        <span className="text-navy font-semibold">Complaint Register</span>
                    </nav>
                </div>
            </div>

            {/* Form Section */}
            <section className="section-padding bg-offwhite">
                <div className="container-max max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg border border-gray-100/50">
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-20 h-20 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle size={40} className="text-cyan" />
                                    </div>
                                    <h3 className="heading-sm text-navy mb-3">Complaint Registered Successfully!</h3>
                                    <p className="text-slate text-sm mb-6">
                                        Your complaint has been submitted. Our support team will contact you within 24 hours.
                                    </p>
                                    <div className="inline-flex items-center gap-3 px-6 py-4 bg-navy/5 rounded-xl border border-navy/10 mb-6">
                                        <div>
                                            <p className="text-xs text-slate uppercase tracking-wider font-semibold mb-1">Reference ID</p>
                                            <p className="text-lg font-heading font-bold text-navy font-mono">{refId}</p>
                                        </div>
                                        <button
                                            onClick={copyRef}
                                            className="p-2 hover:bg-cyan/10 rounded-lg transition-colors"
                                            title="Copy Reference ID"
                                        >
                                            <Copy size={18} className={copied ? "text-cyan" : "text-slate"} />
                                        </button>
                                    </div>
                                    {copied && <p className="text-xs text-cyan mb-4">Copied to clipboard!</p>}
                                    <p className="text-xs text-slate/60">
                                        Please save this reference ID for tracking your complaint status.
                                    </p>
                                </motion.div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center">
                                            <ClipboardList size={24} className="text-cyan" />
                                        </div>
                                        <div>
                                            <h2 className="heading-sm text-navy">Submit a Complaint</h2>
                                            <p className="text-xs text-slate mt-0.5">Fill in the form below and submit to register your complaint</p>
                                        </div>
                                    </div>

                                    {/* Embedded Google Form */}
                                    <div className="w-full rounded-xl overflow-hidden border border-gray-100">
                                        <iframe
                                            src="https://docs.google.com/forms/d/e/1FAIpQLSdSEHYkawqXBYsfTMlCYqfg7M9fVwTxbYkDQ8zhGtbMMzCTbw/viewform?embedded=true"
                                            width="100%"
                                            height="900"
                                            className="w-full border-0"
                                            title="HLBS Complaint Registration Form"
                                            onLoad={handleIframeLoad}
                                        >
                                            Loading…
                                        </iframe>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

