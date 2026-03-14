"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const slides = [
    {
        title: "Technologies for",
        highlight: "Tomorrow",
        subtitle: "Designing. Manufacturing. Innovating. Since 2004.",
        description: "World-class Workstations, Desktops, All-in-One PCs, Servers & KIOSK solutions — proudly Made in India.",
        cta: { text: "Explore Products", href: "/products" },
        ctaSecondary: { text: "Contact Sales", href: "/contact" },
        accent: "cyan",
        image: "/images/Homepage/slides-hlbs-Hinum-AiO.jpg",
    },
    {
        title: "High-Performance",
        highlight: "Workstations",
        subtitle: "CMW-1000T Series • Intel Xeon & Core Ultra",
        description: "From Intel Core i7 to Xeon W9-3475X — workstations engineered for engineering, design, and scientific computing.",
        cta: { text: "View Workstations", href: "/products#workstations" },
        ctaSecondary: { text: "Download Datasheet", href: "/downloads" },
        accent: "saffron",
        image: "/images/Homepage/slides-hlbs-Hinum-Laptop.jpg",
    },
    {
        title: "Enterprise-Grade",
        highlight: "Servers",
        subtitle: "CMX2000T • Intel Xeon Gold Powered",
        description: "Reliable tower servers with ECC memory, secure boot, and remote management for your mission-critical infrastructure.",
        cta: { text: "View Servers", href: "/products#servers" },
        ctaSecondary: { text: "Get a Quote", href: "/contact" },
        accent: "cyan",
        image: "/images/Homepage/slides-hlbs-Hinum-Lectern.jpg",
    },
    {
        title: "Trusted by",
        highlight: "5000+ Clients",
        subtitle: "Government • Education • Healthcare • Banking • Defense",
        description: "Empowering India's digital transformation with ISO-certified, Made-in-India computing solutions across all sectors.",
        cta: { text: "Our Solutions", href: "/solutions" },
        ctaSecondary: { text: "About HLBS", href: "/about" },
        accent: "saffron",
        image: "/images/Homepage/slides-hlbs-Hinum-MiniPC.jpg",
    },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1);

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, []);

    const prevSlide = useCallback(() => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const slide = slides[currentSlide];

    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 80 : -80,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -80 : 80,
            opacity: 0,
        }),
    };

    return (
        <section className="relative min-h-[92vh] bg-hero-gradient overflow-hidden flex items-center">
            {/* Animated mesh background */}
            <div className="absolute inset-0 mesh-bg" />
            <div className="absolute inset-0 particles-bg" />

            {/* Animated gradient orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-cyan/[0.04] blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, -20, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-saffron/[0.03] blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-cyan/[0.02] blur-3xl"
                />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `linear-gradient(rgba(100, 255, 218, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.3) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px'
                }}
            />

            <div className="container-max w-full relative z-10 px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[70vh]">
                    {/* Left Content - Animated Slide */}
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={currentSlide}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className={`h-px w-10 ${slide.accent === "cyan" ? "bg-cyan" : "bg-saffron"}`} />
                                <span className="text-sm uppercase tracking-[0.2em] font-heading font-semibold text-cyan">
                                    {slide.subtitle}
                                </span>
                            </div>

                            <h1 className="heading-xl text-white mb-6 text-shadow">
                                {slide.title}
                                <br />
                                <span className={slide.accent === "cyan" ? "gradient-text" : "gradient-text-saffron"}>
                                    {slide.highlight}
                                </span>
                            </h1>

                            <p className="text-lg lg:text-xl text-slate-light max-w-xl mb-10 leading-relaxed">
                                {slide.description}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-14">
                                <a href={slide.cta.href} className="btn-primary group text-base">
                                    {slide.cta.text}
                                    <ArrowRight
                                        size={18}
                                        className="ml-2 group-hover:translate-x-1 transition-transform"
                                    />
                                </a>
                                <a href={slide.ctaSecondary.href} className="btn-secondary">
                                    {slide.ctaSecondary.text}
                                </a>
                            </div>

                            {/* Mini stats row */}
                            <div className="flex gap-10 lg:gap-14">
                                {[
                                    { number: "20+", label: "Years" },
                                    { number: "5000+", label: "Clients" },
                                    { number: "50+", label: "Models" },
                                    { number: "100%", label: "Made in India" },
                                ].map((stat) => (
                                    <div key={stat.label} className="group">
                                        <p className="text-2xl lg:text-3xl font-heading font-bold text-cyan group-hover:text-cyan-light transition-colors">
                                            {stat.number}
                                        </p>
                                        <p className="text-xs text-slate/70 uppercase tracking-wider mt-1">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Right - Actual Product Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="hidden lg:block relative"
                    >
                        <div className="relative animate-float">
                            <div className="relative w-full aspect-square max-w-lg mx-auto">
                                {/* Glow base */}
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-cyan/15 blur-3xl rounded-full" />

                                {/* Product Image */}
                                <AnimatePresence mode="wait" custom={direction}>
                                    <motion.div
                                        key={currentSlide}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ duration: 0.6, ease: "easeInOut" }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <Image
                                            src={slide.image}
                                            alt={`${slide.title} ${slide.highlight}`}
                                            width={480}
                                            height={480}
                                            className="object-contain drop-shadow-2xl"
                                            priority
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Floating badges */}
                                <motion.div
                                    animate={{ y: [-8, 8, -8] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-6 right-0 glass-card-strong px-4 py-2.5 flex items-center gap-2"
                                >
                                    <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center text-xs">✓</div>
                                    <span className="text-xs text-slate-light font-medium">ISO Certified</span>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [8, -8, 8] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-20 -left-4 glass-card-strong px-4 py-2.5 flex items-center gap-2"
                                >
                                    <div className="w-7 h-7 rounded-lg bg-saffron/20 flex items-center justify-center text-xs">🇮🇳</div>
                                    <span className="text-xs text-slate-light font-medium">Made in India</span>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [-5, 10, -5] }}
                                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/2 -left-8 glass-card-strong px-4 py-2.5"
                                >
                                    <span className="text-xs text-cyan font-mono font-medium">Intel® Xeon®</span>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [5, -10, 5] }}
                                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-32 right-4 glass-card-strong px-4 py-2.5"
                                >
                                    <span className="text-xs text-saffron font-mono font-medium">NVIDIA® RTX™</span>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Slide Navigation */}
                <div className="flex items-center justify-between mt-8 lg:mt-0 lg:absolute lg:bottom-12 lg:left-0 lg:right-0 lg:px-8">
                    <div className="container-max flex items-center justify-between w-full">
                        {/* Dots */}
                        <div className="flex items-center gap-3">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setDirection(i > currentSlide ? 1 : -1);
                                        setCurrentSlide(i);
                                    }}
                                    className={`transition-all duration-500 rounded-full ${i === currentSlide
                                        ? "w-10 h-2.5 bg-cyan"
                                        : "w-2.5 h-2.5 bg-white/25 hover:bg-white/40"
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Arrow Buttons */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={prevSlide}
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyan hover:bg-white/10 hover:border-cyan/30 transition-all duration-300"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyan hover:bg-white/10 hover:border-cyan/30 transition-all duration-300"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                </svg>
            </div>
        </section>
    );
}
