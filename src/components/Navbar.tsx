"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Kimdir?", href: "/kimdir" },
    { name: "Uzmanlıklar", href: "/#specialties" },
    { name: "Hasta Yorumları", href: "/#testimonials" },
    { name: "İletişim", href: "/#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Background change on scroll
            setIsScrolled(currentScrollY > 50);

            // Hide/Show on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <motion.nav
            initial={{ y: 0 }}
            animate={{ y: isVisible ? 0 : -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "py-4 bg-white/80 backdrop-blur-md shadow-premium border-b border-medical-mint/30"
                    : "py-6 bg-transparent"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-medical-teal rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-medical-teal font-bold text-lg leading-none">PROF. DR. AHMET AKGÜL</span>
                        <span className="text-medical-turquoise font-medium text-xs tracking-wider">KALP VE DAMAR CERRAHİSİ</span>
                    </div>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-medical-dark/70 hover:text-medical-teal font-medium transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-turquoise transition-all group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="tel:+905324884474"
                        className="flex items-center gap-2 text-medical-teal font-semibold hover:text-medical-turquoise transition-colors"
                    >
                        <Phone size={18} />
                        <span>+90 (532) 488 44 74</span>
                    </a>
                    <button className="bg-medical-teal text-white px-6 py-2.5 rounded-full font-semibold shadow-premium hover:bg-medical-turquoise hover:scale-105 transition-all">
                        Randevu Al
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-medical-teal"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-medical-mint overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-medical-dark font-semibold text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <hr className="border-medical-mint" />
                            <button className="bg-medical-teal text-white w-full py-4 rounded-2xl font-bold text-lg shadow-premium">
                                Randevu Al
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
