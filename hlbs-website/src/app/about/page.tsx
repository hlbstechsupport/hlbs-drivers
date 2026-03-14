"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { certifications, team, boardOfDirectors } from "@/lib/data";
import {
    Building2,
    Calendar,
    MapPin,
    Target,
    Lightbulb,
    Users,
    Award,
    Factory,
    Beaker,
    ShieldCheck,
    Mail,
    Phone,
    ArrowRight,
    CheckCircle,
} from "lucide-react";

const timeline = [
    { year: "2004", event: "HLBS Tech (P) Ltd. established in Bhopal, Madhya Pradesh" },
    { year: "2006", event: "First product line of Desktop PCs launched under HLBS brand" },
    { year: "2008", event: "Expanded to national level operations within 4 years" },
    { year: "2010", event: "Launched HINUM as second brand for consumer segment" },
    { year: "2012", event: "Introduced Touch Screen Self-Service KIOSK line" },
    { year: "2015", event: "Achieved ISO 9001 and multiple quality certifications" },
    { year: "2018", event: "Launched All-in-One PC (N24) and Mini PC (Daksh) series" },
    { year: "2020", event: "Established dedicated R&D cell for innovative products" },
    { year: "2022", event: "Crossed 5000+ clients served pan India milestone" },
    { year: "2024", event: "Launched CMW-1000T Workstation & CMX2000T Server series" },
    { year: "2025", event: "Planning new state-of-the-art manufacturing unit in Bhopal IT Park" },
];

export default function AboutPage() {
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
                        <p className="section-label justify-center">About Us</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Two Decades of{" "}
                            <span className="gradient-text">Innovation</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Since December 2004, HLBS Tech has been on a mission to make India
                            an IT Manufacturing Hub — one product at a time.
                        </p>
                    </motion.div>
                </div>
                {/* Wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Company Story */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="section-label">Our Story</p>
                            <h2 className="heading-lg text-navy mb-6">
                                Welcome to <span className="gradient-text">HLBS Technologies</span>
                            </h2>
                            <div className="space-y-5 text-body">
                                <p>
                                    HLBS Tech (P) Ltd. was established in December 2004, with a vision
                                    of manufacturing IT Hardware Products in India. Since then the company
                                    has travelled in the direction to make India as an IT Manufacturing Hub.
                                </p>
                                <p>
                                    The company has innovative and high-tech products like Touch Screen
                                    Self-Service Kiosk, Electronic Lectern, Mini PC, Desktop PC,
                                    All in One PC (AIO) under the HLBS and HINUM brand and has served
                                    more than 5000 clients pan India.
                                </p>
                                <p>
                                    HLBS owns a manufacturing unit in Bhopal and has planned an upcoming
                                    new state of the art manufacturing and R&D unit in Bhopal IT Park.
                                </p>
                            </div>

                            <a href="/products" className="btn-primary mt-8 inline-flex">
                                Explore Our Products <ArrowRight size={18} className="ml-2" />
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-2 gap-4"
                        >
                            {[
                                { icon: Calendar, label: "Established", value: "December 2004", color: "text-cyan", bg: "bg-cyan/10" },
                                { icon: MapPin, label: "Headquarters", value: "Bhopal, India", color: "text-saffron", bg: "bg-saffron/10" },
                                { icon: Users, label: "Clients Served", value: "5000+", color: "text-cyan", bg: "bg-cyan/10" },
                                { icon: Award, label: "Certifications", value: "13+ ISO & More", color: "text-saffron", bg: "bg-saffron/10" },
                            ].map((item, i) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group border border-gray-100/50"
                                >
                                    <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                        <item.icon size={26} className={item.color} />
                                    </div>
                                    <p className="text-2xl font-heading font-bold text-navy">{item.value}</p>
                                    <p className="text-xs text-slate mt-1 font-medium">{item.label}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <p className="section-label justify-center">Our Purpose</p>
                        <h2 className="heading-lg text-navy">
                            Mission & <span className="gradient-text">Vision</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-hero-gradient rounded-2xl p-8 lg:p-10 text-white relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 mesh-bg opacity-50" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Target size={28} className="text-cyan" />
                                </div>
                                <h3 className="heading-md text-white mb-4">Our Mission</h3>
                                <p className="text-slate-light leading-relaxed">
                                    Our Mission is to enhance our customers by providing the very highest
                                    quality Products & Services. Our customer support strategy is based upon
                                    no-compromise customer satisfaction and we continually strive to offer a
                                    complete package of up-to-date value added solutions.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-br from-saffron to-saffron-light rounded-2xl p-8 lg:p-10 text-white relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                                    backgroundSize: '24px 24px'
                                }}
                            />
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Lightbulb size={28} className="text-white" />
                                </div>
                                <h3 className="heading-md text-white mb-4">Our Vision</h3>
                                <p className="text-white/85 leading-relaxed">
                                    To develop innovative and high-tech products to serve domestic market
                                    and to provide the lowest &quot;total cost&quot; solution to increase
                                    the affordability of electronics products for all mankind, and the
                                    common masses in particular.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="section-label justify-center">Our Journey</p>
                        <h2 className="heading-lg text-navy mb-4">
                            20+ Years of <span className="gradient-text">Growth</span>
                        </h2>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Timeline line */}
                        <div className="absolute left-4 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan/30 via-saffron/30 to-cyan/30" />

                        <div className="space-y-6 lg:space-y-8">
                            {timeline.map((item, i) => (
                                <motion.div
                                    key={item.year}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-30px" }}
                                    transition={{ delay: i * 0.04 }}
                                    className={`relative flex items-start gap-6 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                                        }`}
                                >
                                    {/* Desktop left/right card */}
                                    <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"} hidden lg:block`}>
                                        {i % 2 === 0 && (
                                            <div className="bg-white rounded-2xl p-5 shadow-sm inline-block hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100/50">
                                                <p className={`text-2xl font-heading font-bold ${i % 2 === 0 ? "text-cyan" : "text-saffron"}`}>{item.year}</p>
                                                <p className="text-sm text-slate mt-1">{item.event}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Center dot */}
                                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${i % 2 === 0 ? "bg-cyan/20 border-2 border-cyan/40" : "bg-saffron/20 border-2 border-saffron/40"}`}>
                                        <div className={`w-3 h-3 rounded-full ${i % 2 === 0 ? "bg-cyan" : "bg-saffron"}`} />
                                    </div>

                                    <div className={`flex-1 ${i % 2 === 0 ? "lg:text-left" : "lg:text-right"}`}>
                                        {/* Mobile card (always visible) */}
                                        <div className="bg-white rounded-2xl p-5 shadow-sm inline-block lg:hidden hover:shadow-lg transition-all border border-gray-100/50">
                                            <p className={`text-2xl font-heading font-bold ${i % 2 === 0 ? "text-cyan" : "text-saffron"}`}>{item.year}</p>
                                            <p className="text-sm text-slate mt-1">{item.event}</p>
                                        </div>
                                        {/* Desktop right card */}
                                        {i % 2 !== 0 && (
                                            <div className="bg-white rounded-2xl p-5 shadow-sm inline-block hidden lg:block hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100/50">
                                                <p className={`text-2xl font-heading font-bold text-saffron`}>{item.year}</p>
                                                <p className="text-sm text-slate mt-1">{item.event}</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* R&D + Manufacturing */}
            <section className="relative py-24 lg:py-28 overflow-hidden">
                <div className="absolute inset-0 bg-hero-gradient" />
                <div className="absolute inset-0 mesh-bg" />

                <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <p className="section-label justify-center">Infrastructure</p>
                        <h2 className="heading-lg text-white">
                            Manufacturing & <span className="gradient-text">R&D</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card-strong p-8 hover:bg-white/[0.08] transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center mb-6">
                                <Factory size={28} className="text-cyan" />
                            </div>
                            <h3 className="heading-md text-white mb-4">Manufacturing</h3>
                            <p className="text-slate-light leading-relaxed mb-5">
                                Our manufacturing facility at Govindpura Industrial Area, Bhopal is
                                equipped with modern assembly lines and quality testing infrastructure.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2.5 text-sm text-slate-light">
                                    <MapPin size={14} className="text-cyan flex-shrink-0" />
                                    24/2D, Sector J.K. Road, Govindpura, Bhopal
                                </div>
                                <div className="flex items-center gap-2.5 text-sm text-slate-light">
                                    <CheckCircle size={14} className="text-cyan flex-shrink-0" />
                                    Modern assembly lines
                                </div>
                                <div className="flex items-center gap-2.5 text-sm text-slate-light">
                                    <CheckCircle size={14} className="text-cyan flex-shrink-0" />
                                    Quality testing infrastructure
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="glass-card-strong p-8 hover:bg-white/[0.08] transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-saffron/10 flex items-center justify-center mb-6">
                                <Beaker size={28} className="text-saffron" />
                            </div>
                            <h3 className="heading-md text-white mb-4">Research & Development</h3>
                            <p className="text-slate-light leading-relaxed mb-5">
                                HLBS has started its R&D cell to incubate start-up talents for
                                developing innovative products to help various sectors like Medical,
                                Education, Banking and Defence. With highly trained engineers,
                                we ensure each product is at its best quality and reliability.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {["Medical", "Education", "Banking", "Defence"].map((sector) => (
                                    <span key={sector} className="text-xs px-3 py-1.5 bg-white/[0.05] border border-white/[0.1] rounded-lg text-slate-light/80">
                                        {sector}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Brand - Hinum */}
            <section className="section-padding bg-white" id="brand">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="section-label justify-center">Our Brand</p>
                        <h2 className="heading-lg text-navy mb-4">
                            We have <span className="gradient-text">&quot;Hinum&quot;</span> brand under HLBS
                        </h2>
                        <p className="text-body max-w-3xl mx-auto">
                            We offer world class and superlative in technology &amp; architecture in sorority with Intel &amp; AMD. The Hinum series range brings you the most advance technology with extensive and all embracing architecture. By continuously introducing new micro-architectures, Hinum is creating great leaps in Energy Efficient Performance that enable new form factor at home, in the office and on the go.
                        </p>
                    </motion.div>

                    {/* Why Choose Hinum */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h3 className="heading-md text-navy text-center mb-2">Why choose HLBS Hinum PC?</h3>
                        <p className="text-center text-body mb-8">Following are the prominent features in Hinum series of computers</p>
                        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                            {[
                                "Build to provide business value with core productivity and reliability.",
                                "Designed to secure manageable, reliable and productive.",
                                "Provides performance security and management flexibility with reliability and energy efficiency.",
                                "Easy management & long life cycles.",
                                "Advanced configuration services - Pre-Install options like system image at the factory and save time on initial setup. Direct visual lights - Monitors system status and alerts you to issues.",
                                "Long lifecycles - Hinum CM desktops have a lifecycle target for over 5 years, Hinum CM mainstream products have met this goal.",
                                "Energy-Efficient Design - Hinum CM desktop are among the most eco-friendly business desktops available worldwide, with power management features to help you consume less energy and save on IT costs.",
                                "Energy Star 5.0 compliant - Hinum CM desktops use the most efficient power supplies.",
                                "ROHS Compliant - Hinum CM desktops are ROHS compliant. This makes Hinum CM Desktops eco-friendly in all regards.",
                                "Super Cool Technology - Innovative chassis design helps reduce heat, noise and overall wear & tear.",
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.03 }}
                                    className="flex items-start gap-3 bg-gray-50/80 rounded-xl p-4 border border-gray-100/50"
                                >
                                    <CheckCircle size={18} className="text-cyan flex-shrink-0 mt-0.5" />
                                    <p className="text-sm text-slate leading-relaxed">{feature}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* PowerGreen & Backup Plan */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100/60"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-5">
                                <span className="text-2xl">🌿</span>
                            </div>
                            <h3 className="heading-md text-navy mb-2">Hinum Power Green Technology</h3>
                            <p className="text-saffron font-heading font-semibold text-sm mb-4">&quot;Environmentally responsible&quot;</p>
                            <p className="text-sm text-slate leading-relaxed">
                                Environmental Sustainability is important to us at Hinum. One of the best ways we can make a positive impact on the environment is to help our clients PC, Server and Peripherals — by offering products that consume less electricity. To that end, Hinum provides eco-friendly hard drives with PowerGreen technology for Hinum series computers.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100/60"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">
                                <span className="text-2xl">🛡️</span>
                            </div>
                            <h3 className="heading-md text-navy mb-2">My Hinum Backup Plan</h3>
                            <p className="text-saffron font-heading font-semibold text-sm mb-4">&quot;Protect your precious memories and important files&quot;</p>
                            <p className="text-sm text-slate leading-relaxed">
                                The most important things to protect are files you create yourself. Whether they are text documents, e-mail messages, pictures, music, videos, or saved games. If you made them you want to save them and keep them nearby. It&apos;s also helpful to backup the configuration settings for any program you use, along with critical backup windows data such as registry. Using Hinum backup plan, you are not even securing your data, also you are taking your experience of using desktop computers on an extent of trust.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Team — Board of Directors */}
            <section className="section-padding bg-offwhite" id="team">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="section-label justify-center">Our Core Team</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Board of <span className="gradient-text">Directors</span>
                        </h2>
                    </motion.div>

                    <div className="space-y-8 max-w-4xl mx-auto">
                        {boardOfDirectors.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/50"
                            >
                                <div className="flex flex-col sm:flex-row items-start gap-6">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan/20 to-saffron/20 flex items-center justify-center flex-shrink-0 ring-4 ring-white shadow-lg">
                                        <span className="text-2xl font-heading font-bold text-navy">
                                            {member.name.split(" ").filter(n => !["Mr.", "Mrs."].includes(n)).map(n => n[0]).join("")}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-bold text-navy text-xl">{member.name}</h3>
                                        <p className="text-sm text-saffron font-heading font-semibold mb-4">{member.role}</p>
                                        <p className="text-sm text-slate leading-relaxed">{member.bio}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Sales Contacts */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16"
                    >
                        <h3 className="heading-md text-navy text-center mb-8">Key Contacts</h3>
                        <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
                            {team.map((member, i) => (
                                <motion.div
                                    key={member.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 w-full sm:w-72 border border-gray-100/50 group"
                                >
                                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan/20 to-saffron/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 ring-4 ring-white shadow-lg">
                                        <span className="text-3xl font-heading font-bold text-navy">
                                            {member.name.split(" ").map((n) => n[0]).join("")}
                                        </span>
                                    </div>
                                    <h3 className="font-heading font-bold text-navy text-lg">{member.name}</h3>
                                    <p className="text-sm text-saffron font-heading font-semibold mb-4">{member.role}</p>
                                    <div className="space-y-2 pt-4 border-t border-gray-100/80">
                                        <a href={`tel:${member.phone}`} className="flex items-center justify-center gap-2 text-xs text-slate hover:text-cyan transition-colors group/link">
                                            <div className="w-7 h-7 rounded-lg bg-gray-50 group-hover/link:bg-cyan/10 flex items-center justify-center transition-colors">
                                                <Phone size={12} className="text-slate/50 group-hover/link:text-cyan" />
                                            </div>
                                            {member.phone}
                                        </a>
                                        <a href={`mailto:${member.email}`} className="flex items-center justify-center gap-2 text-xs text-slate hover:text-cyan transition-colors group/link">
                                            <div className="w-7 h-7 rounded-lg bg-gray-50 group-hover/link:bg-cyan/10 flex items-center justify-center transition-colors">
                                                <Mail size={12} className="text-slate/50 group-hover/link:text-cyan" />
                                            </div>
                                            {member.email}
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Certifications */}
            <section className="section-padding bg-white">
                <div className="container-max">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="section-label justify-center">Certifications</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Quality <span className="gradient-text">Standards</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Quality */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-gray-50/80 rounded-2xl p-7 hover:bg-gray-50 transition-colors border border-gray-100/50"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-11 h-11 rounded-xl bg-cyan/10 flex items-center justify-center">
                                    <ShieldCheck size={22} className="text-cyan" />
                                </div>
                                <h3 className="font-heading font-bold text-navy">Quality Certifications</h3>
                            </div>
                            <div className="space-y-2.5">
                                {certifications.quality.map((c) => (
                                    <div key={c.name} className="flex items-start gap-2.5 text-sm group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-cyan mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                                        <div>
                                            <span className="font-mono text-navy font-semibold text-xs">{c.name}</span>
                                            <span className="text-slate/70"> — {c.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Product */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-gray-50/80 rounded-2xl p-7 hover:bg-gray-50 transition-colors border border-gray-100/50"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-11 h-11 rounded-xl bg-saffron/10 flex items-center justify-center">
                                    <Award size={22} className="text-saffron" />
                                </div>
                                <h3 className="font-heading font-bold text-navy">Product Certifications</h3>
                            </div>
                            <div className="space-y-2.5">
                                {certifications.product.map((c) => (
                                    <div key={c.name} className="flex items-start gap-2.5 text-sm group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-saffron mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                                        <div>
                                            <span className="font-mono text-navy font-semibold text-xs">{c.name}</span>
                                            <span className="text-slate/70"> — {c.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Registrations */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-gray-50/80 rounded-2xl p-7 hover:bg-gray-50 transition-colors border border-gray-100/50"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-11 h-11 rounded-xl bg-cyan/10 flex items-center justify-center">
                                    <Building2 size={22} className="text-cyan" />
                                </div>
                                <h3 className="font-heading font-bold text-navy">Registrations</h3>
                            </div>
                            <div className="space-y-2.5">
                                {certifications.registrations.map((c) => (
                                    <div key={c.name} className="flex items-start gap-2.5 text-sm group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-cyan mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                                        <div>
                                            <span className="font-mono text-navy font-semibold text-xs">{c.name}</span>
                                            <span className="text-slate/70"> — {c.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
