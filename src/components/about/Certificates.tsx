"use client";

import React from "react";
import { motion } from "framer-motion";



export default function Certificates() {
    return (
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-medical-dark mb-4">Üyelikler ve Sertifikalar</h2>
                    <p className="text-medical-dark/50">Uluslararası standartlarda tıp ve cerrahi toplulukları.</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-medical-teal text-white text-center shadow-premium"
                    >
                        <h4 className="font-bold text-xl mb-2">Yılın En İyi Cerrahı Ödülü</h4>
                        <p className="text-white/70 text-sm">Geniuses World Record Association</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-3xl bg-medical-turquoise text-white text-center shadow-premium"
                    >
                        <h4 className="font-bold text-xl mb-2">Young Lymphologist Award</h4>
                        <p className="text-white/70 text-sm">European Society of Lymphology</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-3xl bg-slate-50 border border-medical-mint/30 flex flex-col items-center justify-center text-center group hover:bg-white hover:shadow-premium transition-all duration-500"
                    >
                        <span className="text-medical-dark/60 group-hover:text-medical-teal font-bold transition-colors">
                            Yaşam Boyu Tıp Onur Ödülü
                        </span>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="p-8 rounded-3xl bg-slate-50 border border-medical-mint/30 flex flex-col items-center justify-center text-center group hover:bg-white hover:shadow-premium transition-all duration-500"
                    >
                        <span className="text-medical-dark/60 group-hover:text-medical-teal font-bold transition-colors">
                            Cerrahpaşa Akademik Başarı Ödülü
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
