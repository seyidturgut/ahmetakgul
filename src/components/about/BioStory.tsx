"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function BioStory() {
    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-4xl bg-slate-100 overflow-hidden relative shadow-2xl border-8 border-white">
                            <Image
                                src="/hikmet-akgul.jpg"
                                alt="Prof. Dr. Hikmet Akgül"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-medical-dark/20 to-transparent" />
                        </div>

                        {/* Glass Quote Card */}
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-10 -right-10 md:right-0 max-w-sm bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-premium border border-white/20"
                        >
                            <Quote className="text-medical-turquoise mb-4" size={40} />
                            <p className="text-medical-dark font-medium italic text-lg leading-relaxed">
                                &quot;Hekimlik sadece bir meslek değil, bir hayatın sorumluluğunu omuzlayan yüce bir sanattır.&quot;
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Narrative Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="inline-block p-2 px-4 bg-medical-mint rounded-xl text-medical-teal font-bold text-sm tracking-wider uppercase">
                            BABA MESLEĞİNDEN AKADEMİYE
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-medical-dark leading-tight">
                            Bilim, Vicdan ve <br />
                            Tecrübenin Kesişimi
                        </h2>

                        <p className="text-xl text-medical-dark/70 leading-relaxed font-medium">
                            Prof. Dr. Hikmet Akgül&apos;den devralınan cerrahi mirası, dünya standartlarında inovatif yöntemlerle geleceğe taşıyoruz.
                        </p>

                        <div className="space-y-6 text-medical-dark/60 leading-relaxed">
                            <p>
                                Ankara Atatürk Anadolu Lisesi ve Ankara Üniversitesi Tıp Fakültesi ile başlayan yolculuk, dünyanın en prestijli kalp merkezlerinden Houston Methodist&apos;te Michael DeBakey ile devam etti. Bu süreçte cerrahlığın sadece bir teknik operasyon değil, bir &quot;vücudun bütünsel sağlığına hakimiyet&quot; sanatı olduğunu öğrendim.
                            </p>
                            <p>
                                Bugün İstanbul Üniversitesi - Cerrahpaşa bünyesinde yürüttüğüm Dekanlık ve Bölüm Başkanlığı görevlerimin yanı sıra, kliniğimizde yaşlanma bilimi (Gerontoloji) ve damar anti-aging yaklaşımlarını cerrahi başarımızla entegre ediyoruz.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div>
                                <h4 className="text-4xl font-bold text-medical-teal mb-2">48K</h4>
                                <p className="text-sm font-medium text-medical-dark/50 uppercase tracking-widest">TOPLAM AMELİYAT</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-bold text-medical-teal mb-2">30K+</h4>
                                <p className="text-sm font-medium text-medical-dark/50 uppercase tracking-widest">VARİS TEDAVİSİ</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
