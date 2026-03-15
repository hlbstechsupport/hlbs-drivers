"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const awards = [
    "National Productivity & Innovation Award 2014",
    "National Productivity & Innovation Award 2015",
    "Indian Achievers Award",
];

const awardImages = [
    {
        src: "/images/awards/achievers-award.jpg",
        alt: "Indian Achievers Award",
    },
    {
        src: "/images/awards/national-award-sm.jpg",
        alt: "National Productivity Award 2014",
    },
    {
        src: "/images/awards/national-award-2015-sm.jpg",
        alt: "National Productivity Award 2015",
    },
];

export default function Awards() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % awardImages.length);
    }, []);

    const prev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + awardImages.length) % awardImages.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 4000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className="section-padding bg-offwhite">
            <div className="container-max">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Award Image Carousel */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative rounded-2xl overflow-hidden shadow-xl bg-white"
                    >
                        <div className="relative aspect-[3/2]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={awardImages[currentIndex].src}
                                        alt={awardImages[currentIndex].alt}
                                        fill
                                        className="object-cover"
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Navigation arrows */}
                            <button
                                onClick={prev}
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-colors z-10"
                                aria-label="Previous award"
                            >
                                <ChevronLeft size={20} className="text-navy" />
                            </button>
                            <button
                                onClick={next}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-colors z-10"
                                aria-label="Next award"
                            >
                                <ChevronRight size={20} className="text-navy" />
                            </button>

                            {/* Dots indicator */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                {awardImages.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentIndex(i)}
                                        className={`h-2.5 rounded-full transition-all duration-300 ${
                                            i === currentIndex
                                                ? "bg-saffron w-8"
                                                : "bg-white/70 w-2.5 hover:bg-white"
                                        }`}
                                        aria-label={`Go to award ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Award Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="section-label">Recognition</p>
                        <h2 className="heading-lg text-navy mb-8">
                            Awards & <span className="gradient-text">Achievements</span>
                        </h2>

                        <div className="space-y-4">
                            {awards.map((award, i) => (
                                <motion.div
                                    key={award}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border cursor-pointer ${
                                        i === currentIndex
                                            ? "border-saffron/40 shadow-saffron/10 ring-1 ring-saffron/20"
                                            : "border-gray-100/50"
                                    }`}
                                    onClick={() => setCurrentIndex(i)}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                                        i === currentIndex ? "bg-saffron/20" : "bg-saffron/10"
                                    }`}>
                                        <Trophy size={24} className="text-saffron" />
                                    </div>
                                    <p className="font-heading font-bold text-navy">{award}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
