"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Calendar, Globe } from "lucide-react";

const stats = [
    {
        label: "Yıllık Deneyim",
        value: "25+",
        icon: Calendar,
        description: "Kalp ve damar cerrahisinde çeyrek asırlık tecrübe."
    },
    {
        label: "Başarılı Operasyon",
        value: "15.000+",
        icon: Users,
        description: "Binlerce hastanın hayatına dokunan iyileşme hikayeleri."
    },
    {
        label: "Uluslararası Ödül",
        value: "12",
        icon: Award,
        description: "Dünya standartlarında tanınan cerrahi başarılar."
    },
    {
        label: "Yayınlanmış Makale",
        value: "150+",
        icon: Globe,
        description: "Bilime katkı sağlayan akademik araştırmalar."
    }
];

export default function Stats() {
    return (
        <section className="py-24 bg-medical-teal text-white overflow-hidden relative">
            {/* Decorative light effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(32,172,189,0.1),transparent)]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-medical-turquoise/30 transition-colors">
                                <stat.icon size={32} className="text-medical-turquoise" />
                            </div>
                            <h3 className="text-5xl font-bold mb-2 tracking-tight">
                                {stat.value}
                            </h3>
                            <p className="text-lg font-semibold text-medical-turquoise/80 mb-4">
                                {stat.label}
                            </p>
                            <p className="text-sm text-white/60 leading-relaxed max-w-[200px]">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
