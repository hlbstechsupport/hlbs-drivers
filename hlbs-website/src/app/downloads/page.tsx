"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { downloads } from "@/lib/data";
import { Download, FileText, Search, FileCheck } from "lucide-react";

const categoryFilters = ["All", "Workstation", "Server", "Desktop", "AIO"];

export default function DownloadsPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filtered = downloads.filter((d) => {
        const matchesCat = activeFilter === "All" || d.category === activeFilter;
        const matchesSearch =
            searchQuery === "" ||
            d.name.toLowerCase().includes(searchQuery.toLowerCase());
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
                </div>
                <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <p className="section-label justify-center">Resources</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Downloads & <span className="gradient-text">Datasheets</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Download product datasheets, technical specifications, and
                            brochures for all HLBS products.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Downloads Grid */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-10">
                        <div className="relative flex-1 max-w-md">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/50"
                            />
                            <input
                                type="text"
                                placeholder="Search datasheets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm shadow-sm"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {categoryFilters.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveFilter(cat)}
                                    className={`px-4 py-2.5 rounded-xl text-sm font-heading font-medium transition-all duration-300 ${activeFilter === cat
                                        ? "bg-navy text-cyan shadow-lg shadow-navy/20 border border-cyan/20"
                                        : "bg-white text-slate hover:bg-gray-50 hover:text-navy border border-gray-100/80 shadow-sm"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <p className="text-sm text-slate mb-6">
                        Showing <span className="font-semibold text-navy">{filtered.length}</span> download{filtered.length !== 1 ? "s" : ""}
                    </p>

                    {/* Results */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFilter + searchQuery}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-3"
                        >
                            {filtered.map((dl, i) => (
                                <motion.a
                                    key={dl.name}
                                    href={dl.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                    className="flex items-center justify-between p-5 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group border border-gray-100/50"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-saffron/10 flex items-center justify-center group-hover:bg-saffron/20 group-hover:scale-105 transition-all">
                                            <FileText size={24} className="text-saffron" />
                                        </div>
                                        <div>
                                            <p className="font-heading font-bold text-navy text-sm group-hover:text-cyan transition-colors">
                                                {dl.name}
                                            </p>
                                            <p className="text-xs text-slate mt-1 flex items-center gap-2">
                                                <span className="flex items-center gap-1"><FileCheck size={10} /> PDF Datasheet</span>
                                                <span className="w-1 h-1 bg-slate/30 rounded-full" />
                                                <span>{dl.category}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-50 group-hover:bg-cyan/10 transition-colors border border-gray-100/50">
                                        <Download size={16} className="text-slate group-hover:text-cyan transition-colors" />
                                        <span className="text-sm font-heading font-medium text-slate group-hover:text-cyan hidden sm:block transition-colors">
                                            Download
                                        </span>
                                    </div>
                                </motion.a>
                            ))}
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
                            <p className="text-slate text-lg font-heading mb-4">No datasheets found.</p>
                            <button
                                onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}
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
