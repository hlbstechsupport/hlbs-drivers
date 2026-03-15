"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
    Menu,
    X,
    ChevronDown,
    Phone,
    Mail,
    Search,
    ArrowRight,
    Cpu,
    Monitor,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    GraduationCap,
    Building2,
    HeartPulse,
    Landmark,
    Shield,
    ClipboardList,
    Wrench,
    Stethoscope,
    Download,
    BadgeCheck,
    Terminal,
    RotateCcw,
} from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    {
        name: "About Us",
        href: "/about",
        dropdown: [
            { name: "Company Profile", href: "/about", icon: Building2, desc: "Our story since 2004" },
            { name: "Core Team", href: "/about#team", icon: null, desc: "Leadership & management" },
            { name: "Our Brand", href: "/about#brand", icon: null, desc: "Hinum brand & technology" },
            { name: "Projects", href: "/projects", icon: null, desc: "Key deployments" },
            { name: "Certifications", href: "/certifications", icon: Shield, desc: "ISO, BIS, CE & more" },
            { name: "ISV Certifications", href: "/isv-certifications", icon: null, desc: "Software vendor certifications" },
        ],
    },
    {
        name: "Products",
        href: "/products",
        dropdown: [
            { name: "Workstations", href: "/products#workstations", icon: Cpu, desc: "CMW-1000T Series" },
            { name: "Desktops", href: "/products#desktops", icon: Monitor, desc: "CM44 Series" },
            { name: "All-in-One PCs", href: "/products#aio", icon: MonitorSmartphone, desc: "N24 Series" },
            { name: "Mini PCs", href: "/products#minipc", icon: HardDrive, desc: "Daksh Series" },
            { name: "KIOSK", href: "/products#kiosk", icon: Tablet, desc: "INFOK Series" },
            { name: "Servers", href: "/products#servers", icon: Server, desc: "CMX2000T" },
        ],
    },
    {
        name: "Solutions",
        href: "/solutions",
        dropdown: [
            { name: "Education", href: "/solutions#education", icon: GraduationCap, desc: "Smart classrooms & labs" },
            { name: "Government", href: "/solutions#government", icon: Building2, desc: "E-Governance & Digital India" },
            { name: "Healthcare", href: "/solutions#healthcare", icon: HeartPulse, desc: "Hospital IT systems" },
            { name: "Banking", href: "/solutions#banking", icon: Landmark, desc: "Branch automation" },
            { name: "Defense", href: "/solutions#defense", icon: Shield, desc: "Secure computing" },
        ],
    },
    { name: "Insights", href: "/blog" },
    {
        name: "Support",
        href: "/support",
        dropdown: [
            { name: "Complaint Register", href: "/support/complaint-register", icon: ClipboardList, desc: "Register & track complaints" },
            { name: "Services & Warranty", href: "/support/services-warranty", icon: Wrench, desc: "Warranty policy & service info" },
            { name: "Online Diagnostic Tool", href: "/support/online-diagnostic-tool", icon: Stethoscope, desc: "Troubleshoot product issues" },
            { name: "Drivers", href: "/support/drivers", icon: Download, desc: "Download latest drivers" },
            { name: "Windows Certification", href: "/support/windows-certification", icon: BadgeCheck, desc: "Windows compatibility info" },
            { name: "Linux Certifications", href: "/support/linux-certifications", icon: Terminal, desc: "Linux compatibility details" },
            { name: "Recovery Image", href: "/support/recovery-image", icon: RotateCcw, desc: "Download recovery images" },
        ],
    },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [searchOpen, setSearchOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Scroll Progress Bar */}
            <div
                className="scroll-progress"
                style={{ width: `${scrollProgress}%` }}
            />

            {/* Top Bar */}
            <div className="bg-navy-dark text-slate-light text-xs py-2.5 px-4 hidden lg:block border-b border-white/5">
                <div className="container-max flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <a
                            href="tel:18008898244"
                            className="flex items-center gap-2 hover:text-cyan transition-colors duration-300"
                        >
                            <div className="w-5 h-5 rounded-full bg-cyan/10 flex items-center justify-center">
                                <Phone size={10} className="text-cyan" />
                            </div>
                            Toll Free: 1800 889 8244
                        </a>
                        <a
                            href="mailto:sales@hlbstech.com"
                            className="flex items-center gap-2 hover:text-cyan transition-colors duration-300"
                        >
                            <div className="w-5 h-5 rounded-full bg-cyan/10 flex items-center justify-center">
                                <Mail size={10} className="text-cyan" />
                            </div>
                            sales@hlbstech.com
                        </a>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5 text-cyan/80">
                            🇮🇳 <span className="font-semibold">Made in India</span>
                        </span>
                        <span className="text-white/20">|</span>
                        <span className="text-slate/70">Since 2004</span>
                        <span className="text-white/20">|</span>
                        <span className="text-slate/70">GSTIN: 23AABCH5020R1ZL</span>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <motion.nav
                className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled
                    ? "bg-navy/95 backdrop-blur-2xl shadow-2xl shadow-navy/60 py-2.5"
                    : "bg-navy/80 backdrop-blur-md py-4"
                    }`}
            >
                <div className="container-max flex items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3 group">
                        <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm group-hover:shadow-md transition-all duration-300">
                            <Image
                                src="/images/logo/new-hlbs-logo.png"
                                alt="HLBS Tech Logo"
                                width={140}
                                height={50}
                                className="group-hover:scale-105 transition-transform duration-300"
                                priority
                            />
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() =>
                                    link.dropdown && setActiveDropdown(link.name)
                                }
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <a
                                    href={link.href}
                                    className={`flex items-center gap-1 px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg ${activeDropdown === link.name
                                        ? "text-cyan bg-white/5"
                                        : "text-slate-light hover:text-cyan hover:bg-white/5"
                                        }`}
                                >
                                    {link.name}
                                    {link.dropdown && (
                                        <ChevronDown
                                            size={14}
                                            className={`transition-transform duration-300 ${activeDropdown === link.name ? "rotate-180" : ""
                                                }`}
                                        />
                                    )}
                                </a>

                                {/* Mega Dropdown */}
                                <AnimatePresence>
                                    {link.dropdown && activeDropdown === link.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 12, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 12, scale: 0.97 }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                            className="absolute top-full left-0 mt-2 w-72 bg-[#0f1729] backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl shadow-navy/50 overflow-hidden"
                                        >
                                            <div className="p-2">
                                                {link.dropdown.map((item) => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <a
                                                            key={item.name}
                                                            href={item.href}
                                                            className="flex items-center gap-3 px-4 py-3 text-sm rounded-xl text-slate-light hover:text-cyan hover:bg-white/5 transition-all duration-200 group"
                                                        >
                                                            {Icon && (
                                                                <div className="w-9 h-9 rounded-lg bg-white/5 group-hover:bg-cyan/10 flex items-center justify-center transition-colors">
                                                                    <Icon size={16} className="text-slate group-hover:text-cyan transition-colors" />
                                                                </div>
                                                            )}
                                                            {!Icon && (
                                                                <div className="w-9 h-9 rounded-lg bg-white/5 group-hover:bg-cyan/10 flex items-center justify-center transition-colors">
                                                                    <ArrowRight size={14} className="text-slate/50 group-hover:text-cyan transition-colors" />
                                                                </div>
                                                            )}
                                                            <div>
                                                                <p className="font-semibold text-sm text-white/90">{item.name}</p>
                                                                {item.desc && (
                                                                    <p className="text-[11px] text-slate-light/80 mt-0.5 font-medium">{item.desc}</p>
                                                                )}
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                            {/* Dropdown footer */}
                                            <div className="border-t border-white/5 px-4 py-3">
                                                <a href={link.href} className="text-xs text-cyan/70 hover:text-cyan flex items-center gap-1 transition-colors">
                                                    View all {link.name.toLowerCase()} <ArrowRight size={12} />
                                                </a>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center gap-3">
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2.5 text-slate-light hover:text-cyan transition-colors rounded-xl hover:bg-white/5"
                        >
                            <Search size={18} />
                        </button>
                        <a href="/contact" className="btn-primary text-sm !px-6 !py-2.5 !rounded-xl">
                            Contact Sales
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="lg:hidden p-2 text-white hover:text-cyan transition-colors rounded-xl hover:bg-white/5"
                    >
                        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Search Overlay */}
                <AnimatePresence>
                    {searchOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-white/5 overflow-hidden"
                        >
                            <div className="container-max px-4 sm:px-6 lg:px-8 py-4">
                                <div className="relative max-w-2xl mx-auto">
                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/50" />
                                    <input
                                        type="text"
                                        placeholder="Search products, solutions, downloads..."
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm"
                                        autoFocus
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-navy-light/98 backdrop-blur-2xl border-t border-white/10 overflow-hidden"
                        >
                            <div className="container-max py-4 px-4 space-y-1">
                                {navLinks.map((link) => (
                                    <div key={link.name}>
                                        <a
                                            href={link.href}
                                            className="block px-4 py-3 text-white hover:text-cyan transition-colors rounded-xl hover:bg-white/5 font-medium"
                                            onClick={() => setIsMobileOpen(false)}
                                        >
                                            {link.name}
                                        </a>
                                        {link.dropdown && (
                                            <div className="pl-6 space-y-0.5 mb-2">
                                                {link.dropdown.map((item) => (
                                                    <a
                                                        key={item.name}
                                                        href={item.href}
                                                        className="block px-4 py-2.5 text-sm text-slate-light hover:text-cyan transition-colors rounded-lg hover:bg-white/5"
                                                        onClick={() => setIsMobileOpen(false)}
                                                    >
                                                        {item.name}
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <div className="pt-4 px-4 space-y-3">
                                    <a href="tel:18008898244" className="flex items-center gap-2 text-sm text-slate-light hover:text-cyan transition-colors">
                                        <Phone size={14} className="text-cyan" /> 1800 889 8244
                                    </a>
                                    <a
                                        href="/contact"
                                        className="btn-primary w-full text-center text-sm"
                                    >
                                        Contact Sales
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </>
    );
}
