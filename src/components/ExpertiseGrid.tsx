"use client";

import React from "react";
import { motion } from "framer-motion";
import ExpertiseCard from "./ExpertiseCard";
import {
    Heart,
    Activity,
    Stethoscope,
    Layers,
    Microscope,
    ShieldCheck
} from "lucide-react";

const specialties = [
    {
        title: "Kalp Kapak Cerrahisi",
        description: "Minimal invaziv yöntemlerle kapak onarımı ve değişimi, hızlı iyileşme süreci.",
        icon: Heart,
        color: "bg-red-500",
    },
    {
        title: "Robotik Cerrahi",
        description: "En ileri teknoloji ile göğüs kafesi açılmadan yapılan hassas operasyonlar.",
        icon: Activity,
        color: "bg-blue-500",
    },
    {
        title: "Varis Tedavisi",
        description: "Lazer ve radyofrekans teknikleri ile ağrısiz, dikişsiz damar tedavileri.",
        icon: Layers,
        color: "bg-medical-turquoise",
    },
    {
        title: "Aort Cerrahisi",
        description: "Aort anevrizması ve diseksiyonlarında hayati önem taşıyan uzman müdahaleler.",
        icon: ShieldCheck,
        color: "bg-medical-teal",
    },
    {
        title: "Lenfödem Tedavisi",
        description: "Kompleks boşaltıcı fizyoterapi ve cerrahi yaklaşımlarla lenf akışı yönetimi.",
        icon: Microscope,
        color: "bg-emerald-500",
    },
    {
        title: "Bypass Ameliyatları",
        description: "Çalışan kalpte veya küçük kesilerle koroner arter bypass operasyonları.",
        icon: Stethoscope,
        color: "bg-indigo-500",
    },
];

export default function ExpertiseGrid() {
    return (
        <section id="specialties" className="py-24 bg-slate-50/50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-medical-dark mb-6"
                    >
                        Tıbbi Uzmanlık Alanları
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-medical-dark/60 leading-relaxed"
                    >
                        Uluslararası standartlarda, modern tıp teknolojileri kullanılarak gerçekleştirilen
                        tedavi yöntemleri ve uzmanlık alanlarımız.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {specialties.map((item, index) => (
                        <ExpertiseCard key={index} {...item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
