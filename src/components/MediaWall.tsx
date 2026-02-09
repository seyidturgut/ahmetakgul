"use client";

import React from "react";
import { motion } from "framer-motion";

const logos = [
    { name: "TRT Haber", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
    { name: "Hürriyet", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
    { name: "HaberTürk", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
    { name: "CNN Türk", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
    { name: "Sabah", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
    { name: "A Haber", grayscale: "filter grayscale opacity-50", color: "group-hover:grayscale-0 group-hover:opacity-100" },
];

export default function MediaWall() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <p className="text-sm font-bold text-medical-teal tracking-widest uppercase mb-4">BASINDA BİZ</p>
                    <h2 className="text-2xl font-bold text-medical-dark/40">Ulusal ve Uluslararası Medya Paylaşımları</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center">
                    {logos.map((logo, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group flex justify-center cursor-help"
                        >
                            <div className={`text-xl font-black transition-all duration-300 ${logo.grayscale} ${logo.color} text-medical-dark`}>
                                {logo.name}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
