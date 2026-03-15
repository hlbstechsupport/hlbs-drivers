"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    Building2,
    Factory,
    MessageCircle,
    CheckCircle,
} from "lucide-react";

export default function ContactPage() {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        product: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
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
                        <p className="section-label justify-center">Contact Us</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Let&#39;s Build{" "}
                            <span className="gradient-text">Together</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Get a customized quote, schedule a demo, or learn more about our
                            products and solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards - overlapping hero */}
            <section className="relative -mt-12 z-10 px-4 sm:px-6 lg:px-8">
                <div className="container-max">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { icon: Phone, label: "Toll Free", value: "1800 889 8244", href: "tel:18008898244", color: "text-cyan", bg: "bg-cyan/10" },
                            { icon: Phone, label: "Office", value: "0755-4082900", href: "tel:07554082900", color: "text-saffron", bg: "bg-saffron/10" },
                            { icon: Mail, label: "Email", value: "sales@hlbstech.com", href: "mailto:sales@hlbstech.com", color: "text-cyan", bg: "bg-cyan/10" },
                            { icon: Clock, label: "Business Hours", value: "Mon-Sat: 9AM-6PM", href: null, color: "text-saffron", bg: "bg-saffron/10" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100/50 group"
                            >
                                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <item.icon size={24} className={item.color} />
                                </div>
                                <p className="text-xs text-slate uppercase tracking-wider mb-1 font-semibold">{item.label}</p>
                                {item.href ? (
                                    <a href={item.href} className="text-sm font-heading font-bold text-navy hover:text-cyan transition-colors">
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="text-sm font-heading font-bold text-navy">{item.value}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Info */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <div className="grid lg:grid-cols-5 gap-10">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-3"
                        >
                            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-100/50">
                                <h2 className="heading-md text-navy mb-2">Send Us a Message</h2>
                                <p className="text-body mb-8">
                                    Fill out the form below and our team will get back to you within 24 hours.
                                </p>

                                {submitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-16"
                                    >
                                        <div className="w-20 h-20 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-5">
                                            <CheckCircle size={40} className="text-cyan" />
                                        </div>
                                        <h3 className="heading-sm text-navy mb-2">Message Sent!</h3>
                                        <p className="text-slate">Thank you! Our team will contact you shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                    Full Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formState.name}
                                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all text-sm"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                    Email Address *
                                                </label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={formState.email}
                                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all text-sm"
                                                    placeholder="john@company.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={formState.phone}
                                                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all text-sm"
                                                    placeholder="+91 98265 27444"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                    Company / Organization
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formState.company}
                                                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all text-sm"
                                                    placeholder="Your Company"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                Product Interest
                                            </label>
                                            <select
                                                value={formState.product}
                                                onChange={(e) => setFormState({ ...formState, product: e.target.value })}
                                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all text-sm"
                                            >
                                                <option value="">Select a product...</option>
                                                <option value="workstation">Workstations (CMW-1000T)</option>
                                                <option value="desktop">Desktops (CM44)</option>
                                                <option value="aio">All-in-One PCs (N24)</option>
                                                <option value="minipc">Mini PCs (Daksh)</option>
                                                <option value="kiosk">KIOSK (INFOK)</option>
                                                <option value="server">Servers (CMX2000T)</option>
                                                <option value="other">Other / Custom Solution</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-heading font-semibold text-navy mb-2">
                                                Message *
                                            </label>
                                            <textarea
                                                required
                                                rows={5}
                                                value={formState.message}
                                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 focus:bg-white transition-all resize-none text-sm"
                                                placeholder="Tell us about your requirements..."
                                            />
                                        </div>

                                        <button type="submit" className="btn-primary w-full sm:w-auto group">
                                            <Send size={16} className="mr-2" />
                                            Send Message
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>

                        {/* Right - Addresses */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2 space-y-6"
                        >
                            {/* Registered Office */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/50 hover:shadow-lg transition-shadow duration-300">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-cyan/10 flex items-center justify-center">
                                        <Building2 size={22} className="text-cyan" />
                                    </div>
                                    <h3 className="font-heading font-bold text-navy">Registered Office</h3>
                                </div>
                                <div className="space-y-3 text-sm text-slate">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin size={14} className="text-cyan mt-1 flex-shrink-0" />
                                        <span>243-B, Zone-1, M.P. Nagar, Bhopal (Madhya Pradesh) - 462011, India</span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Phone size={14} className="text-cyan flex-shrink-0" />
                                        <span>+91-755-4082900</span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Phone size={14} className="text-cyan flex-shrink-0" />
                                        <span>Fax: +91-755-4082906</span>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Mail size={14} className="text-cyan flex-shrink-0" />
                                        <span>sales@hlbstech.com</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <p className="text-xs font-heading font-bold text-navy mb-2 uppercase tracking-wider">Sales & Marketing</p>
                                    <div className="space-y-2 text-sm text-slate">
                                        <div className="flex items-center gap-2.5">
                                            <Phone size={14} className="text-cyan flex-shrink-0" />
                                            <span>+91-755-4082900</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Mail size={14} className="text-cyan flex-shrink-0" />
                                            <span>sales@hlbstech.com</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-2.5 text-sm">
                                        <Phone size={14} className="text-green-500 flex-shrink-0" />
                                        <span className="font-heading font-bold text-navy">Toll Free: <a href="tel:18008898244" className="text-cyan hover:underline">1800 889 8244</a></span>
                                    </div>
                                </div>
                            </div>

                            {/* Registered Office Map */}
                            <div className="bg-white rounded-2xl p-3 shadow-sm overflow-hidden border border-gray-100/50">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.2744686839397!2d77.42442!3d23.233249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c425d04b5db2d%3A0x4b4a1a6df1a3f06a!2sHlbs%20Tech%20Pvt.%20Ltd.%20(A)!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="220"
                                    style={{ border: 0, borderRadius: "12px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="HLBS Tech Registered Office - M.P. Nagar, Bhopal"
                                />
                            </div>

                            {/* Industrial Unit */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/50 hover:shadow-lg transition-shadow duration-300">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-saffron/10 flex items-center justify-center">
                                        <Factory size={22} className="text-saffron" />
                                    </div>
                                    <h3 className="font-heading font-bold text-navy">Industrial Unit</h3>
                                </div>
                                <div className="space-y-3 text-sm text-slate">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin size={14} className="text-saffron mt-1 flex-shrink-0" />
                                        <span>24/2, D Sector, Govindpura Industrial Area, J.K. Road, Bhopal</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <p className="text-xs font-heading font-bold text-navy mb-2 uppercase tracking-wider">Support</p>
                                    <div className="space-y-2 text-sm text-slate">
                                        <div className="flex items-center gap-2.5">
                                            <Phone size={14} className="text-saffron flex-shrink-0" />
                                            <span>+91-755-4082934</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Mail size={14} className="text-saffron flex-shrink-0" />
                                            <span>support@hlbstech.com</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Industrial Unit Map */}
                            <div className="bg-white rounded-2xl p-3 shadow-sm overflow-hidden border border-gray-100/50">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.6!2d77.4654!3d23.2507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c69d10fe8c505%3A0xd739e3a4b3b9cfd4!2sHLBS%20Tech%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1710000000001!5m2!1sen!2sin"
                                    width="100%"
                                    height="220"
                                    style={{ border: 0, borderRadius: "12px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="HLBS Tech Industrial Unit - Govindpura, Bhopal"
                                />
                            </div>

                            {/* WhatsApp */}
                            <a
                                href="https://wa.me/919826527444?text=Hi%20HLBS%20Tech%2C%20I%20am%20interested%20in%20your%20products"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 bg-green-500 text-white rounded-2xl p-5 hover:bg-green-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <MessageCircle size={24} />
                                </div>
                                <div>
                                    <p className="font-heading font-bold text-lg">Chat on WhatsApp</p>
                                    <p className="text-sm text-white/80">Quick response guaranteed</p>
                                </div>
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
