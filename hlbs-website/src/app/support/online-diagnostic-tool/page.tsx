"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Stethoscope,
    ArrowRight,
    ArrowLeft,
    Cpu,
    Monitor,
    MonitorSmartphone,
    HardDrive,
    Tablet,
    Server,
    Zap,
    Wifi,
    Volume2,
    Gauge,
    HardDrive as StorageIcon,
    CheckCircle,
    RotateCcw,
    AlertTriangle,
    Download,
    Search,
} from "lucide-react";

const DIAGNOSTIC_TOOL_DOWNLOAD_URL =
    "https://drive.google.com/uc?export=download&id=1CdoDoDP8GRWqTIS-MuOGhPz3tuWDWDTe";

const productCategories = [
    { id: "workstation", name: "Workstations", icon: Cpu, model: "CMW-1000T Series" },
    { id: "desktop", name: "Desktops", icon: Monitor, model: "CM44 Series" },
    { id: "aio", name: "All-in-One PCs", icon: MonitorSmartphone, model: "N24 Series" },
    { id: "minipc", name: "Mini PCs", icon: HardDrive, model: "Daksh Series" },
    { id: "kiosk", name: "KIOSK", icon: Tablet, model: "INFOK Series" },
    { id: "server", name: "Servers", icon: Server, model: "CMX2000T" },
];

const issueTypes = [
    { id: "power", name: "Power Issues", icon: Zap, desc: "Won't turn on, random shutdowns, or power-related problems" },
    { id: "display", name: "Display Issues", icon: Monitor, desc: "No display, flickering, distortions, or resolution problems" },
    { id: "network", name: "Network Issues", icon: Wifi, desc: "No internet, Wi-Fi/Ethernet connectivity problems" },
    { id: "storage", name: "Storage Issues", icon: StorageIcon, desc: "Slow performance, disk errors, or drive not detected" },
    { id: "performance", name: "Performance Issues", icon: Gauge, desc: "Slow system, freezing, lagging, or high CPU/memory usage" },
    { id: "audio", name: "Audio Issues", icon: Volume2, desc: "No sound, crackling, microphone issues" },
];

type DiagResult = {
    severity: "low" | "medium" | "high";
    steps: string[];
    recommendation: string;
};

const diagnosticResults: Record<string, Record<string, DiagResult>> = {
    power: {
        default: {
            severity: "high",
            steps: [
                "Ensure the power cable is securely connected to both the system and the wall outlet.",
                "Try a different power outlet to rule out outlet issues.",
                "Check if the power LED on the system lights up when plugged in.",
                "If using a UPS or surge protector, bypass it and connect directly to the wall.",
                "Press and hold the power button for 10 seconds, release, then try powering on again.",
                "Disconnect all external peripherals and try booting with only the power cable connected.",
            ],
            recommendation: "If the issue persists after these steps, the power supply unit may need replacement. Contact HLBS Support at 1800 889 8244.",
        },
    },
    display: {
        default: {
            severity: "medium",
            steps: [
                "Check that the display cable (HDMI/DisplayPort/VGA) is firmly connected at both ends.",
                "Try connecting to a different monitor or display port to isolate the issue.",
                "Press the monitor's input/source button to ensure the correct input is selected.",
                "Restart the system and check if the BIOS/UEFI screen appears.",
                "Boot into Safe Mode to check if the issue is driver-related.",
                "Update or reinstall the graphics driver from our Drivers page.",
            ],
            recommendation: "If no display appears even at BIOS level, the graphics card or motherboard may need inspection. Contact HLBS Support.",
        },
    },
    network: {
        default: {
            severity: "low",
            steps: [
                "Check if the Ethernet cable is securely plugged in, or if Wi-Fi is enabled.",
                "Restart your router/modem and wait 60 seconds before reconnecting.",
                "Run the Windows Network Troubleshooter: Settings → Network & Internet → Network troubleshooter.",
                "Open Command Prompt and run: ipconfig /release followed by ipconfig /renew.",
                "Update the network adapter driver from Device Manager or our Drivers download page.",
                "Try resetting the TCP/IP stack: netsh int ip reset (run as Administrator).",
            ],
            recommendation: "If the Ethernet port or Wi-Fi adapter is not detected in Device Manager, a hardware inspection may be required.",
        },
    },
    storage: {
        default: {
            severity: "medium",
            steps: [
                "Check if the drive appears in BIOS/UEFI settings. Restart and enter BIOS (press DEL/F2).",
                "Open Disk Management (diskmgmt.msc) to see if the drive is detected but unformatted.",
                "Run a disk health check: Open Command Prompt as Admin → chkdsk C: /f /r.",
                "Check SATA/power cables inside the system (for desktops) — reseat connections.",
                "Monitor drive health using CrystalDiskInfo or a similar SMART monitoring tool.",
                "Back up important data immediately if you hear clicking noises from the drive.",
            ],
            recommendation: "Unusual noises or SMART warnings indicate imminent drive failure. Back up data and contact HLBS Support for replacement.",
        },
    },
    performance: {
        default: {
            severity: "low",
            steps: [
                "Open Task Manager (Ctrl+Shift+Esc) to identify processes using high CPU/memory/disk.",
                "Disable unnecessary startup programs: Task Manager → Startup tab.",
                "Run Windows Disk Cleanup to free space: Search for 'Disk Cleanup' in Start menu.",
                "Check for Windows updates and install pending updates.",
                "Verify the system has adequate RAM for running applications (recommend 8GB+).",
                "Run a full antivirus scan to check for malware affecting performance.",
            ],
            recommendation: "If the system is consistently slow with adequate specs, consider a RAM upgrade or SSD installation. Contact HLBS Support for hardware upgrades.",
        },
    },
    audio: {
        default: {
            severity: "low",
            steps: [
                "Check that system volume is unmuted and turned up. Click the speaker icon in the taskbar.",
                "Right-click the speaker icon → Sound settings → ensure the correct output device is selected.",
                "Test with headphones or external speakers to determine if it's a speaker hardware issue.",
                "Run the Windows Audio Troubleshooter: Settings → System → Sound → Troubleshoot.",
                "Update the audio driver from Device Manager: Sound, video and game controllers → Update driver.",
                "Restart the Windows Audio service: services.msc → Windows Audio → Restart.",
            ],
            recommendation: "If audio hardware is not detected at all, the audio chipset may need inspection. Contact HLBS Support.",
        },
    },
};

export default function OnlineDiagnosticToolPage() {
    const [step, setStep] = useState(1);
    const [selectedProduct, setSelectedProduct] = useState("");
    const [selectedIssue, setSelectedIssue] = useState("");

    const result = selectedIssue ? diagnosticResults[selectedIssue]?.default : null;

    const restart = () => {
        setStep(1);
        setSelectedProduct("");
        setSelectedIssue("");
    };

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
                            Online <span className="gradient-text">Diagnostic Tool</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            Troubleshoot common issues with your HLBS products step by step.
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
                        <span className="text-navy font-semibold">Online Diagnostic Tool</span>
                    </nav>
                </div>
            </div>

            {/* Diagnostics & Tools - Quick Test Download */}
            <section className="section-padding bg-white border-b border-gray-100">
                <div className="container-max px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                        {/* Left: Illustration */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-shrink-0"
                        >
                            <div className="w-48 h-48 lg:w-56 lg:h-56 rounded-3xl bg-gradient-to-br from-cyan/10 to-navy/5 flex items-center justify-center border border-cyan/10 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(0,188,212,0.08),transparent)]" />
                                <div className="relative text-center">
                                    <Stethoscope size={56} className="text-cyan mx-auto mb-3" />
                                    <p className="text-xs font-heading font-bold text-navy/60">SysInspector</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="section-label">Diagnostics & Tools</p>
                            <h2 className="heading-lg text-navy mb-4">
                                Experiencing <span className="gradient-text">problems?</span>
                            </h2>
                            <p className="text-body mb-6 max-w-lg">
                                SysInspector is an easy to use diagnostic tool that helps troubleshoot a wide range of system issues. Download and run it to get a detailed report of your system health.
                            </p>
                            <a
                                href={DIAGNOSTIC_TOOL_DOWNLOAD_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary group inline-flex items-center"
                            >
                                <Search size={18} className="mr-2" />
                                Run Quick Test
                                <Download size={16} className="ml-2 opacity-60" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Diagnostic Tool */}
            <section className="section-padding bg-offwhite">
                <div className="container-max max-w-4xl">
                    {/* Progress Bar */}
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-3">
                            {[1, 2, 3].map((s) => (
                                <div key={s} className="flex items-center gap-2">
                                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-heading font-bold transition-all duration-300 ${step >= s ? "bg-navy text-cyan shadow-lg" : "bg-gray-200 text-slate"}`}>
                                        {step > s ? <CheckCircle size={18} /> : s}
                                    </div>
                                    <span className={`text-xs font-semibold hidden sm:block ${step >= s ? "text-navy" : "text-slate/50"}`}>
                                        {s === 1 ? "Select Product" : s === 2 ? "Select Issue" : "Results"}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-accent-gradient rounded-full"
                                initial={false}
                                animate={{ width: `${((step - 1) / 2) * 100}%` }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {/* Step 1: Select Product */}
                        {step === 1 && (
                            <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                                <div className="text-center mb-8">
                                    <h2 className="heading-md text-navy mb-2">Select Your Product</h2>
                                    <p className="text-sm text-slate">Choose the product category you need help with.</p>
                                </div>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {productCategories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => { setSelectedProduct(cat.id); setStep(2); }}
                                            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${selectedProduct === cat.id ? "border-cyan bg-cyan/5" : "border-gray-100 bg-white hover:border-cyan/30"}`}
                                        >
                                            <div className="w-12 h-12 rounded-2xl bg-navy/5 group-hover:bg-cyan/10 flex items-center justify-center mb-3 transition-colors">
                                                <cat.icon size={22} className="text-navy group-hover:text-cyan transition-colors" />
                                            </div>
                                            <h3 className="text-sm font-heading font-bold text-navy">{cat.name}</h3>
                                            <p className="text-[11px] text-slate mt-1">{cat.model}</p>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Select Issue */}
                        {step === 2 && (
                            <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                                <div className="text-center mb-8">
                                    <h2 className="heading-md text-navy mb-2">What Issue Are You Facing?</h2>
                                    <p className="text-sm text-slate">Select the type of issue to get troubleshooting steps.</p>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {issueTypes.map((issue) => (
                                        <button
                                            key={issue.id}
                                            onClick={() => { setSelectedIssue(issue.id); setStep(3); }}
                                            className="p-6 rounded-2xl border-2 border-gray-100 bg-white text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-cyan/30 group"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-11 h-11 rounded-xl bg-navy/5 group-hover:bg-cyan/10 flex items-center justify-center flex-shrink-0 transition-colors">
                                                    <issue.icon size={20} className="text-navy group-hover:text-cyan transition-colors" />
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-heading font-bold text-navy">{issue.name}</h3>
                                                    <p className="text-[11px] text-slate mt-1 leading-relaxed">{issue.desc}</p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-6">
                                    <button onClick={() => setStep(1)} className="flex items-center gap-2 text-sm text-slate hover:text-cyan transition-colors">
                                        <ArrowLeft size={16} /> Back to product selection
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Results */}
                        {step === 3 && result && (
                            <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100/50">
                                    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center">
                                                <Stethoscope size={22} className="text-cyan" />
                                            </div>
                                            <div>
                                                <h2 className="heading-sm text-navy">Diagnostic Results</h2>
                                                <p className="text-xs text-slate">{issueTypes.find(i => i.id === selectedIssue)?.name} — {productCategories.find(p => p.id === selectedProduct)?.name}</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                                            result.severity === "low" ? "bg-green-100 text-green-700" :
                                            result.severity === "medium" ? "bg-yellow-100 text-yellow-700" :
                                            "bg-red-100 text-red-700"
                                        }`}>
                                            {result.severity} severity
                                        </span>
                                    </div>

                                    <h3 className="text-sm font-heading font-bold text-navy mb-4">Troubleshooting Steps</h3>
                                    <ol className="space-y-3 mb-8">
                                        {result.steps.map((s, i) => (
                                            <li key={i} className="flex items-start gap-3 p-3 bg-gray-50/80 rounded-xl border border-gray-100/50">
                                                <span className="w-7 h-7 rounded-lg bg-navy text-cyan text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                                                <span className="text-sm text-slate leading-relaxed">{s}</span>
                                            </li>
                                        ))}
                                    </ol>

                                    {/* Recommendation */}
                                    <div className="p-4 rounded-xl bg-saffron/5 border border-saffron/10 flex items-start gap-3">
                                        <AlertTriangle size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs font-heading font-bold text-navy mb-1">Still Having Issues?</p>
                                            <p className="text-xs text-slate leading-relaxed">{result.recommendation}</p>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex flex-wrap gap-4">
                                        <button onClick={restart} className="btn-secondary text-sm !px-6 !py-2.5 flex items-center gap-2">
                                            <RotateCcw size={14} /> Start Over
                                        </button>
                                        <a href="/support/complaint-register" className="btn-primary text-sm !px-6 !py-2.5">
                                            Register a Complaint
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            <Footer />
        </main>
    );
}
