"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Phone } from "lucide-react";

export default function CTA() {
    return (
        <section id="contact" className="py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-medical-teal rounded-4xl p-12 lg:p-20 overflow-hidden relative"
                >
                    {/* Decorative shapes */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-medical-turquoise/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                                Sağlığınız İçin İlk <br />
                                <span className="text-medical-turquoise">Adımı Bugün Atın</span>
                            </h2>
                            <p className="text-xl text-white/70 mb-12 leading-relaxed">
                                Modern tıp teknolojileri ve uzman kadromuzla yanınızdayız.
                                Online randevu alabilir veya bizi arayabilirsiniz.
                            </p>

                            <div className="flex flex-wrap gap-6">
                                <button className="bg-white text-medical-teal px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-medical-mint transition-all flex items-center gap-3">
                                    <Calendar size={22} /> Hemen Randevu Al
                                </button>
                                <a
                                    href="tel:+905324884474"
                                    className="bg-transparent text-white border-2 border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-3"
                                >
                                    <Phone size={22} /> +90 (532) 488 44 74
                                </a>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                            <h3 className="text-2xl font-bold text-white mb-6">Poliklinik Saatleri</h3>
                            <div className="space-y-4">
                                {[
                                    { day: "Pazartesi - Cuma", time: "09:00 - 18:00" },
                                    { day: "Cumartesi", time: "10:00 - 14:00" },
                                    { day: "Pazar", time: "Kapalı" }
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between items-center text-white/80 py-3 border-b border-white/5 last:border-0">
                                        <span className="font-medium">{item.day}</span>
                                        <span className="font-bold text-white">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 p-4 bg-medical-turquoise/20 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-medical-teal">
                                    <ShieldCheckIcon />
                                </div>
                                <p className="text-sm text-white font-medium">Acil durumlar için 7/24 ulaşılabilir teknik altyapı.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function ShieldCheckIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></svg>
    );
}
