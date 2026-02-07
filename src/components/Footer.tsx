"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, Music, Mail, Phone, MapPin, ArrowUp, Heart } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-[#0F172A] text-white pt-12 md:pt-20 pb-10 px-6 overflow-hidden relative">
            {/* Decorative Background Element */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-serif font-bold text-accent">Mouctar Barry</h3>
                        <p className="text-white/80 font-semibold leading-relaxed text-sm">
                            Capturer l&apos;âme authentique de chaque moment. De la Guinée à l&apos;international, nous sublimons vos souvenirs les plus précieux.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="https://www.instagram.com/dj_moctar_barry_01_61?igsh=MXY4dW13aWE3ZXB3aA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.facebook.com/share/1GWyHMMfK5/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="https://www.tiktok.com/@amevents04?_r=1&_t=ZN-93V9BuAACcY" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300">
                                <Music className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Navigation</h4>
                        <ul className="space-y-4 text-sm text-white/60 font-light">
                            <li><a href="#" className="hover:text-accent transition-colors">Accueil</a></li>
                            <li><a href="#about" className="hover:text-accent transition-colors">À Propos</a></li>
                            <li><a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Nos Services</h4>
                        <ul className="space-y-4 text-sm text-white/60 font-light">
                            <li>Photographie de Mariage</li>
                            <li>Couverture Événementielle</li>
                            <li>Shooting Studio & Extérieur</li>
                            <li>Vidéographie & Montage</li>
                            <li>Formation Photo</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Nous Trouver</h4>
                        <ul className="space-y-6 text-sm text-white/60 font-light">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
                                <span>Conakry, Guinée<br />Disponible à l&apos;international</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
                                <a href="tel:+224627634801" className="hover:text-white transition-colors">+224 627 63 48 01</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
                                <a href="mailto:barrymamadoumouctra444@gmail.com" className="hover:text-white transition-colors break-all">barrymamadoumouctra444@gmail.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/40 tracking-wider text-center md:text-left">
                        © {currentYear} Mouctar Barry. Tous droits réservés.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors group"
                    >
                        Remonter
                        <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
