"use client";

import React from "react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
    const phoneNumber = "905324884474";
    const message = encodeURIComponent("Merhaba, sitenizden ulaşıyorum yardımcı olabilir misiniz?");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 left-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
        >
            {/* Tooltip */}
            <div className="absolute left-16 bg-white text-medical-dark px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-medical-mint/30">
                WhatsApp ile Bize Ulaşın
            </div>

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.559.925 3.51 1.417 5.541 1.418 5.751 0 10.43-4.677 10.43-10.431 0-2.788-1.086-5.408-3.058-7.382s-4.594-3.06-7.383-3.06c-5.752 0-10.43 4.677-10.43 10.431 0 2.062.54 4.072 1.565 5.82l-1.026 3.745 3.861-1.011zm11.233-7.468c.311.155 1.841.907 2.126 1.011.285.103.493.155.701.465.207.311.207 1.241-.311 2.327-.518 1.085-2.071 2.067-3.004 2.121-.933.054-1.804.301-4.743-1.011-3.058-1.362-4.996-4.469-5.152-4.675-.155-.207-1.244-1.655-1.244-3.153s.777-2.227 1.056-2.528c.279-.301.611-.376.818-.376.207 0 .414 0 .596.008.193.008.454-.073.71.54.269.645.922 2.253.999 2.408.077.155.129.336.026.541-.103.206-.156.335-.311.517-.156.173-.326.386-.465.518-.155.155-.311.336-.134.646.176.31 1.011 1.677 2.164 2.703 1.485 1.321 2.73 1.731 3.111 1.938.381.206.601.181.829-.082.228-.264.974-1.127 1.233-1.513.259-.386.518-.311.87-.182l.001.001z" />
            </svg>
        </motion.a>
    );
}
