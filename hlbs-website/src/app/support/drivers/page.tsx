"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Download,
    Search,
    ArrowRight,
    Monitor,
    Cpu,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    FileDown,
    Filter,
} from "lucide-react";

type Driver = {
    name: string;
    version: string;
    os: string;
    size: string;
    date: string;
    category: string;
};

const categories = [
    { id: "all", name: "All Products", icon: Filter },
    { id: "workstation", name: "Workstations", icon: Cpu },
    { id: "desktop", name: "Desktops", icon: Monitor },
    { id: "aio", name: "All-in-One PCs", icon: MonitorSmartphone },
    { id: "minipc", name: "Mini PCs", icon: HardDrive },
    { id: "kiosk", name: "KIOSK", icon: Tablet },
    { id: "server", name: "Servers", icon: Server },
];

const drivers: Driver[] = [
    { name: "Intel Chipset INF Driver", version: "10.1.19444.8378", os: "Windows 10/11 (64-bit)", size: "3.2 MB", date: "2025-01-15", category: "workstation" },
    { name: "Intel UHD Graphics Driver", version: "31.0.101.5768", os: "Windows 10/11 (64-bit)", size: "485 MB", date: "2025-02-10", category: "workstation" },
    { name: "Realtek HD Audio Driver", version: "6.0.9600.1", os: "Windows 10/11 (64-bit)", size: "52 MB", date: "2024-12-20", category: "workstation" },
    { name: "Intel I225-V Ethernet Driver", version: "1.0.3.24", os: "Windows 10/11 (64-bit)", size: "18 MB", date: "2025-01-08", category: "workstation" },
    { name: "Intel Management Engine (ME) Driver", version: "2345.5.2.0", os: "Windows 10/11 (64-bit)", size: "145 MB", date: "2025-01-22", category: "workstation" },
    { name: "NVIDIA Quadro RTX Driver", version: "551.76", os: "Windows 10/11 (64-bit)", size: "720 MB", date: "2025-02-01", category: "workstation" },

    { name: "Intel Chipset INF Driver", version: "10.1.19444.8378", os: "Windows 10/11 (64-bit)", size: "3.2 MB", date: "2025-01-15", category: "desktop" },
    { name: "Intel UHD 770 Graphics Driver", version: "31.0.101.5768", os: "Windows 10/11 (64-bit)", size: "410 MB", date: "2025-02-10", category: "desktop" },
    { name: "Realtek HD Audio Driver", version: "6.0.9600.1", os: "Windows 10/11 (64-bit)", size: "52 MB", date: "2024-12-20", category: "desktop" },
    { name: "Intel I219-V Ethernet Driver", version: "12.19.4.38", os: "Windows 10/11 (64-bit)", size: "14 MB", date: "2025-01-05", category: "desktop" },
    { name: "Intel Serial IO Driver", version: "30.100.2414.1", os: "Windows 10/11 (64-bit)", size: "8.5 MB", date: "2024-11-18", category: "desktop" },

    { name: "Intel Chipset INF Driver", version: "10.1.19444.8378", os: "Windows 10/11 (64-bit)", size: "3.2 MB", date: "2025-01-15", category: "aio" },
    { name: "Intel Iris Xe Graphics Driver", version: "31.0.101.5768", os: "Windows 10/11 (64-bit)", size: "450 MB", date: "2025-02-10", category: "aio" },
    { name: "Realtek HD Audio Driver", version: "6.0.9600.1", os: "Windows 10/11 (64-bit)", size: "52 MB", date: "2024-12-20", category: "aio" },
    { name: "Intel Wi-Fi 6E AX211 Driver", version: "23.40.0.7", os: "Windows 10/11 (64-bit)", size: "28 MB", date: "2025-01-20", category: "aio" },
    { name: "Elan Touchscreen Driver", version: "5.7.8001.2", os: "Windows 10/11 (64-bit)", size: "12 MB", date: "2024-10-30", category: "aio" },

    { name: "Intel Chipset INF Driver", version: "10.1.19444.8378", os: "Windows 10/11 (64-bit)", size: "3.2 MB", date: "2025-01-15", category: "minipc" },
    { name: "Intel UHD Graphics Driver", version: "31.0.101.5768", os: "Windows 10/11 (64-bit)", size: "410 MB", date: "2025-02-10", category: "minipc" },
    { name: "Realtek RTL8111H Ethernet Driver", version: "10.62.722.2024", os: "Windows 10/11 (64-bit)", size: "9.8 MB", date: "2024-12-01", category: "minipc" },
    { name: "Intel Wireless Bluetooth Driver", version: "23.40.0.4", os: "Windows 10/11 (64-bit)", size: "35 MB", date: "2025-01-18", category: "minipc" },

    { name: "Industrial Touchscreen Driver", version: "3.2.100.1", os: "Windows 10 IoT (64-bit)", size: "15 MB", date: "2025-01-10", category: "kiosk" },
    { name: "Intel Chipset INF Driver", version: "10.1.19444.8378", os: "Windows 10 IoT (64-bit)", size: "3.2 MB", date: "2025-01-15", category: "kiosk" },
    { name: "Intel UHD Graphics Driver", version: "31.0.101.5768", os: "Windows 10 IoT (64-bit)", size: "410 MB", date: "2025-02-10", category: "kiosk" },
    { name: "Realtek Audio (KIOSK)", version: "6.0.9600.1", os: "Windows 10 IoT (64-bit)", size: "52 MB", date: "2024-12-20", category: "kiosk" },

    { name: "Intel Xeon Chipset Driver", version: "10.1.19444.8400", os: "Windows Server 2022 / 2025", size: "4.1 MB", date: "2025-02-01", category: "server" },
    { name: "Intel X710 Network Driver", version: "29.1", os: "Windows Server 2022 / 2025", size: "65 MB", date: "2025-01-25", category: "server" },
    { name: "ASPEED AST2500 VGA Driver", version: "1.14.01", os: "Windows Server 2022 / 2025", size: "22 MB", date: "2024-11-15", category: "server" },
    { name: "Intel VROC RAID Driver", version: "8.5.0.1056", os: "Windows Server 2022 / 2025", size: "18 MB", date: "2025-01-30", category: "server" },
    { name: "Intel Server Chipset SATA Driver", version: "5.5.0.1098", os: "Windows Server 2022 / 2025", size: "12 MB", date: "2024-12-10", category: "server" },
];

export default function DriversPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDrivers = useMemo(() => {
        return drivers.filter((d) => {
            const matchCat = activeCategory === "all" || d.category === activeCategory;
            const matchSearch = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.os.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [activeCategory, searchQuery]);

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
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <p className="section-label justify-center">Support</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            Driver <span className="gradient-text">Downloads</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Download the latest drivers for all HLBS products to ensure optimal performance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="bg-offwhite border-b border-gray-100">
                <div className="container-max px-4 sm:px-6 lg:px-8 py-3">
                    <nav className="flex items-center gap-2 text-xs text-slate">
                        <a href="/" className="hover:text-cyan transition-colors">Home</a>
                        <ArrowRight size={10} />
                        <a href="/support" className="hover:text-cyan transition-colors">Support</a>
                        <ArrowRight size={10} />
                        <span className="text-navy font-semibold">Drivers</span>
                    </nav>
                </div>
            </div>

            {/* Search & Filter */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Search Bar */}
                    <div className="mb-8 max-w-xl mx-auto">
                        <div className="relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/40" />
                            <input
                                type="text"
                                placeholder="Search drivers by name or operating system..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-2 mb-10 justify-center">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                                    activeCategory === cat.id
                                        ? "bg-navy text-cyan shadow-lg"
                                        : "bg-white text-slate hover:text-navy hover:bg-gray-50 border border-gray-100"
                                }`}
                            >
                                <cat.icon size={16} />
                                <span className="hidden sm:inline">{cat.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Results Count */}
                    <p className="text-xs text-slate mb-4 font-semibold uppercase tracking-wider">
                        {filteredDrivers.length} driver{filteredDrivers.length !== 1 ? "s" : ""} found
                    </p>

                    {/* Driver List */}
                    {filteredDrivers.length === 0 ? (
                        <div className="text-center py-16">
                            <Download size={48} className="text-slate/20 mx-auto mb-4" />
                            <p className="text-slate">No drivers found matching your criteria.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredDrivers.map((driver, i) => (
                                <motion.div
                                    key={`${driver.category}-${driver.name}-${i}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: Math.min(i * 0.03, 0.3) }}
                                    className="bg-white rounded-xl p-5 border border-gray-100/50 hover:shadow-md hover:border-cyan/10 transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-4 group"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-navy/5 group-hover:bg-cyan/10 flex items-center justify-center flex-shrink-0 transition-colors">
                                        <FileDown size={20} className="text-navy/50 group-hover:text-cyan transition-colors" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-heading font-bold text-navy">{driver.name}</h3>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                                            <span className="text-[11px] text-slate">v{driver.version}</span>
                                            <span className="text-[11px] text-slate">{driver.os}</span>
                                            <span className="text-[11px] text-slate">{driver.size}</span>
                                            <span className="text-[11px] text-slate">{driver.date}</span>
                                        </div>
                                    </div>
                                    <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy/5 hover:bg-cyan/10 text-navy hover:text-cyan rounded-xl text-xs font-semibold transition-all flex-shrink-0">
                                        <Download size={14} /> Download
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
