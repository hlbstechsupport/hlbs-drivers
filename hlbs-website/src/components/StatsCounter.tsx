"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Users, CheckCircle } from "lucide-react";

const stats = [
    {
        number: 20,
        suffix: "+",
        label: "Years of Excellence",
        icon: Award,
        color: "text-cyan",
        bgColor: "bg-cyan/10",
        borderColor: "border-cyan/20",
        glowColor: "shadow-cyan/10",
    },
    {
        number: 5000,
        suffix: "+",
        label: "Clients Nationwide",
        icon: Users,
        color: "text-saffron",
        bgColor: "bg-saffron/10",
        borderColor: "border-saffron/20",
        glowColor: "shadow-saffron/10",
    },
    {
        number: 100,
        suffix: "%",
        label: "Made in India",
        icon: CheckCircle,
        color: "text-cyan",
        bgColor: "bg-cyan/10",
        borderColor: "border-cyan/20",
        glowColor: "shadow-cyan/10",
    },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(timer);
    }, [isInView, target]);

    return (
        <span ref={ref} className="tabular-nums">
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

export default function StatsCounter() {
    return (
        <section className="relative py-20 lg:py-24 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-light to-navy" />
            <div className="absolute inset-0 mesh-bg" />

            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: `linear-gradient(rgba(100, 255, 218, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.5) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.12 }}
                            className={`relative text-center p-8 lg:p-10 rounded-2xl bg-white/[0.03] backdrop-blur-sm border ${stat.borderColor} hover:bg-white/[0.06] transition-all duration-500 group`}
                        >
                            {/* Glow effect on hover */}
                            <div className={`absolute inset-0 rounded-2xl shadow-lg ${stat.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div
                                    className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <stat.icon className={`${stat.color}`} size={30} />
                                </div>
                                <div className={`text-4xl lg:text-5xl font-heading font-bold ${stat.color} mb-2`}>
                                    <CountUp target={stat.number} suffix={stat.suffix} />
                                </div>
                                <p className="text-sm text-slate-light/70 font-medium tracking-wide">
                                    {stat.label}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
