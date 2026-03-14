"use client";
import Image from "next/image";

const partners = [
    { name: "Intel", logo: "/images/technology_partners/tt-intel.jpg" },
    { name: "AMD", logo: "/images/technology_partners/tt-AMD.jpg" },
    { name: "Microsoft", logo: "/images/technology_partners/tt-microsoft.jpg" },
    { name: "Seagate", logo: "/images/technology_partners/tt-seagate.jpg" },
    { name: "ASRock", logo: "/images/technology_partners/tt-asrock.jpg" },
    { name: "AOC", logo: "/images/technology_partners/tt-aoc.jpg" },
    { name: "ECS", logo: "/images/technology_partners/ECS.jpg" },
];

const clients = [
    { name: "AIIMS", logo: "/images/trusted_all_over_india/client-aiims.jpg" },
    { name: "Indian Army", logo: "/images/trusted_all_over_india/client-indian-army.jpg" },
    { name: "BSF", logo: "/images/trusted_all_over_india/client-bsf.jpg" },
    { name: "NIC", logo: "/images/trusted_all_over_india/client-nic.jpg" },
    { name: "BSNL", logo: "/images/trusted_all_over_india/client-bsnl.jpg" },
    { name: "BHEL", logo: "/images/trusted_all_over_india/client-bhel.jpg" },
    { name: "India Post", logo: "/images/trusted_all_over_india/client-indianpost.jpg" },
    { name: "MP Govt", logo: "/images/trusted_all_over_india/client-mpgovt.jpg" },
    { name: "Air India", logo: "/images/trusted_all_over_india/client-air.jpg" },
    { name: "Airtel", logo: "/images/trusted_all_over_india/client-airtel.jpg" },
    { name: "MP Police", logo: "/images/trusted_all_over_india/client-mppolice.jpg" },
    { name: "Lupin", logo: "/images/trusted_all_over_india/client-lupin.jpg" },
    { name: "IL&FS", logo: "/images/trusted_all_over_india/client-ilfs.jpg" },
];

const allLogos = [...partners, ...clients];

export default function TrustBar() {
    return (
        <section className="bg-white py-10 border-b border-gray-100/50 overflow-hidden relative">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white z-10 pointer-events-none" />

            <div className="container-max mb-6">
                <p className="text-center text-xs uppercase tracking-[0.25em] text-prose-muted font-heading font-semibold flex items-center justify-center gap-3">
                    <span className="w-8 h-px bg-slate/20" />
                    Trusted Technology Partners & Clients
                    <span className="w-8 h-px bg-slate/20" />
                </p>
            </div>

            <div className="relative">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...allLogos, ...allLogos, ...allLogos].map((item, i) => (
                        <div
                            key={`${item.name}-${i}`}
                            className="flex-shrink-0 mx-4 lg:mx-8 flex items-center justify-center px-3 py-2 rounded-xl hover:bg-navy/[0.03] transition-all duration-300 group cursor-pointer"
                        >
                            <Image
                                src={item.logo}
                                alt={item.name}
                                width={80}
                                height={50}
                                className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-300 h-10 w-auto"
                            />
                        </div>
                    ))}
                </div>
                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none z-20" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-20" />
            </div>
        </section>
    );
}
