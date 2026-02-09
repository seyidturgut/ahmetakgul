"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Eye, Heart } from "lucide-react";

const values = [
    {
        title: "Etik Değerler",
        description: "Hipokrat yeminine sadık kalarak, her şeyden önce hastanın yararını gözetiyoruz.",
        icon: ShieldCheck
    },
    {
        title: "İnovasyon",
        description: "Dünyadaki en güncel tıbbi teknolojileri ve cerrahi yöntemleri takip ediyoruz.",
        icon: Zap
    },
    {
        title: "Şeffaflık",
        description: "Tüm tedavi süreçlerinde hastamızı ve ailesini en açık şekilde bilgilendiriyoruz.",
        icon: Eye
    },
    {
        title: "Şefkat",
        description: "Hastalık sürecinin her anında hastamıza insani ve sıcak bir yaklaşımla destek oluyoruz.",
        icon: Heart
    }
];

export default function ValuesSection() {
    return (
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-medical-dark mb-6">Temel İlkelerimiz</h2>
                    <p className="text-xl text-medical-dark/60 leading-relaxed">
                        Hekimlik pratiğimizin temelini oluşturan, bizi biz yapan vazgeçilmez değerlerimiz.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-10 rounded-4xl bg-white border border-medical-mint/30 shadow-premium hover:shadow-premium-hover hover:border-medical-turquoise/30 transition-all group"
                        >
                            <div className="w-16 h-16 bg-medical-teal/5 rounded-2xl flex items-center justify-center text-medical-teal mb-8 group-hover:scale-110 transition-transform">
                                <value.icon size={30} />
                            </div>
                            <h3 className="text-2xl font-bold text-medical-dark mb-4">{value.title}</h3>
                            <p className="text-medical-dark/60 leading-relaxed font-medium">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
