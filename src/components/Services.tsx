"use client";

import { motion } from "framer-motion";
import { Heart, Music, Trophy, User, Camera, Briefcase, ArrowRight } from "lucide-react";

const services = [
    {
        title: "Mariage & Baptême",
        description: "Capture élégante et spontanée de vos moments les plus précieux. Une narration visuelle qui immortalise l&apos;amour et les émotions de vos célébrations familiales.",
        icon: Heart,
        color: "text-rose-500",
        bg: "group-hover:bg-rose-500/10",
    },
    {
        title: "Concerts & Événements",
        description: "Saisir l&apos;énergie brute de la scène. Des clichés dynamiques qui retransmettent l&apos;ambiance, les jeux de lumières et la passion des artistes et du public.",
        icon: Music,
        color: "text-purple-500",
        bg: "group-hover:bg-purple-500/10",
    },
    {
        title: "Photographie Sportive",
        description: "Action, vitesse et précision. Immortalisant l&apos;effort, la détermination et les moments décisifs de vos compétitions et performances athlétiques.",
        icon: Trophy,
        color: "text-emerald-500",
        bg: "group-hover:bg-emerald-500/10",
    },
    {
        title: "Vidéographie & Montage",
        description: "Production de contenus vidéo de haute qualité. Du tournage au montage final, nous donnons vie à vos projets avec une approche cinématographique.",
        icon: Camera,
        color: "text-amber-500",
        bg: "group-hover:bg-amber-500/10",
    },
    {
        title: "Événements d&apos;Entreprise",
        description: "Couverture professionnelle de vos séminaires, congrès et lancements de produits. Des images de qualité pour renforcer votre communication institutionnelle.",
        icon: Briefcase,
        color: "text-slate-500",
        bg: "group-hover:bg-slate-500/10",
    },
    {
        title: "Portraits Professionnels",
        description: "Séances de portrait en studio ou en extérieur pour particuliers et professionnels.",
        icon: User,
        color: "text-accent",
        bg: "group-hover:bg-accent/10",
    },
];

const Services = () => {
    return (
        <section id="services" className="py-12 md:py-20 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4 block"
                    >
                        Expertise
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold tracking-tight"
                    >
                        Nos <span className="text-accent font-serif">Services</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className={`group p-10 border border-foreground/5 rounded-[2.5rem] transition-all duration-500 ${service.bg} hover:border-accent/20`}
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-white shadow-xl shadow-black/5 flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                                <service.icon className={`w-8 h-8 ${service.color}`} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-foreground/80 font-semibold leading-relaxed mb-8">
                                {service.description}
                            </p>

                            <a href="#contact" className="inline-flex items-center gap-2 text-accent font-bold text-sm uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                                Demander un devis <ArrowRight className="w-4 h-4" />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
