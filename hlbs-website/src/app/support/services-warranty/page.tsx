"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ShieldCheck,
    CheckCircle,
    Clock,
    Wrench,
    Phone,
    ArrowRight,
    Send,
    XCircle,
    Truck,
    BadgeCheck,
    Headphones,
    RefreshCw,
} from "lucide-react";

const warrantyFeatures = [
    { icon: ShieldCheck, title: "3-Year Standard Warranty", desc: "Comprehensive on-site OEM warranty on all HLBS products from date of purchase." },
    { icon: Wrench, title: "On-Site Service", desc: "Trained technicians available for on-site service and repair across India." },
    { icon: RefreshCw, title: "Extended Warranty", desc: "Optional extended warranty plans available for additional coverage beyond 3 years." },
    { icon: Truck, title: "Genuine Parts", desc: "Genuine spare parts guaranteed for 5+ years from date of purchase." },
    { icon: Headphones, title: "24/7 Phone Support", desc: "Toll-free support line 1800 889 8244 available for all warranty-related queries." },
    { icon: BadgeCheck, title: "Pan-India Coverage", desc: "Service coverage across all major cities and towns in India." },
];

const coveredItems = [
    "Manufacturing defects in materials and workmanship",
    "Hardware component failures under normal use",
    "Motherboard, processor, and memory issues",
    "Power supply and internal cable failures",
    "Display panel defects (for AIO PCs)",
    "Storage drive failures (HDD/SSD)",
];

const notCoveredItems = [
    "Physical damage, drops, or liquid spills",
    "Damage from power surges or incorrect voltage",
    "Software issues, virus infections, or data loss",
    "Unauthorized modifications or third-party repairs",
    "Consumable parts (batteries, accessories)",
    "Cosmetic damage that doesn't affect functionality",
];

const serviceSteps = [
    { step: 1, title: "Register Complaint", desc: "Submit your issue via our online form, email, or toll-free number." },
    { step: 2, title: "Ticket Assignment", desc: "Your complaint is assigned a reference ID and routed to a service engineer." },
    { step: 3, title: "Diagnosis & Repair", desc: "On-site technician diagnoses and resolves the issue within 48 hours." },
    { step: 4, title: "Confirmation", desc: "Service completion confirmation and follow-up satisfaction check." },
];

const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm";

export default function ServicesWarrantyPage() {
    return (
        <Suspense fallback={null}>
            <ServicesWarrantyContent />
        </Suspense>
    );
}

function ServicesWarrantyContent() {
    const searchParams = useSearchParams();
    const [formSubmitted, setFormSubmitted] = useState(false);

    // Detect if user was redirected back after FormSubmit submission
    useEffect(() => {
        if (searchParams.get("submitted") === "true") {
            setFormSubmitted(true);
        }
    }, [searchParams]);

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
                            Services & <span className="gradient-text">Warranty</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Comprehensive warranty coverage and world-class service support for all HLBS products.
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
                        <span className="text-navy font-semibold">Services & Warranty</span>
                    </nav>
                </div>
            </div>

            {/* Two-Column Layout: Warranty Content (Left) + Service Request Form (Right) */}
            <section className="section-padding bg-offwhite">
                <div className="container-max px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[2fr_1fr] gap-10 items-start">

                        {/* LEFT SIDE — Warranty Content */}
                        <div>
                            {/* Warranty Features */}
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
                                <p className="section-label justify-center">Warranty Coverage</p>
                                <h2 className="heading-lg text-navy mb-4">
                                    Complete <span className="gradient-text">Protection</span>
                                </h2>
                                <p className="text-body max-w-2xl mx-auto">
                                    Every HLBS product comes with industry-leading warranty coverage and dedicated service support.
                                </p>
                            </motion.div>

                            <div className="grid sm:grid-cols-2 gap-6 mb-16">
                                {warrantyFeatures.map((item, i) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                        className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100/50 group"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-cyan/10 group-hover:bg-cyan/20 flex items-center justify-center mb-4 transition-colors">
                                            <item.icon size={22} className="text-cyan" />
                                        </div>
                                        <h3 className="text-sm font-heading font-bold text-navy mb-2">{item.title}</h3>
                                        <p className="text-xs text-slate leading-relaxed">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Coverage Details */}
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
                                <h2 className="heading-lg text-navy mb-4">Coverage <span className="gradient-text">Details</span></h2>
                            </motion.div>

                            <div className="grid sm:grid-cols-2 gap-8 mb-16">
                                {/* Covered */}
                                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-cyan/5 rounded-2xl p-8 border border-cyan/10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                                            <CheckCircle size={20} className="text-cyan" />
                                        </div>
                                        <h3 className="heading-sm text-navy">What&#39;s Covered</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {coveredItems.map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-sm text-slate">
                                                <CheckCircle size={16} className="text-cyan flex-shrink-0 mt-0.5" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>

                                {/* Not Covered */}
                                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-saffron/5 rounded-2xl p-8 border border-saffron/10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center">
                                            <XCircle size={20} className="text-saffron" />
                                        </div>
                                        <h3 className="heading-sm text-navy">Not Covered</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {notCoveredItems.map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-sm text-slate">
                                                <XCircle size={16} className="text-saffron/60 flex-shrink-0 mt-0.5" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </div>

                            {/* Service Process */}
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
                                <p className="section-label justify-center">Service Process</p>
                                <h2 className="heading-lg text-navy mb-4">How It <span className="gradient-text">Works</span></h2>
                            </motion.div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                {serviceSteps.map((item, i) => (
                                    <motion.div
                                        key={item.step}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="text-center relative"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-navy text-cyan font-heading font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                            {item.step}
                                        </div>
                                        <h3 className="text-sm font-heading font-bold text-navy mb-2">{item.title}</h3>
                                        <p className="text-xs text-slate leading-relaxed">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT SIDE — Sticky Service Request Form */}
                        <div className="lg:sticky lg:top-[120px]">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100/50">
                                    {formSubmitted ? (
                                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                                            <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-5">
                                                <CheckCircle size={32} className="text-cyan" />
                                            </div>
                                            <h3 className="heading-sm text-navy mb-2">Request Submitted!</h3>
                                            <p className="text-slate text-sm">Our team will review your request and contact you within 24 hours.</p>
                                        </motion.div>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-3 mb-6">
                                                <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                                                    <Send size={18} className="text-cyan" />
                                                </div>
                                                <div>
                                                    <h3 className="text-base font-heading font-bold text-navy">Request Service</h3>
                                                    <p className="text-[11px] text-slate">Fill the form below to get help</p>
                                                </div>
                                            </div>

                                            <form
                                                action="https://formsubmit.co/hlbstechsupport@gmail.com"
                                                method="POST"
                                                className="space-y-4"
                                            >
                                                {/* FormSubmit configuration */}
                                                <input type="hidden" name="_subject" value={`New HLBS Service Request - ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`} />
                                                <input type="hidden" name="_captcha" value="false" />
                                                <input type="hidden" name="_template" value="table" />
                                                <input type="hidden" name="_next" value={typeof window !== "undefined" ? `${window.location.origin}/support/services-warranty?submitted=true` : "https://hlbstech.com/support/services-warranty?submitted=true"} />
                                                <input type="hidden" name="_autoresponse" value="Thank you for submitting your service request to HLBS Tech. Our support team has received your request and will contact you within 24 hours. For urgent queries, call our toll-free number: 1800 889 8244." />

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Your Name <span className="text-saffron">*</span>
                                                    </label>
                                                    <input type="text" name="name" required placeholder="Enter your full name" className={inputClass} />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Email Address <span className="text-saffron">*</span>
                                                    </label>
                                                    <input type="email" name="email" required placeholder="Enter your email" className={inputClass} />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Phone Number <span className="text-saffron">*</span>
                                                    </label>
                                                    <input type="tel" name="phone" required placeholder="Enter phone number" className={inputClass} />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Product Serial Number
                                                    </label>
                                                    <input type="text" name="product_serial" placeholder="Enter serial number" className={inputClass} />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Service Type <span className="text-saffron">*</span>
                                                    </label>
                                                    <select name="service_type" required className={inputClass} defaultValue="">
                                                        <option value="" disabled>Select Service Type</option>
                                                        <option value="Installation">Installation</option>
                                                        <option value="Maintenance">Maintenance</option>
                                                        <option value="Repair">Repair</option>
                                                        <option value="Technical Support">Technical Support</option>
                                                        <option value="Warranty Claim">Warranty Claim</option>
                                                        <option value="Extended Warranty Inquiry">Extended Warranty Inquiry</option>
                                                        <option value="Spare Parts Request">Spare Parts Request</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                                                        Service Description <span className="text-saffron">*</span>
                                                    </label>
                                                    <textarea
                                                        name="message"
                                                        required
                                                        rows={4}
                                                        placeholder="Describe the service you need..."
                                                        className={`${inputClass} resize-none`}
                                                    />
                                                </div>

                                                <button type="submit" className="btn-primary group w-full">
                                                    <Send size={16} className="mr-2" />
                                                    Submit Service Request
                                                </button>
                                            </form>

                                            {/* Quick Contact */}
                                            <div className="mt-6 pt-5 border-t border-gray-100 space-y-3">
                                                <a href="tel:18008898244" className="flex items-center gap-2 text-sm text-slate hover:text-cyan transition-colors">
                                                    <Phone size={15} className="text-cyan" /> 1800 889 8244
                                                </a>
                                                <div className="flex items-center gap-2 text-sm text-slate">
                                                    <Clock size={15} className="text-cyan" /> Mon-Sat: 9AM - 6PM IST
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
