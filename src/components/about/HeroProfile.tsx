"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, Calendar, Award } from "lucide-react";

export default function HeroProfile() {
    return (
        <section className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden flex items-center bg-slate-50">
            {/* Animated Background Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0],
                    y: [0, -30, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-medical-turquoise/10 rounded-full blur-[120px] -z-10"
            />
            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.4, 0.2],
                    x: [0, -40, 0],
                    y: [0, 60, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-10 left-[5%] w-[600px] h-[600px] bg-medical-teal/5 rounded-full blur-[100px] -z-10"
            />

            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Portrait Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] w-full max-w-lg mx-auto rounded-4xl overflow-hidden shadow-2xl border-8 border-white group">
                            <Image
                                src="/ahmetakgul.webp"
                                alt="Prof. Dr. Ahmet Akgül"
                                fill
                                className="object-cover object-top hover:scale-105 transition-transform duration-1000"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-medical-dark/40 to-transparent opacity-60" />
                        </div>

                        {/* Floating Trust Panels */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.8, type: "spring" }}
                            className="absolute -bottom-6 -right-6 md:right-0 bg-white p-6 rounded-3xl shadow-premium border border-medical-mint/30 z-20"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-medical-teal/10 rounded-2xl flex items-center justify-center text-medical-teal">
                                    <Award size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-medical-dark/50 font-medium">Uluslararası Ödüllü</p>
                                    <p className="text-medical-teal font-bold">25+ Yıllık Tecrübe</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <div className="space-y-2 mb-6">
                            <p className="text-medical-turquoise font-bold tracking-[0.2em] uppercase text-sm">KALP VE DAMAR CERRAHİSİ UZMANI</p>
                            <p className="text-medical-dark/40 font-bold tracking-[0.1em] uppercase text-xs">CERRAHPAŞA SAĞLIK BİLİMLERİ FAKÜLTESİ DEKANI</p>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-medical-dark mb-6 leading-tight">
                            Prof. Dr. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-teal to-medical-turquoise">
                                Ahmet Akgül
                            </span>
                        </h1>
                        <p className="text-xl text-medical-dark/60 mb-10 leading-relaxed max-w-xl">
                            Robotik cerrahi ve minimal invaziv tekniklerde öncü,
                            modern tıbbın sınırlarını zorlayan ve kalp sağlığınızı en üst düzey teknolojilerle koruyan seçkin bir vizyon.
                        </p>

                        <div className="flex flex-wrap gap-6 mb-12">
                            <button className="bg-medical-teal text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-medical-turquoise hover:scale-105 transition-all flex items-center gap-3 group">
                                <Calendar size={22} className="group-hover:rotate-12 transition-transform" />
                                Hemen Randevu Al
                            </button>
                            <button className="bg-white text-medical-teal border border-medical-teal/10 px-10 py-5 rounded-2xl font-bold text-lg shadow-premium hover:bg-slate-50 transition-all">
                                Akademik Geçmiş
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-medical-dark/30"
            >
                <span className="text-xs font-bold tracking-widest uppercase">KAYDIR</span>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    );
}
