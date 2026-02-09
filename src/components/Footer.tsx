"use client";

import React from "react";
import { Mail, MapPin, Phone, Instagram, Twitter, Facebook, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <footer className="bg-medical-dark text-white pt-20 pb-10 overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-medical-turquoise rounded-2xl flex items-center justify-center">
                                <span className="text-white font-bold text-2xl">A</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-bold text-xl leading-none">PROF. DR. AHMET AKGÜL</span>
                                <span className="text-medical-turquoise font-medium text-xs tracking-wider">KALP VE DAMAR CERRAHİSİ</span>
                            </div>
                        </div>
                        <p className="text-white/50 leading-relaxed max-w-md mb-8">
                            Modern tıp dünyasının en güncel teknolojilerini, insani değerlerle birleştirerek
                            kalp ve damar sağlığınız için en doğru çözümleri sunuyoruz.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-medical-turquoise hover:text-white transition-all"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-8">Hızlı Menü</h4>
                        <ul className="space-y-4 text-white/60">
                            {["Hakkımızda", "Uzmanlık Alanları", "Hasta Yorumları", "Akademik Yayınlar", "İletişim"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-medical-turquoise transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h4 className="text-lg font-bold mb-8">İletişim</h4>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-medical-turquoise flex-shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    Karat 34 Rezidans, E-Blok Kat 2, <br />
                                    Bahçelievler, İstanbul
                                </p>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-medical-turquoise flex-shrink-0">
                                    <Phone size={20} />
                                </div>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    +90 (532) 488 44 74
                                </p>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-medical-turquoise flex-shrink-0">
                                    <Mail size={20} />
                                </div>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    info@ahmetakgul.com.tr
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/30 text-xs">
                        © 2025 Prof. Dr. Ahmet Akgül. Tüm hakları saklıdır.
                    </p>
                    <div className="flex gap-8 text-white/30 text-xs">
                        <a href="#" className="hover:text-white transition-colors">KVKK Aydınlatma Metni</a>
                        <a href="#" className="hover:text-white transition-colors">Çerez Politikası</a>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-medical-turquoise transition-all"
                    >
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
