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
        <section className="bg-white py-12 border-b border-gray-100/50 overflow-hidden relative">
            <div className="container-max mb-8">
                <p className="text-center text-sm uppercase tracking-[0.2em] text-navy font-heading font-bold flex items-center justify-center gap-3">
                    <span className="w-10 h-[2px] bg-saffron/50 rounded-full" />
                    Trusted Technology Partners & Clients
                    <span className="w-10 h-[2px] bg-saffron/50 rounded-full" />
                </p>
            </div>

            <div className="relative">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...allLogos, ...allLogos, ...allLogos].map((item, i) => (
                        <div
                            key={`${item.name}-${i}`}
                            className="flex-shrink-0 mx-5 lg:mx-8 flex items-center justify-center px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-100/60 hover:border-cyan/30 hover:shadow-md hover:bg-white transition-all duration-300 group cursor-pointer"
                        >
                            <Image
                                src={item.logo}
                                alt={item.name}
                                width={120}
                                height={70}
                                className="object-contain transition-transform duration-300 group-hover:scale-110 h-14 w-auto"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
