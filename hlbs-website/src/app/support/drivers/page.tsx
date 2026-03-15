"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Download,
    ArrowRight,
    FolderOpen,
    FolderClosed,
    FileArchive,
    ChevronRight,
    ChevronDown,
    Search,
    Loader2,
    AlertCircle,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Static folder structure mapping file names → board/category        */
/* ------------------------------------------------------------------ */
type FileMapping = { board: string; category: string; fileName: string };

const FILE_MAP: FileMapping[] = [
    // H310CH5-M2
    { board: "H310CH5-M2", category: "Chipset", fileName: "intel-chipset-device-software-2.zip" },
    { board: "H310CH5-M2", category: "Chipset", fileName: "intel-chipset-device-software-3.zip" },
    { board: "H310CH5-M2", category: "LAN", fileName: "realtek-10-100-1000-pci-e-nic-family-driver.zip" },
    { board: "H310CH5-M2", category: "LAN", fileName: "realtek-10-100-1000-pci-e-nic-family-drivernnnnnnnmmm.zip" },
    { board: "H310CH5-M2", category: "ME", fileName: "intel-management-engine-softwarekaby-lake.zip" },
    { board: "H310CH5-M2", category: "ME", fileName: "intel-management-engine-softwarekabylake.zip" },
    { board: "H310CH5-M2", category: "RAID", fileName: "intelr-rapid-storage-technology.zip" },
    { board: "H310CH5-M2", category: "Sound", fileName: "realtek-high-definition-audio-driver-2.zip" },
    { board: "H310CH5-M2", category: "Sound", fileName: "realtek-high-definition-audio-driver-3.zip" },
    { board: "H310CH5-M2", category: "Sound", fileName: "realtek-high-definition-audio-driver-4.zip" },
    { board: "H310CH5-M2", category: "VGA", fileName: "intel-graphics-driver-package-2.zip" },
    { board: "H310CH5-M2", category: "VGA", fileName: "intelr-graphics-driver-package.zip" },

    // H410H6-M2
    { board: "H410H6-M2", category: "Chipset", fileName: "intel-chipset-device-software.zip" },
    { board: "H410H6-M2", category: "LAN", fileName: "realtek-10-100-1000-pci-e-nic-family-driver-3.zip" },
    { board: "H410H6-M2", category: "ME", fileName: "intel-management-engine-software-cml_v-consumer.zip" },
    { board: "H410H6-M2", category: "SGX", fileName: "intel-software-guard-extensions-software-optional.zip" },
    { board: "H410H6-M2", category: "Sound", fileName: "realtek-high-definition-audio-driver.zip" },
    { board: "H410H6-M2", category: "Storage", fileName: "intel-rapid-storage-technology-driver-2.zip" },
    { board: "H410H6-M2", category: "Storage", fileName: "intel-rapid-storage-technology-driver.zip" },
    { board: "H410H6-M2", category: "VGA", fileName: "intel-graphics-driver-package.zip" },

    // HLBS H510
    { board: "HLBS H510", category: "Audio", fileName: "realtek_audio_r.zip" },
    { board: "HLBS H510", category: "Chipset", fileName: "intel_chipset_500.zip" },
    { board: "HLBS H510", category: "LAN", fileName: "realtek_pcielan_w11.zip" },
    { board: "HLBS H510", category: "SATA", fileName: "intel_serial_io_rkl.zip" },
    { board: "HLBS H510", category: "VGA", fileName: "intel-vga-driver30-0-100-9805.zip" },

    // HLBS-Q670
    { board: "HLBS-Q670", category: "Audio", fileName: "realtek_audio_driver_v6-0-9282-1_win10_win11_64-bit.zip" },
    { board: "HLBS-Q670", category: "Chipset", fileName: "drv_chipset_intel_adl_sz_tsd_w11_64_v101377_20220414r.zip" },
    { board: "HLBS-Q670", category: "Chipset", fileName: "drv_chipset_intel_tsd_sz_w11_64_v101191998340_20220928r.zip" },
    { board: "HLBS-Q670", category: "Chipset", fileName: "intel_chipset_driver_v10-1-18838-8284_win10_win11_64-bit.zip" },
    { board: "HLBS-Q670", category: "LAN", fileName: "intel_lan_driver_v12-19-1-37_win10_win11_64-bit.zip" },
    { board: "HLBS-Q670", category: "SATA", fileName: "drv_rst_intel_sz_tsd_w11_64_v19511040_20221125r.zip" },
    { board: "HLBS-Q670", category: "VGA", fileName: "drv_vga_intel_sz_tsd_w11_64_v3101013302_20220928r.zip" },
    { board: "HLBS-Q670", category: "VGA", fileName: "intel-graphics-accelerator-driver.zip" },

    // Motherboard > B550
    { board: "Motherboard > B550", category: "Chipset", fileName: "chipsetv4-7-13-2243.zip" },
    { board: "Motherboard > B550", category: "Audio", fileName: "realtek_audiov6-0-9448-1_rtk_22h2.zip" },
    { board: "Motherboard > B550", category: "LAN", fileName: "realtek_lanv10-060-0615-2022-2.zip" },
    { board: "Motherboard > B550", category: "LAN", fileName: "realtek_lanv10-060-0615-2022.zip" },

    // Motherboard > HLBS Q570
    { board: "Motherboard > HLBS Q570", category: "Audio", fileName: "drv_audio_rtk_sz_rtk_w11_64_v6092821_20220124r.zip" },
    { board: "Motherboard > HLBS Q570", category: "LAN", fileName: "drv_lan_intel_i219_sz-tsd_w11_64_v1219137_20211019r.zip" },
    { board: "Motherboard > HLBS Q570", category: "Storage", fileName: "drv_rst_intel_tsd_sz_w11_64_v18611016_20211020r.zip" },
    { board: "Motherboard > HLBS Q570", category: "Serial IO", fileName: "drv_serialio_intel_sz_tsd_w11_64_v3010021298_20211020r.zip" },

    // Motherboard > Pro WS W680-ACE
    { board: "Motherboard > Pro WS W680-ACE", category: "LAN", fileName: "drv_lan_intel_i226_cx_tp_w11_64_v2123_20221219r.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "LAN", fileName: "drv_lan_intel_i226_uwd_tp_w10_64_v11443_20240710r-2.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "Serial IO", fileName: "drv_serialio_intel_rpl_tp_w11_64_v30100241730_20240806r.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "LAN", fileName: "intel_i226_lan_ndis_driver_v1-1-4-38_for_windows_10_64-bit_and_windows_11_64-bit_ndis_1-1-4-38-2.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "LAN", fileName: "marvell_ethernet_connection_driver_v3-1-7-0_for_win10_win11_64-bit-2.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "Audio", fileName: "realtek_audio_driver_v6-0-9400-1_for_win10_win11_64-bit-2.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "Audio", fileName: "realtek_audio_driver_v6-0-9400-1_for_win10_win11_64-bit-3.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "Audio", fileName: "realtek_audio_driver_v6-0-9400-1_for_win10_win11_64-bit.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "VGA", fileName: "vga_intel.zip" },
    { board: "Motherboard > Pro WS W680-ACE", category: "Wi-Fi", fileName: "wi-fi_driver_v22-150-0-3_win10_win11_64-bit.zip" },

    // Motherboard > Pro WS W790-ACE
    { board: "Motherboard > Pro WS W790-ACE", category: "LAN", fileName: "drv_lan_intel_i226_uwd_tp_w10_64_v11443_20240710r.zip" },
    { board: "Motherboard > Pro WS W790-ACE", category: "VGA", fileName: "drv_vga_aspeed_tp_w11_64_v9010115_20230817r.zip" },
    { board: "Motherboard > Pro WS W790-ACE", category: "Storage", fileName: "drv_vroc_intel_hedt_tp_w11_64_v8202005_20231106r.zip" },
    { board: "Motherboard > Pro WS W790-ACE", category: "LAN", fileName: "intel_i226_lan_ndis_driver_v1-1-4-38_for_windows_10_64-bit_and_windows_11_64-bit_ndis_1-1-4-38.zip" },
    { board: "Motherboard > Pro WS W790-ACE", category: "LAN", fileName: "marvell_ethernet_connection_driver_v3-1-7-0_for_win10_win11_64-bit.zip" },

    // Q370H5-M6
    { board: "Q370H5-M6", category: "Chipset", fileName: "intel-chipset-device-software-2.zip" },
    { board: "Q370H5-M6", category: "LAN", fileName: "intelr-network-connections-software-2.zip" },
    { board: "Q370H5-M6", category: "ME", fileName: "intel-management-engine-softwarecorporate.zip" },
    { board: "Q370H5-M6", category: "SGX", fileName: "intel-software-guard-extensions-intel-sgx.zip" },
    { board: "Q370H5-M6", category: "Sound", fileName: "realtek-10-100-1000-pci-e-nic-family-driver-4.zip" },
    { board: "Q370H5-M6", category: "Sound", fileName: "realtek-high-definition-audio-driver-2.zip" },
    { board: "Q370H5-M6", category: "Storage", fileName: "intel-rapid-storage-technology-driver-2.zip" },
    { board: "Q370H5-M6", category: "VGA", fileName: "intel-graphics-driver-package-2.zip" },

    // Q470H6-M6
    { board: "Q470H6-M6", category: "Chipset", fileName: "intel-chipset-device-software.zip" },
    { board: "Q470H6-M6", category: "LAN", fileName: "intelr-network-connections-software.zip" },
    { board: "Q470H6-M6", category: "ME", fileName: "intel-management-engine-software-corporate.zip" },
    { board: "Q470H6-M6", category: "SGX", fileName: "intel-software-guard-extensions-software-optional.zip" },
    { board: "Q470H6-M6", category: "Sound", fileName: "realtek-high-definition-audio-driver.zip" },
    { board: "Q470H6-M6", category: "Storage", fileName: "intel-rapid-storage-technology-driver.zip" },
    { board: "Q470H6-M6", category: "VGA", fileName: "intel-graphics-driver-package.zip" },
];

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
type GHAsset = {
    name: string;
    size: number;
    browser_download_url: string;
    created_at: string;
};

type DriverFile = {
    fileName: string;
    size: number;
    downloadUrl: string;
    created: string;
};

type CategoryNode = {
    name: string;
    files: DriverFile[];
};

type BoardNode = {
    name: string;
    categories: CategoryNode[];
};

type TreeRoot = {
    name: string;
    children: BoardNode[];
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function formatBytes(bytes: number): string {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

function buildTree(assets: GHAsset[]): TreeRoot[] {
    const assetMap = new Map<string, GHAsset>();
    for (const a of assets) {
        assetMap.set(a.name, a);
    }

    // Group: top-level board -> sub-boards for "Motherboard > ..." boards
    const topLevelBoards = new Map<string, Map<string, Map<string, DriverFile[]>>>();
    // Map: rootName -> boardName -> categoryName -> files

    for (const fm of FILE_MAP) {
        const asset = assetMap.get(fm.fileName);
        if (!asset) continue;

        let rootName: string;
        let boardName: string;

        if (fm.board.startsWith("Motherboard > ")) {
            rootName = "Motherboard";
            boardName = fm.board.replace("Motherboard > ", "");
        } else {
            rootName = fm.board;
            boardName = "__root__";
        }

        if (!topLevelBoards.has(rootName)) topLevelBoards.set(rootName, new Map());
        const boardMap = topLevelBoards.get(rootName)!;
        if (!boardMap.has(boardName)) boardMap.set(boardName, new Map());
        const catMap = boardMap.get(boardName)!;
        if (!catMap.has(fm.category)) catMap.set(fm.category, []);

        catMap.get(fm.category)!.push({
            fileName: asset.name,
            size: asset.size,
            downloadUrl: asset.browser_download_url,
            created: asset.created_at,
        });
    }

    // Build tree structure
    const result: TreeRoot[] = [];

    // Sort boards: "Motherboard" first, then alphabetical
    const sortedRoots = Array.from(topLevelBoards.keys()).sort((a, b) => {
        if (a === "Motherboard") return -1;
        if (b === "Motherboard") return 1;
        return a.localeCompare(b);
    });

    for (const rootName of sortedRoots) {
        const boardMap = topLevelBoards.get(rootName)!;

        if (rootName === "Motherboard") {
            // Motherboard has sub-boards
            const children: BoardNode[] = [];
            const sortedBoards = Array.from(boardMap.keys()).sort();
            for (const bName of sortedBoards) {
                const catMap = boardMap.get(bName)!;
                const categories: CategoryNode[] = [];
                const sortedCats = Array.from(catMap.keys()).sort();
                for (const cName of sortedCats) {
                    categories.push({ name: cName, files: catMap.get(cName)! });
                }
                children.push({ name: bName, categories });
            }
            result.push({ name: "Motherboard", children });
        } else {
            // Non-motherboard: flat (only __root__ board)
            const catMap = boardMap.get("__root__")!;
            const categories: CategoryNode[] = [];
            const sortedCats = Array.from(catMap.keys()).sort();
            for (const cName of sortedCats) {
                categories.push({ name: cName, files: catMap.get(cName)! });
            }
            result.push({ name: rootName, children: [{ name: "__root__", categories }] });
        }
    }

    return result;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function DriversPage() {
    const [tree, setTree] = useState<TreeRoot[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [expandedRoots, setExpandedRoots] = useState<Set<string>>(new Set());
    const [expandedBoards, setExpandedBoards] = useState<Set<string>>(new Set());
    const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        fetch("https://api.github.com/repos/hlbstechsupport/hlbs-drivers/releases/latest")
            .then((r) => {
                if (!r.ok) throw new Error("Failed to fetch drivers");
                return r.json();
            })
            .then((data) => {
                const assets: GHAsset[] = (data.assets || []).map((a: Record<string, unknown>) => ({
                    name: a.name as string,
                    size: a.size as number,
                    browser_download_url: a.browser_download_url as string,
                    created_at: a.created_at as string,
                }));
                setTree(buildTree(assets));
                setLoading(false);
            })
            .catch((e) => {
                setError(e.message);
                setLoading(false);
            });
    }, []);

    const toggleRoot = (name: string) => {
        setExpandedRoots((prev) => {
            const n = new Set(prev);
            n.has(name) ? n.delete(name) : n.add(name);
            return n;
        });
    };
    const toggleBoard = (key: string) => {
        setExpandedBoards((prev) => {
            const n = new Set(prev);
            n.has(key) ? n.delete(key) : n.add(key);
            return n;
        });
    };
    const toggleCat = (key: string) => {
        setExpandedCats((prev) => {
            const n = new Set(prev);
            n.has(key) ? n.delete(key) : n.add(key);
            return n;
        });
    };

    // Filter tree by search
    const filteredTree = searchQuery.trim()
        ? tree
              .map((root) => ({
                  ...root,
                  children: root.children
                      .map((board) => ({
                          ...board,
                          categories: board.categories
                              .map((cat) => ({
                                  ...cat,
                                  files: cat.files.filter((f) =>
                                      f.fileName.toLowerCase().includes(searchQuery.toLowerCase())
                                  ),
                              }))
                              .filter((cat) => cat.files.length > 0),
                      }))
                      .filter((board) => board.categories.length > 0),
              }))
              .filter((root) => root.children.length > 0)
        : tree;

    // Auto-expand when searching
    useEffect(() => {
        if (searchQuery.trim()) {
            const roots = new Set<string>();
            const boards = new Set<string>();
            const cats = new Set<string>();
            for (const root of filteredTree) {
                roots.add(root.name);
                for (const board of root.children) {
                    const bKey = `${root.name}/${board.name}`;
                    boards.add(bKey);
                    for (const cat of board.categories) {
                        cats.add(`${bKey}/${cat.name}`);
                    }
                }
            }
            setExpandedRoots(roots);
            setExpandedBoards(boards);
            setExpandedCats(cats);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery]);

    const totalFiles = filteredTree.reduce(
        (acc, r) => acc + r.children.reduce((a2, b) => a2 + b.categories.reduce((a3, c) => a3 + c.files.length, 0), 0),
        0
    );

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
                            Browse and download the latest drivers for all HLBS products, organized by product model.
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

            {/* Driver Explorer */}
            <section className="section-padding bg-offwhite">
                <div className="container-max">
                    {/* Search */}
                    <div className="mb-8 max-w-xl mx-auto">
                        <div className="relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/40" />
                            <input
                                type="text"
                                placeholder="Search drivers by file name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm shadow-sm"
                            />
                        </div>
                    </div>

                    {loading && (
                        <div className="text-center py-20">
                            <Loader2 size={40} className="text-cyan animate-spin mx-auto mb-4" />
                            <p className="text-slate text-sm">Loading drivers from GitHub...</p>
                        </div>
                    )}

                    {error && (
                        <div className="text-center py-20">
                            <AlertCircle size={40} className="text-red-400 mx-auto mb-4" />
                            <p className="text-navy font-semibold mb-2">Failed to load drivers</p>
                            <p className="text-slate text-sm">{error}</p>
                        </div>
                    )}

                    {!loading && !error && (
                        <>
                            <p className="text-xs text-slate mb-6 font-semibold uppercase tracking-wider">
                                {totalFiles} driver file{totalFiles !== 1 ? "s" : ""} available
                            </p>

                            <div className="space-y-2">
                                {filteredTree.map((root) => {
                                    const isRootExpanded = expandedRoots.has(root.name);
                                    const isFlat = root.children.length === 1 && root.children[0].name === "__root__";

                                    return (
                                        <motion.div
                                            key={root.name}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden shadow-sm"
                                        >
                                            {/* Root Header */}
                                            <button
                                                onClick={() => toggleRoot(root.name)}
                                                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50/60 transition-colors text-left"
                                            >
                                                <div className="w-9 h-9 rounded-xl bg-navy/5 flex items-center justify-center flex-shrink-0">
                                                    {isRootExpanded ? (
                                                        <FolderOpen size={18} className="text-cyan" />
                                                    ) : (
                                                        <FolderClosed size={18} className="text-navy/50" />
                                                    )}
                                                </div>
                                                <span className="text-sm font-heading font-bold text-navy flex-1">{root.name}</span>
                                                <span className="text-[11px] text-slate/50 mr-2">
                                                    {root.children.reduce((a, b) => a + b.categories.reduce((a2, c) => a2 + c.files.length, 0), 0)} files
                                                </span>
                                                {isRootExpanded ? (
                                                    <ChevronDown size={16} className="text-slate/40" />
                                                ) : (
                                                    <ChevronRight size={16} className="text-slate/40" />
                                                )}
                                            </button>

                                            {/* Root Content */}
                                            <AnimatePresence>
                                                {isRootExpanded && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="border-t border-gray-100 px-4 pb-3">
                                                            {isFlat ? (
                                                                /* Flat board: directly show categories */
                                                                <div className="pl-6 pt-2 space-y-1">
                                                                    {root.children[0].categories.map((cat) => {
                                                                        const catKey = `${root.name}/__root__/${cat.name}`;
                                                                        const isCatOpen = expandedCats.has(catKey);
                                                                        return (
                                                                            <div key={catKey}>
                                                                                <button
                                                                                    onClick={() => toggleCat(catKey)}
                                                                                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                                                                >
                                                                                    {isCatOpen ? (
                                                                                        <FolderOpen size={15} className="text-cyan flex-shrink-0" />
                                                                                    ) : (
                                                                                        <FolderClosed size={15} className="text-navy/40 flex-shrink-0" />
                                                                                    )}
                                                                                    <span className="text-xs font-semibold text-navy flex-1">{cat.name}</span>
                                                                                    <span className="text-[10px] text-slate/40">{cat.files.length}</span>
                                                                                    {isCatOpen ? <ChevronDown size={13} className="text-slate/30" /> : <ChevronRight size={13} className="text-slate/30" />}
                                                                                </button>
                                                                                <AnimatePresence>
                                                                                    {isCatOpen && (
                                                                                        <motion.div
                                                                                            initial={{ height: 0, opacity: 0 }}
                                                                                            animate={{ height: "auto", opacity: 1 }}
                                                                                            exit={{ height: 0, opacity: 0 }}
                                                                                            transition={{ duration: 0.15 }}
                                                                                            className="overflow-hidden"
                                                                                        >
                                                                                            <div className="pl-8 pb-2 space-y-1">
                                                                                                {cat.files.map((file) => (
                                                                                                    <div
                                                                                                        key={file.fileName}
                                                                                                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-cyan/[0.04] transition-colors group"
                                                                                                    >
                                                                                                        <FileArchive size={14} className="text-slate/40 group-hover:text-cyan flex-shrink-0 transition-colors" />
                                                                                                        <div className="flex-1 min-w-0">
                                                                                                            <p className="text-xs font-medium text-navy truncate">{file.fileName}</p>
                                                                                                            <p className="text-[10px] text-slate/50">{formatBytes(file.size)}</p>
                                                                                                        </div>
                                                                                                        <a
                                                                                                            href={file.downloadUrl}
                                                                                                            target="_blank"
                                                                                                            rel="noopener noreferrer"
                                                                                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy/5 hover:bg-cyan/10 text-navy hover:text-cyan rounded-lg text-[11px] font-semibold transition-all flex-shrink-0"
                                                                                                        >
                                                                                                            <Download size={12} /> Download
                                                                                                        </a>
                                                                                                    </div>
                                                                                                ))}
                                                                                            </div>
                                                                                        </motion.div>
                                                                                    )}
                                                                                </AnimatePresence>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            ) : (
                                                                /* Motherboard: has sub-boards */
                                                                <div className="pl-4 pt-2 space-y-1">
                                                                    {root.children.map((board) => {
                                                                        const boardKey = `${root.name}/${board.name}`;
                                                                        const isBoardOpen = expandedBoards.has(boardKey);
                                                                        return (
                                                                            <div key={boardKey}>
                                                                                <button
                                                                                    onClick={() => toggleBoard(boardKey)}
                                                                                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                                                                >
                                                                                    {isBoardOpen ? (
                                                                                        <FolderOpen size={16} className="text-cyan flex-shrink-0" />
                                                                                    ) : (
                                                                                        <FolderClosed size={16} className="text-navy/40 flex-shrink-0" />
                                                                                    )}
                                                                                    <span className="text-xs font-heading font-bold text-navy flex-1">{board.name}</span>
                                                                                    <span className="text-[10px] text-slate/40">
                                                                                        {board.categories.reduce((a, c) => a + c.files.length, 0)} files
                                                                                    </span>
                                                                                    {isBoardOpen ? <ChevronDown size={14} className="text-slate/30" /> : <ChevronRight size={14} className="text-slate/30" />}
                                                                                </button>
                                                                                <AnimatePresence>
                                                                                    {isBoardOpen && (
                                                                                        <motion.div
                                                                                            initial={{ height: 0, opacity: 0 }}
                                                                                            animate={{ height: "auto", opacity: 1 }}
                                                                                            exit={{ height: 0, opacity: 0 }}
                                                                                            transition={{ duration: 0.15 }}
                                                                                            className="overflow-hidden"
                                                                                        >
                                                                                            <div className="pl-6 pb-1 space-y-1">
                                                                                                {board.categories.map((cat) => {
                                                                                                    const catKey = `${boardKey}/${cat.name}`;
                                                                                                    const isCatOpen = expandedCats.has(catKey);
                                                                                                    return (
                                                                                                        <div key={catKey}>
                                                                                                            <button
                                                                                                                onClick={() => toggleCat(catKey)}
                                                                                                                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                                                                                            >
                                                                                                                {isCatOpen ? (
                                                                                                                    <FolderOpen size={14} className="text-cyan flex-shrink-0" />
                                                                                                                ) : (
                                                                                                                    <FolderClosed size={14} className="text-navy/40 flex-shrink-0" />
                                                                                                                )}
                                                                                                                <span className="text-xs font-semibold text-navy flex-1">{cat.name}</span>
                                                                                                                <span className="text-[10px] text-slate/40">{cat.files.length}</span>
                                                                                                                {isCatOpen ? <ChevronDown size={12} className="text-slate/30" /> : <ChevronRight size={12} className="text-slate/30" />}
                                                                                                            </button>
                                                                                                            <AnimatePresence>
                                                                                                                {isCatOpen && (
                                                                                                                    <motion.div
                                                                                                                        initial={{ height: 0, opacity: 0 }}
                                                                                                                        animate={{ height: "auto", opacity: 1 }}
                                                                                                                        exit={{ height: 0, opacity: 0 }}
                                                                                                                        transition={{ duration: 0.15 }}
                                                                                                                        className="overflow-hidden"
                                                                                                                    >
                                                                                                                        <div className="pl-8 pb-2 space-y-1">
                                                                                                                            {cat.files.map((file) => (
                                                                                                                                <div
                                                                                                                                    key={file.fileName}
                                                                                                                                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-cyan/[0.04] transition-colors group"
                                                                                                                                >
                                                                                                                                    <FileArchive size={14} className="text-slate/40 group-hover:text-cyan flex-shrink-0 transition-colors" />
                                                                                                                                    <div className="flex-1 min-w-0">
                                                                                                                                        <p className="text-xs font-medium text-navy truncate">{file.fileName}</p>
                                                                                                                                        <p className="text-[10px] text-slate/50">{formatBytes(file.size)}</p>
                                                                                                                                    </div>
                                                                                                                                    <a
                                                                                                                                        href={file.downloadUrl}
                                                                                                                                        target="_blank"
                                                                                                                                        rel="noopener noreferrer"
                                                                                                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy/5 hover:bg-cyan/10 text-navy hover:text-cyan rounded-lg text-[11px] font-semibold transition-all flex-shrink-0"
                                                                                                                                    >
                                                                                                                                        <Download size={12} /> Download
                                                                                                                                    </a>
                                                                                                                                </div>
                                                                                                                            ))}
                                                                                                                        </div>
                                                                                                                    </motion.div>
                                                                                                                )}
                                                                                                            </AnimatePresence>
                                                                                                        </div>
                                                                                                    );
                                                                                                })}
                                                                                            </div>
                                                                                        </motion.div>
                                                                                    )}
                                                                                </AnimatePresence>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {totalFiles === 0 && searchQuery && (
                                <div className="text-center py-16">
                                    <Download size={48} className="text-slate/20 mx-auto mb-4" />
                                    <p className="text-slate">No drivers found matching &quot;{searchQuery}&quot;.</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
