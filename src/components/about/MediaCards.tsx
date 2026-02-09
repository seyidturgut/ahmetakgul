"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, FileText, Newspaper } from "lucide-react";

const mediaItems = [
    {
        type: "TV Görüşmesi",
        title: "Minimal İnvaziv Yöntemlerle Kalp Cerrahisi",
        source: "HaberTürk TV",
        icon: Play
    },
    {
        type: "Haber",
        title: "Dünyada İlk: Beyin, Kalp ve Şah Damarı Aynı Anda",
        source: "Sabah Gazetesi",
        icon: Newspaper
    },
    {
        type: "Röportaj",
        title: "Bakırköy'ün Dr. House'u Olarak Anılan Türk Cerrah",
        source: "Hürriyet Gazetesi",
        icon: Newspaper
    },
    {
        type: "Bilimsel Yayın",
        title: "Akgül Tekniği: Varis Tedavisinde Yeni Çığır",
        source: "International Medical Journals",
        icon: FileText
    }
];

export default function MediaCards() {
    return (
        <section className="py-32 bg-slate-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-medical-dark mb-4 text-left">Medyada Biz</h2>
                        <p className="text-xl text-medical-dark/50">Güncel paylaşımlar ve basın yansımaları.</p>
                    </div>
                    <button className="text-medical-teal font-bold flex items-center gap-2 hover:gap-4 transition-all">
                        Tüm Yayınları Gör <ArrowUpRight size={20} />
                    </button>
                </div>

                <motion.div
                    drag="x"
                    dragConstraints={{ left: -1000, right: 0 }}
                    className="flex gap-8 cursor-grab active:cursor-grabbing"
                >
                    {mediaItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className="min-w-[320px] md:min-w-[400px] bg-white p-8 rounded-4xl shadow-premium border border-medical-mint/20 group hover:shadow-premium-hover transition-all"
                        >
                            <div className="w-14 h-14 bg-medical-teal/5 rounded-2xl flex items-center justify-center text-medical-teal mb-8 group-hover:bg-medical-teal group-hover:text-white transition-colors duration-500">
                                <item.icon size={24} />
                            </div>
                            <span className="text-medical-turquoise font-bold text-xs tracking-widest uppercase mb-4 block">
                                {item.type}
                            </span>
                            <h3 className="text-2xl font-bold text-medical-dark mb-4 leading-snug group-hover:text-medical-teal transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-medical-dark/50 font-medium">
                                {item.source}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
