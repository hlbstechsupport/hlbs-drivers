"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    Monitor,
    Cpu,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    ArrowRight,
} from "lucide-react";

const categories = [
    {
        name: "Workstations",
        description: "High-performance computing for professionals. Intel Xeon & Core i9 powered.",
        icon: Cpu,
        href: "/products#workstations",
        models: "8 Configurations",
        image: "/images/products/workstation.jpg",
        gradient: "from-cyan/20 via-cyan/10 to-transparent",
        iconBg: "bg-cyan/15",
        iconColor: "text-cyan",
        hoverBorder: "group-hover:border-cyan/30",
        badge: "Best Seller",
        badgeColor: "bg-cta-gradient",
    },
    {
        name: "Desktops",
        description: "Business-class desktop solutions. Reliable, efficient, and affordable.",
        icon: Monitor,
        href: "/products#desktops",
        models: "CM44 Series",
        image: "/images/products/desktop.jpg",
        gradient: "from-saffron/15 via-saffron/5 to-transparent",
        iconBg: "bg-saffron/15",
        iconColor: "text-saffron",
        hoverBorder: "group-hover:border-saffron/30",
        badge: null,
        badgeColor: "",
    },
    {
        name: "All-in-One PCs",
        description: 'Space-saving AIO solutions with 23.8" displays. Perfect for modern offices.',
        icon: MonitorSmartphone,
        href: "/products#aio",
        models: "N24 Series",
        image: "/images/products/aio.jpg",
        gradient: "from-cyan/20 via-cyan/10 to-transparent",
        iconBg: "bg-cyan/15",
        iconColor: "text-cyan",
        hoverBorder: "group-hover:border-cyan/30",
        badge: "New",
        badgeColor: "bg-accent-gradient text-navy",
    },
    {
        name: "Mini PCs",
        description: "Compact yet powerful computing. Sleek design with full desktop power.",
        icon: HardDrive,
        href: "/products#minipc",
        models: "Daksh Series",
        image: "/images/products/minipc.jpg",
        gradient: "from-saffron/15 via-saffron/5 to-transparent",
        iconBg: "bg-saffron/15",
        iconColor: "text-saffron",
        hoverBorder: "group-hover:border-saffron/30",
        badge: null,
        badgeColor: "",
    },
    {
        name: "KIOSK",
        description: "Touch screen self-service kiosk solutions for banks, hospitals & government.",
        icon: Tablet,
        href: "/products#kiosk",
        models: "INFOK Series",
        image: "/images/products/kiosk.jpg",
        gradient: "from-cyan/20 via-cyan/10 to-transparent",
        iconBg: "bg-cyan/15",
        iconColor: "text-cyan",
        hoverBorder: "group-hover:border-cyan/30",
        badge: null,
        badgeColor: "",
    },
    {
        name: "Servers",
        description: "Enterprise-grade tower servers with Intel Xeon Gold processors.",
        icon: Server,
        href: "/products#servers",
        models: "CMX2000T",
        image: "/images/products/server.jpg",
        gradient: "from-saffron/15 via-saffron/5 to-transparent",
        iconBg: "bg-saffron/15",
        iconColor: "text-saffron",
        hoverBorder: "group-hover:border-saffron/30",
        badge: "Enterprise",
        badgeColor: "bg-navy text-cyan",
    },
];

export default function ProductCategories() {
    return (
        <section className="section-padding bg-offwhite relative">
            <div className="container-max">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <p className="section-label justify-center">Our Products</p>
                    <h2 className="heading-lg text-navy mb-4">
                        Computing Solutions for{" "}
                        <span className="gradient-text">Every Need</span>
                    </h2>
                    <p className="text-body max-w-2xl mx-auto">
                        From high-performance workstations to self-service kiosks, we
                        manufacture a complete range of IT hardware solutions designed and
                        built in India.
                    </p>
                </motion.div>

                {/* Product Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, i) => (
                        <motion.a
                            key={cat.name}
                            href={cat.href}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className={`group relative bg-white rounded-2xl p-8 border border-gray-100/80 ${cat.hoverBorder} hover:shadow-card-hover hover:-translate-y-3 transition-all duration-500 overflow-hidden`}
                        >
                            {/* Gradient background on hover */}
                            <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Badge */}
                            {cat.badge && (
                                <div className={`absolute top-5 right-5 px-3 py-1 rounded-full ${cat.badgeColor} text-xs font-bold shadow-sm`}>
                                    {cat.badge}
                                </div>
                            )}

                            <div className="relative z-10">
                                {/* Product Image */}
                                <div className="w-full h-40 mb-5 flex items-center justify-center">
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        width={160}
                                        height={160}
                                        className="object-contain h-36 w-auto group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-heading font-bold text-navy mb-2 group-hover:text-navy transition-colors">
                                    {cat.name}
                                </h3>
                                <p className="text-sm text-prose-muted mb-5 leading-relaxed">
                                    {cat.description}
                                </p>

                                {/* Footer */}
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono text-prose-muted/70 bg-gray-50 group-hover:bg-white/80 px-3 py-1.5 rounded-lg transition-colors">
                                        {cat.models}
                                    </span>
                                    <span className="flex items-center text-sm font-semibold text-cyan opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                        Explore
                                        <ArrowRight
                                            size={14}
                                            className="ml-1"
                                        />
                                    </span>
                                </div>
                            </div>

                            {/* Bottom accent line */}
                            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                        </motion.a>
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-14"
                >
                    <a
                        href="/products"
                        className="btn-primary text-base"
                    >
                        View All Products
                        <ArrowRight size={18} className="ml-2" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
