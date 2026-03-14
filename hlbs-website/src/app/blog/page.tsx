"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Calendar,
    User,
    ArrowRight,
    Newspaper,
    TrendingUp,
} from "lucide-react";

const posts = [
    {
        title: "The Future of IT Manufacturing in India",
        date: "Feb 15, 2025",
        author: "Admin",
        category: "Industry",
        excerpt: "Exploring the growth of semi-conductor and hardware manufacturing under the Make in India initiative.",
    },
    {
        title: "HLBS Launches New CMW-1000T Workstation Series",
        date: "Jan 28, 2025",
        author: "Product Team",
        category: "Product Launch",
        excerpt: "Our latest flagship workstation powered by Intel Core Ultra 9 is designed for high-end creative professionals.",
    },
    {
        title: "Optimizing Your Computer Lab for Education",
        date: "Jan 10, 2025",
        author: "Education Expert",
        category: "Education",
        excerpt: "Best practices for setting up scalable and cost-effective IT infrastructure in schools and colleges.",
    },
    {
        title: "HLBS Receives Prestigious Quality Excellence Award",
        date: "Dec 22, 2024",
        author: "News Desk",
        category: "News",
        excerpt: "Recognized for our commitment to manufacturing standards and customer satisfaction in 2024.",
    },
    {
        title: "Understanding Server Virtualization for Small Businesses",
        date: "Dec 05, 2024",
        author: "Tech Specialist",
        category: "Tech Guide",
        excerpt: "How our CMX series servers can help small enterprises consolidate their computing needs.",
    },
    {
        title: "Why Desktop PCs are Still Relevant in 2025",
        date: "Nov 18, 2024",
        author: "Hardware Guru",
        category: "Industry",
        excerpt: "Comparing performance, lifespan, and repairability of desktops vs laptops for professional work.",
    },
];

const categoryColors: Record<string, string> = {
    "Industry": "bg-cyan/10 text-cyan border-cyan/20",
    "Product Launch": "bg-saffron/10 text-saffron border-saffron/20",
    "Education": "bg-blue-500/10 text-blue-500 border-blue-500/20",
    "News": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    "Tech Guide": "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

export default function BlogPage() {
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
                        <p className="section-label justify-center">Media & News</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Insights & <span className="gradient-text">Updates</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Follow HLBS Tech for the latest product announcements, industry
                            trends, and expert hardware guides.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 40C1248 36.7 1344 33.3 1392 31.7L1440 30V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#F8F9FA" />
                    </svg>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, i) => (
                            <motion.article
                                key={post.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full border border-gray-100/50 relative"
                            >
                                {/* Image Placeholder */}
                                <div className="h-56 bg-gradient-to-br from-navy/[0.03] to-navy/[0.08] relative overflow-hidden flex items-center justify-center">
                                    <Newspaper size={48} className="text-navy/[0.08] group-hover:scale-110 transition-transform duration-500" />
                                    {/* Category Badge */}
                                    <div className={`absolute top-4 left-4 z-20 px-3 py-1.5 backdrop-blur rounded-lg text-[10px] font-heading font-bold uppercase tracking-wider border ${categoryColors[post.category] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                                        {post.category}
                                    </div>
                                </div>

                                <div className="p-7 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-slate mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={12} className="text-cyan" />
                                            {post.date}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <User size={12} className="text-cyan" />
                                            {post.author}
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-heading font-bold text-navy mb-3 group-hover:text-cyan transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-slate leading-relaxed mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto pt-5 border-t border-gray-100/80">
                                        <button className="flex items-center gap-2 text-sm font-heading font-bold text-navy group-hover:text-cyan transition-colors">
                                            Read More
                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>

                                {/* Bottom accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                            </motion.article>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <button className="btn-secondary group">
                            Load More Posts
                            <TrendingUp size={16} className="ml-2" />
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
