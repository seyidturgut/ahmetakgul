"use client";

import React from "react";
import { motion } from "framer-motion";

const timelineData = [
    {
        year: "1997",
        title: "Tıp Fakültesi Mezuniyeti",
        description: "Ankara Üniversitesi Tıp Fakültesi'nden mezun olarak doktorluk unvanını aldı.",
        type: "education"
    },
    {
        year: "2000 - 2003",
        title: "Houston Methodist, ABD",
        description: "Dünyanın en ünlü cerrahı Prof. Dr. Michael DeBakey'in yanında asistanlık ve yapay kalp çalışmaları yaptı.",
        type: "international"
    },
    {
        year: "2004 - 2011",
        title: "Türkiye Klinikleri Editörlüğü",
        description: "Türkiye'nin en büyük tıbbi yayıncılık kurumunda Baş Editör olarak görev yaparak bilimsel literatüre katkı sağladı.",
        type: "academic"
    },
    {
        year: "2009",
        title: "Klinik Kuruculuğu",
        description: "Bakırköy Dr. Sadi Konuk EAH Kalp ve Damar Cerrahisi Kliniği'ni kurdu ve Kurucu Klinik Şefi oldu.",
        type: "milestone"
    },
    {
        year: "2018 - Günümüz",
        title: "Dekanlık & Profesörlük",
        description: "İstanbul Üniversitesi-Cerrahpaşa Sağlık Bilimleri Fakültesi Dekanı ve Gerontoloji Bölüm Başkanı olarak görevini sürdürmektedir.",
        type: "current"
    }
];

export default function Timeline() {
    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-medical-dark mb-6">Akademik ve Cerrahi Yolculuk</h2>
                    <p className="text-xl text-medical-dark/60">Hekimlik sanatında mükemmelliğe adanmış bir ömür.</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-medical-teal/10 -translate-x-1/2" />

                    <div className="space-y-20">
                        {timelineData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center relative`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-1/2 top-0 md:top-auto w-4 h-4 bg-medical-turquoise rounded-full -translate-x-1/2 shadow-[0_0_15px_rgba(32,172,189,0.5)] z-10" />

                                {/* Content Side */}
                                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-20" : "md:pl-20"} pl-10 md:pl-0`}>
                                    <div className="bg-white p-8 rounded-3xl shadow-premium border border-medical-mint/30 hover:shadow-premium-hover transition-all group">
                                        <span className="text-medical-turquoise font-bold text-sm tracking-widest uppercase mb-2 block">{item.year}</span>
                                        <h3 className="text-2xl font-bold text-medical-dark mb-4 group-hover:text-medical-teal transition-colors">{item.title}</h3>
                                        <p className="text-medical-dark/60 leading-relaxed font-medium">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Empty Side (Desktop) */}
                                <div className="hidden md:block w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
