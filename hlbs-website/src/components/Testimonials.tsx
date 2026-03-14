"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        name: "Government of Madhya Pradesh",
        role: "E-Governance Project",
        text: "HLBS Tech has been our trusted partner for deploying self-service kiosks across government offices. Their reliability and after-sales support is exceptional.",
        rating: 5,
        initial: "G",
        color: "bg-cyan/20 text-cyan",
    },
    {
        name: "Leading University",
        role: "Computer Lab Setup",
        text: "We equipped 10 computer labs with HLBS desktops and AIO PCs. The quality is on par with international brands, at a much better price point.",
        rating: 5,
        initial: "L",
        color: "bg-saffron/20 text-saffron",
    },
    {
        name: "Banking Institution",
        role: "Branch Automation",
        text: "The HLBS KIOSK systems have transformed our customer service operations. Fast deployment, excellent build quality, and outstanding warranty support.",
        rating: 5,
        initial: "B",
        color: "bg-cyan/20 text-cyan",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className="section-padding bg-white relative overflow-hidden">
            {/* Subtle background */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/[0.03] rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-saffron/[0.02] rounded-full blur-3xl" />
            </div>

            <div className="container-max relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="section-label justify-center">Testimonials</p>
                    <h2 className="heading-lg text-navy mb-4">
                        What Our Clients{" "}
                        <span className="gradient-text">Say</span>
                    </h2>
                    <p className="text-body max-w-2xl mx-auto">
                        Trusted by 5000+ organizations across India, from government
                        agencies to educational institutions.
                    </p>
                </motion.div>

                {/* Desktop: Show all cards */}
                <div className="hidden md:grid md:grid-cols-3 gap-6">
                    {testimonials.map((test, i) => (
                        <motion.div
                            key={test.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="relative bg-gray-50/80 rounded-2xl p-8 hover:shadow-xl hover:bg-white transition-all duration-500 group border border-gray-100/50"
                        >
                            {/* Quote icon */}
                            <div className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-navy flex items-center justify-center shadow-lg">
                                <Quote size={14} className="text-cyan" />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-5 pt-2">
                                {Array.from({ length: test.rating }).map((_, j) => (
                                    <Star
                                        key={j}
                                        size={15}
                                        className="text-saffron fill-saffron"
                                    />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-sm text-prose-secondary leading-relaxed mb-6 italic">
                                &ldquo;{test.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-5 border-t border-gray-200/50">
                                <div className={`w-11 h-11 rounded-full ${test.color} flex items-center justify-center ring-2 ring-white`}>
                                    <span className="text-sm font-heading font-bold">
                                        {test.initial}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-heading font-semibold text-navy">
                                        {test.name}
                                    </p>
                                    <p className="text-xs text-prose-muted">{test.role}</p>
                                </div>
                            </div>

                            {/* Bottom accent */}
                            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 rounded-b-2xl" />
                        </motion.div>
                    ))}
                </div>

                {/* Mobile: Carousel */}
                <div className="md:hidden relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.3 }}
                            className="relative bg-gray-50/80 rounded-2xl p-8 border border-gray-100/50"
                        >
                            <div className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-navy flex items-center justify-center shadow-lg">
                                <Quote size={14} className="text-cyan" />
                            </div>

                            <div className="flex gap-1 mb-5 pt-2">
                                {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                                    <Star key={j} size={15} className="text-saffron fill-saffron" />
                                ))}
                            </div>

                            <p className="text-sm text-prose-secondary leading-relaxed mb-6 italic">
                                &ldquo;{testimonials[current].text}&rdquo;
                            </p>

                            <div className="flex items-center gap-3 pt-5 border-t border-gray-200/50">
                                <div className={`w-11 h-11 rounded-full ${testimonials[current].color} flex items-center justify-center ring-2 ring-white`}>
                                    <span className="text-sm font-heading font-bold">{testimonials[current].initial}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-heading font-semibold text-navy">{testimonials[current].name}</p>
                                    <p className="text-xs text-prose-muted">{testimonials[current].role}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Mobile Navigation */}
                    <div className="flex items-center justify-between mt-6">
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`transition-all duration-300 rounded-full ${i === current ? "w-8 h-2.5 bg-cyan" : "w-2.5 h-2.5 bg-gray-300"
                                        }`}
                                />
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                                className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <button
                                onClick={next}
                                className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
