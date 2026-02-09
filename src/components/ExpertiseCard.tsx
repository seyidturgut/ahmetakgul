"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpertiseCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    color: string;
    index: number;
}

export default function ExpertiseCard({ title, description, icon: Icon, color, index }: ExpertiseCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative p-8 bg-white rounded-3xl border border-medical-mint/30 shadow-premium hover:shadow-premium-hover transition-all cursor-pointer overflow-hidden"
        >
            {/* Background Accent */}
            <div
                className={cn(
                    "absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-700",
                    color
                )}
            />

            <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110",
                "bg-medical-mint text-medical-teal group-hover:bg-medical-teal group-hover:text-white"
            )}>
                <Icon size={28} />
            </div>

            <h3 className="text-xl font-bold text-medical-dark mb-4 group-hover:text-medical-teal transition-colors">
                {title}
            </h3>

            <p className="text-medical-dark/60 leading-relaxed text-sm">
                {description}
            </p>

            <div className="mt-8 flex items-center gap-2 text-medical-teal font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Detaylı Bilgi</span>
                <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    →
                </motion.span>
            </div>
        </motion.div>
    );
}
