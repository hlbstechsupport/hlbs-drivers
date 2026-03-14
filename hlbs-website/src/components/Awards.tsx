"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const awards = [
    "National Productivity & Innovation Award 2014",
    "National Productivity & Innovation Award 2015",
    "Indian Achievers Award",
];

export default function Awards() {
    return (
        <section className="section-padding bg-offwhite">
            <div className="container-max">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Award Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative rounded-2xl overflow-hidden shadow-xl"
                    >
                        <Image
                            src="/images/awards/achievers-award.jpg"
                            alt="Awards & Achievements"
                            width={600}
                            height={400}
                            className="w-full h-auto object-cover"
                        />
                    </motion.div>

                    {/* Award Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="section-label">Recognition</p>
                        <h2 className="heading-lg text-navy mb-8">
                            Awards & <span className="gradient-text">Achievements</span>
                        </h2>

                        <div className="space-y-4">
                            {awards.map((award, i) => (
                                <motion.div
                                    key={award}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100/50"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center flex-shrink-0">
                                        <Trophy size={24} className="text-saffron" />
                                    </div>
                                    <p className="font-heading font-bold text-navy">{award}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
