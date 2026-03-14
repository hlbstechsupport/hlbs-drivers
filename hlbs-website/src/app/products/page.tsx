"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { products } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ArrowRight,
    Cpu,
    Monitor,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    Search,
    SlidersHorizontal,
    Package,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
    workstations: Cpu,
    desktops: Monitor,
    aio: MonitorSmartphone,
    minipc: HardDrive,
    kiosk: Tablet,
    servers: Server,
};



const categories = [
    { slug: "all", name: "All Products", count: products.length },
    { slug: "workstations", name: "Workstations", count: products.filter(p => p.categorySlug === "workstations").length },
    { slug: "desktops", name: "Desktops", count: products.filter(p => p.categorySlug === "desktops").length },
    { slug: "aio", name: "All-in-One", count: products.filter(p => p.categorySlug === "aio").length },
    { slug: "minipc", name: "Mini PCs", count: products.filter(p => p.categorySlug === "minipc").length },
    { slug: "kiosk", name: "KIOSK", count: products.filter(p => p.categorySlug === "kiosk").length },
    { slug: "servers", name: "Servers", count: products.filter(p => p.categorySlug === "servers").length },
];

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const filtered = products.filter((p) => {
        const matchesCat = activeCategory === "all" || p.categorySlug === activeCategory;
        const matchesSearch =
            searchQuery === "" ||
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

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
                    <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 12, repeat: Infinity }}
                        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-saffron/[0.03] rounded-full blur-3xl"
                    />
                </div>
                <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <p className="section-label justify-center">Our Products</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Computing Solutions for{" "}
                            <span className="gradient-text">Every Need</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto mb-8">
                            From high-performance workstations to enterprise servers —
                            everything designed and manufactured in India.
                        </p>
                        <div className="flex items-center justify-center gap-6 text-sm text-slate-light/60">
                            <span className="flex items-center gap-2">
                                <Package size={16} className="text-cyan" />
                                {products.length} Products
                            </span>
                            <span className="flex items-center gap-2">
                                <SlidersHorizontal size={16} className="text-saffron" />
                                6 Categories
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* Wave bottom */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Filters + Grid */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Search + Filters */}
                    <div className="flex flex-col lg:flex-row gap-6 mb-10">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/50" />
                            <input
                                type="text"
                                placeholder="Search products, categories..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm shadow-sm"
                            />
                        </div>

                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat.slug}
                                    onClick={() => setActiveCategory(cat.slug)}
                                    className={`px-4 py-2.5 rounded-xl text-sm font-heading font-medium transition-all duration-300 flex items-center gap-2 ${activeCategory === cat.slug
                                        ? "bg-navy text-cyan shadow-lg shadow-navy/20 border border-cyan/20"
                                        : "bg-white text-slate hover:bg-gray-50 hover:text-navy border border-gray-100/80 shadow-sm"
                                        }`}
                                >
                                    {cat.name}
                                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeCategory === cat.slug ? "bg-cyan/20 text-cyan" : "bg-gray-100 text-slate/60"
                                        }`}>
                                        {cat.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Results count */}
                    <p className="text-sm text-slate mb-6">
                        Showing <span className="font-semibold text-navy">{filtered.length}</span> product{filtered.length !== 1 ? "s" : ""}
                        {activeCategory !== "all" && <span> in <span className="text-cyan font-medium">{categories.find(c => c.slug === activeCategory)?.name}</span></span>}
                    </p>

                    {/* Product Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory + searchQuery}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filtered.map((product, i) => {
                                const IconComp = categoryIcons[product.categorySlug] || Cpu;
                                return (
                                    <motion.a
                                        key={product.slug}
                                        href={`/product/${product.slug}`}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: i * 0.06 }}
                                        className="group relative bg-white rounded-2xl shadow-sm hover:shadow-card-hover hover:-translate-y-3 transition-all duration-500 overflow-hidden border border-gray-100/50"
                                    >
                                        {/* Product Image Area */}
                                        <div className={`relative h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden`}>
                                            <div className={`absolute inset-0 bg-gradient-to-br ${product.categorySlug === "workstations" || product.categorySlug === "aio" || product.categorySlug === "kiosk" ? "from-cyan/[0.03] to-transparent" : "from-saffron/[0.03] to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                            {product.image ? (
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    width={200}
                                                    height={200}
                                                    className="object-contain h-44 w-auto group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <IconComp
                                                    size={90}
                                                    className="text-navy/[0.06] group-hover:text-navy/[0.12] group-hover:scale-110 transition-all duration-500"
                                                />
                                            )}
                                            {product.badge && (
                                                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-cta-gradient text-white text-xs font-bold shadow-md">
                                                    {product.badge}
                                                </div>
                                            )}
                                            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-navy/90 backdrop-blur-sm text-cyan text-xs font-mono font-medium">
                                                {product.category}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            <h3 className="text-lg font-heading font-bold text-navy mb-1 group-hover:text-cyan transition-colors duration-300">
                                                {product.name}
                                            </h3>
                                            <p className="text-xs text-saffron font-heading font-semibold mb-3">
                                                {product.tagline}
                                            </p>
                                            <p className="text-sm text-slate leading-relaxed mb-5 line-clamp-2">
                                                {product.description}
                                            </p>

                                            {/* Features preview */}
                                            <div className="flex flex-wrap gap-1.5 mb-5">
                                                {product.features.slice(0, 2).map((f) => (
                                                    <span key={f} className="text-[10px] px-2.5 py-1 bg-gray-50 text-slate/70 rounded-lg border border-gray-100">
                                                        {f.split(":")[0].substring(0, 30)}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Variants count */}
                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100/80">
                                                <span className="text-xs font-mono text-slate/50 bg-gray-50 px-3 py-1.5 rounded-lg">
                                                    {product.variants.length} variant{product.variants.length > 1 ? "s" : ""}
                                                </span>
                                                <span className="flex items-center text-sm font-semibold text-cyan opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                                    View Details
                                                    <ArrowRight size={14} className="ml-1" />
                                                </span>
                                            </div>
                                        </div>

                                        {/* Bottom accent */}
                                        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                                    </motion.a>
                                );
                            })}
                        </motion.div>
                    </AnimatePresence>

                    {filtered.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gray-100 flex items-center justify-center">
                                <Search size={30} className="text-slate/30" />
                            </div>
                            <p className="text-slate text-lg font-heading mb-4">No products found matching your criteria.</p>
                            <button
                                onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                                className="btn-primary text-sm"
                            >
                                Clear Filters
                            </button>
                        </motion.div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
