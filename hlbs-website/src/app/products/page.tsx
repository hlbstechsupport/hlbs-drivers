"use client";
import { useState, useMemo } from "react";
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
    Download,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
    workstations: Cpu,
    desktops: Monitor,
    aio: MonitorSmartphone,
    minipc: HardDrive,
    kiosk: Tablet,
    servers: Server,
};

// Flatten products into variant-level cards
interface VariantCard {
    productSlug: string;
    productName: string;
    productImage?: string;
    productCategory: string;
    productCategorySlug: string;
    productTagline: string;
    productDescription: string;
    productFeatures: string[];

    variantId: string;
    variantName: string;
    variantProcessor: string;
    variantGraphics: string;
    variantMemory: string;
    variantStorage: string;
    variantPdfUrl?: string;
    totalVariants: number;
}

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    // Build flattened variant cards
    const variantCards: VariantCard[] = useMemo(() => {
        const cards: VariantCard[] = [];
        for (const product of products) {
            for (const variant of product.variants) {
                cards.push({
                    productSlug: product.slug,
                    productName: product.name,
                    productImage: product.image,
                    productCategory: product.category,
                    productCategorySlug: product.categorySlug,
                    productTagline: product.tagline,
                    productDescription: product.description,
                    productFeatures: product.features,

                    variantId: variant.id,
                    variantName: variant.name,
                    variantProcessor: variant.processor,
                    variantGraphics: variant.graphics,
                    variantMemory: variant.memory,
                    variantStorage: variant.storage,
                    variantPdfUrl: variant.pdfUrl,
                    totalVariants: product.variants.length,
                });
            }
        }
        return cards;
    }, []);

    // Category counts based on variant cards
    const categories = useMemo(() => [
        { slug: "all", name: "All Products", count: variantCards.length },
        { slug: "workstations", name: "Workstations", count: variantCards.filter(c => c.productCategorySlug === "workstations").length },
        { slug: "desktops", name: "Desktops", count: variantCards.filter(c => c.productCategorySlug === "desktops").length },
        { slug: "aio", name: "All-in-One", count: variantCards.filter(c => c.productCategorySlug === "aio").length },
        { slug: "minipc", name: "Mini PCs", count: variantCards.filter(c => c.productCategorySlug === "minipc").length },
        { slug: "kiosk", name: "KIOSK", count: variantCards.filter(c => c.productCategorySlug === "kiosk").length },
        { slug: "servers", name: "Servers", count: variantCards.filter(c => c.productCategorySlug === "servers").length },
    ], [variantCards]);

    const filtered = useMemo(() => {
        return variantCards.filter((card) => {
            const matchesCat = activeCategory === "all" || card.productCategorySlug === activeCategory;
            const query = searchQuery.toLowerCase();
            const matchesSearch =
                searchQuery === "" ||
                card.productName.toLowerCase().includes(query) ||
                card.variantName.toLowerCase().includes(query) ||
                card.productCategory.toLowerCase().includes(query) ||
                card.variantProcessor.toLowerCase().includes(query) ||
                card.variantGraphics.toLowerCase().includes(query);
            return matchesCat && matchesSearch;
        });
    }, [variantCards, activeCategory, searchQuery]);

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
                                {variantCards.length} Configurations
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
                                placeholder="Search products, processors, graphics..."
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
                        Showing <span className="font-semibold text-navy">{filtered.length}</span> configuration{filtered.length !== 1 ? "s" : ""}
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
                            {filtered.map((card, i) => {
                                const IconComp = categoryIcons[card.productCategorySlug] || Cpu;
                                return (
                                    <motion.a
                                        key={`${card.productSlug}-${card.variantId}`}
                                        href={`/product/${card.productSlug}?variant=${card.variantId}`}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.5) }}
                                        className="group relative bg-white rounded-2xl shadow-sm hover:shadow-card-hover hover:-translate-y-3 transition-all duration-500 overflow-hidden border border-gray-100/50"
                                    >
                                        {/* Product Image Area */}
                                        <div className={`relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden`}>
                                            <div className={`absolute inset-0 bg-gradient-to-br ${card.productCategorySlug === "workstations" || card.productCategorySlug === "aio" || card.productCategorySlug === "kiosk" ? "from-cyan/[0.03] to-transparent" : "from-saffron/[0.03] to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                            {card.productImage ? (
                                                <Image
                                                    src={card.productImage}
                                                    alt={card.productName}
                                                    width={180}
                                                    height={180}
                                                    className="object-contain h-40 w-auto group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <IconComp
                                                    size={80}
                                                    className="text-navy/[0.06] group-hover:text-navy/[0.12] group-hover:scale-110 transition-all duration-500"
                                                />
                                            )}

                                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-navy/90 backdrop-blur-sm text-cyan text-[10px] font-mono font-medium">
                                                {card.productCategory}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">
                                            <h3 className="text-base font-heading font-bold text-navy mb-1 group-hover:text-cyan transition-colors duration-300 leading-tight">
                                                {card.productName}
                                            </h3>
                                            <p className="text-xs text-saffron font-heading font-semibold mb-2 line-clamp-2 leading-snug min-h-[2rem]">
                                                {card.variantName}
                                            </p>

                                            {/* Compact specs */}
                                            <div className="space-y-1 mb-4">
                                                <div className="flex items-start gap-2 text-[11px] text-slate/80">
                                                    <Cpu size={12} className="text-cyan flex-shrink-0 mt-0.5" />
                                                    <span className="line-clamp-1">{card.variantProcessor}</span>
                                                </div>
                                                <div className="flex items-start gap-2 text-[11px] text-slate/80">
                                                    <Monitor size={12} className="text-cyan flex-shrink-0 mt-0.5" />
                                                    <span className="line-clamp-1">{card.variantGraphics}</span>
                                                </div>
                                                <div className="flex items-start gap-2 text-[11px] text-slate/80">
                                                    <HardDrive size={12} className="text-cyan flex-shrink-0 mt-0.5" />
                                                    <span className="line-clamp-1">{card.variantMemory}</span>
                                                </div>
                                            </div>

                                            {/* Footer */}
                                            <div className="flex items-center justify-between pt-3 border-t border-gray-100/80">
                                                {card.variantPdfUrl ? (
                                                    <span
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            window.open(card.variantPdfUrl, '_blank');
                                                        }}
                                                        className="flex items-center gap-1.5 text-[11px] font-medium text-saffron hover:text-saffron-dark transition-colors cursor-pointer"
                                                    >
                                                        <Download size={12} />
                                                        Download Spec
                                                    </span>
                                                ) : (
                                                    <span className="text-[11px] font-mono text-slate/40">
                                                        Spec sheet N/A
                                                    </span>
                                                )}
                                                <span className="flex items-center text-xs font-semibold text-cyan opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                                    View Details
                                                    <ArrowRight size={12} className="ml-1" />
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
