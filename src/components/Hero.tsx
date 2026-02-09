"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, Shield } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 100]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);

    return (
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-medical-mint/20 -skew-x-12 translate-x-32 -z-10" />
            <motion.div
                style={{ y: y1 }}
                className="absolute top-40 right-20 w-64 h-64 bg-medical-turquoise/10 rounded-full blur-3xl -z-10"
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-20 left-10 w-96 h-96 bg-medical-teal/5 rounded-full blur-3xl -z-10"
            />

            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 bg-medical-mint/50 px-4 py-2 rounded-full mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-medical-turquoise animate-pulse" />
                            <span className="text-medical-teal font-semibold text-sm tracking-wide">YENİ NESİL KALP CERRAHİSİ</span>
                        </div>

                        <h1 className="text-6xl md:text-7xl font-bold text-medical-dark leading-tight mb-6">
                            Modern Tedaviyle <br />
                            <span className="text-medical-teal tracking-tight">Yaşama Yeni Bir Adım</span>
                        </h1>

                        <p className="text-xl text-medical-dark/70 leading-relaxed mb-10 max-w-xl">
                            Prof. Dr. Ahmet Akgül ile kalp ve damar cerrahisinde robotik yaklaşımlar ve
                            minimal invaziv tekniklerle sağlığınıza hızla kavuşun.
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                            <button className="bg-medical-teal text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-premium hover:bg-medical-turquoise hover:-translate-y-1 transition-all flex items-center gap-3">
                                Randevu Al <ArrowRight size={20} />
                            </button>
                            <button className="bg-white text-medical-teal border-2 border-medical-teal/10 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-medical-mint/30 transition-all">
                                Uzmanlık Alanları
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-medical-mint/50 pt-12">
                            <div className="flex flex-col gap-2">
                                <span className="text-3xl font-bold text-medical-teal">25+</span>
                                <span className="text-sm text-medical-dark/60 font-medium">Yıllık Deneyim</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-3xl font-bold text-medical-teal">15k+</span>
                                <span className="text-sm text-medical-dark/60 font-medium">Mutlu Hasta</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-3xl font-bold text-medical-teal">%99</span>
                                <span className="text-sm text-medical-dark/60 font-medium">Başarı Oranı</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] w-full max-w-xl mx-auto rounded-4xl overflow-hidden shadow-2xl border-8 border-white group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-medical-teal/40 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                            <Image
                                src="/ahmetakgul.webp"
                                alt="Prof. Dr. Ahmet Akgül"
                                fill
                                className="object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-1000"
                                priority
                            />
                            <div className="absolute inset-0 bg-slate-100 flex items-center justify-center -z-10">
                                <span className="text-slate-300 font-bold text-9xl select-none">DR</span>
                            </div>

                            {/* Floating Awards/Trust Panels */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 -right-8 glass-panel p-4 rounded-2xl shadow-premium z-20 flex items-center gap-3"
                            >
                                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-medical-dark opacity-60 font-bold uppercase">INTERNATIONAL</p>
                                    <p className="text-medical-teal font-bold text-sm leading-tight">Best Surgeon 2024</p>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-20 -left-10 glass-panel p-4 rounded-2xl shadow-premium z-20 flex items-center gap-3"
                            >
                                <div className="w-10 h-10 bg-medical-turquoise rounded-full flex items-center justify-center text-white">
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-medical-dark opacity-60 font-bold uppercase">GÜVENİLİR HİZMET</p>
                                    <p className="text-medical-teal font-bold text-sm leading-tight">FDA Onaylı Teknikler</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Scroll Indicator */}
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
                        >
                            <div className="w-6 h-10 border-2 border-medical-teal/20 rounded-full flex justify-center pt-2">
                                <div className="w-1 h-2 bg-medical-teal rounded-full" />
                            </div>
                            <span className="text-[10px] font-bold text-medical-teal/40 tracking-widest uppercase">KAYDIRIN</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
