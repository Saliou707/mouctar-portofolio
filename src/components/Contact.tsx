"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Send, MessageCircle } from "lucide-react";

import { useState } from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        type: "Photographie de Mariage",
        date: "",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `*Nouvelle Demande via Portfolio* 📸\n\n👤 *Nom*: ${formData.name}\n📧 *Email*: ${formData.email}\n🎯 *Projet*: ${formData.type}\n📅 *Date*: ${formData.date}\n\n📝 *Message*:\n${formData.message}`;
        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/224627634801?text=${encodedText}`, "_blank");
    };

    return (
        <section id="contact" className="py-12 md:py-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24">

                    {/* Left Side: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center"
                    >
                        <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-6 block">
                            Contactez-nous
                        </span>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
                            Prêt à marquer <br /> <span className="text-accent font-serif italic text-4xl md:text-6xl lg:text-8xl">l’histoire ?</span>
                        </h2>
                        <p className="text-lg font-semibold text-foreground/80 mb-12 max-w-lg leading-relaxed">
                            Basé à Conakry, disponible pour des projets en Guinée et à l&apos;international. Que ce soit pour un mariage, un concert ou un projet créatif, discutons de la meilleure façon de capturer votre vision.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                            {[
                                { icon: MessageCircle, label: "WhatsApp", value: "+224 627 63 48 01", href: "https://wa.me/224627634801" },
                                { icon: Phone, label: "Téléphone", value: "+224 627 63 48 01", href: "tel:+224627634801" },
                                { icon: MapPin, label: "Localisation", value: "Conakry, Guinée", href: "#" },
                                { icon: Instagram, label: "Instagram", value: "@dj_moctar_barry", href: "https://www.instagram.com/dj_moctar_barry_01_61?igsh=MXY4dW13aWE3ZXB3aA==" },
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    className="p-6 rounded-[2rem] bg-foreground/5 border border-foreground/5 hover:border-accent/30 transition-all duration-500 group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm group-hover:bg-accent group-hover:text-white transition-colors duration-500">
                                        <item.icon className="w-5 h-5" strokeWidth={1.5} />
                                    </div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-1">{item.label}</h4>
                                    <p className="text-sm font-medium">{item.value}</p>
                                </a>
                            ))}
                        </div>

                        {/* Email Shortcut */}
                        <a
                            href="mailto:barrymamadoumouctra444@gmail.com"
                            className="flex items-center gap-4 p-6 rounded-[2.5rem] bg-accent/10 border border-accent/20 hover:bg-accent/20 transition-all duration-500 group max-w-md"
                        >
                            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                                <Mail className="w-6 h-6" fill="white" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Envoyez un Email</h4>
                                <p className="text-xs text-accent font-medium">Réponse rapide garantie</p>
                            </div>
                        </a>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-black/5 border border-foreground/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -z-10" />

                            <form className="space-y-8" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 ml-1">Nom / Entreprise</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Ex: Amadou Diop"
                                            required
                                            className="w-full px-6 py-4 rounded-2xl bg-foreground/[0.03] border border-transparent focus:border-accent/40 focus:bg-white transition-all outline-none font-semibold"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 ml-1">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="votr@email.com"
                                            required
                                            className="w-full px-6 py-4 rounded-2xl bg-foreground/[0.03] border border-transparent focus:border-accent/40 focus:bg-white transition-all outline-none font-semibold"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 ml-1">Type d&apos;Événement</label>
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 rounded-2xl bg-foreground/[0.03] border border-transparent focus:border-accent/40 focus:bg-white transition-all outline-none font-semibold appearance-none cursor-pointer"
                                        >
                                            <option>Photographie de Mariage</option>
                                            <option>Couverture de Concert</option>
                                            <option>Événement Sportif</option>
                                            <option>Production Vidéo / Montage</option>
                                            <option>Autre prestation</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 ml-1">Date Souhaitée</label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 rounded-2xl bg-foreground/[0.03] border border-transparent focus:border-accent/40 focus:bg-white transition-all outline-none font-semibold text-foreground/60 focus:text-foreground"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40 ml-1">Votre Message</label>
                                    <textarea
                                        rows={5}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Décrivez-nous votre projet en quelques mots..."
                                        required
                                        className="w-full px-6 py-4 rounded-3xl bg-foreground/[0.03] border border-transparent focus:border-accent/40 focus:bg-white transition-all outline-none font-semibold resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-5 bg-accent text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
                                >
                                    Envoyer la demande
                                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
