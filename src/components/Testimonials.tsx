"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        name: "Ayşe Yılmaz",
        role: "Hasta",
        content: "Prof. Dr. Ahmet Akgül hocamın gerçekleştirdiği robotik kalp ameliyatı sayesinde 4 gün içinde normal hayatıma döndüm. Kendisine ve ekibine sonsuz teşekkürler.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse"
    },
    {
        name: "Mehmet Demir",
        role: "Hasta",
        content: "Yıllardır çektiğim varis ağrılarımdan Ahmet Bey'in uyguladığı lazer tedavisi ile kurtuldum. Hem estetik olarak hem de sağlık olarak çok memnunum.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehmet"
    },
    {
        name: "Selin Kaya",
        role: "Hasta Yakını",
        content: "Babamın aort ameliyatındaki titizliği ve bizleri her adımda bilgilendirmesi harikaydı. Güven verici tavrı her şeye değer.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Selin"
    }
];

export default function Testimonials() {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="testimonials" className="py-24 overflow-hidden bg-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-5 gap-16 items-center">
                    {/* Header Info */}
                    <div className="lg:col-span-2">
                        <h2 className="text-4xl md:text-5xl font-bold text-medical-dark mb-8 leading-tight">
                            Hastalarımızın <br />
                            <span className="text-medical-teal underline decoration-medical-turquoise/30">Deneyimleri</span>
                        </h2>
                        <p className="text-lg text-medical-dark/60 mb-10 leading-relaxed">
                            Daha önce tedavi olan binlerce hastamızın geri bildirimleri, bizim için en büyük motivasyon kaynağıdır.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={prev}
                                className="w-14 h-14 rounded-full border border-medical-mint flex items-center justify-center text-medical-teal hover:bg-medical-teal hover:text-white transition-all shadow-premium"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={next}
                                className="w-14 h-14 rounded-full border border-medical-mint flex items-center justify-center text-medical-teal hover:bg-medical-teal hover:text-white transition-all shadow-premium"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        {/* Overall Rating */}
                        <div className="mt-12 p-6 bg-medical-mint/20 rounded-3xl border border-medical-mint/30 inline-flex items-center gap-4">
                            <div className="text-3xl font-bold text-medical-teal">4.9/5</div>
                            <div className="flex flex-col">
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                                </div>
                                <span className="text-xs font-bold text-medical-dark/50 uppercase">Google Yorumları</span>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Card */}
                    <div className="lg:col-span-3 relative h-[400px] flex items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="bg-white p-12 rounded-4xl shadow-2xl shadow-medical-teal/5 border border-medical-mint/30 relative"
                            >
                                <div className="absolute top-8 right-8 text-medical-mint">
                                    <Quote size={80} fill="currentColor" opacity={0.3} />
                                </div>

                                <div className="flex gap-4 mb-8">
                                    {[...Array(testimonials[index].rating)].map((_, i) => (
                                        <Star key={i} size={20} className="text-yellow-500" fill="currentColor" />
                                    ))}
                                </div>

                                <p className="text-2xl text-medical-dark leading-relaxed font-medium mb-10 italic">
                                    &quot;{testimonials[index].content}&quot;
                                </p>

                                <div className="flex items-center gap-4 border-t border-medical-mint/50 pt-8">
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-medical-mint">
                                        <Image
                                            src={testimonials[index].image}
                                            alt={testimonials[index].name}
                                            className="w-full h-full object-cover"
                                            width={64}
                                            height={64}
                                        />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-medical-teal">{testimonials[index].name}</h4>
                                        <p className="text-sm text-medical-dark/50 font-bold">{testimonials[index].role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Background Decoration */}
                        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-medical-turquoise/5 rounded-full blur-3xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
}
