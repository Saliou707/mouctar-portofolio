"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { MessageSquare, Calendar, Camera, Wand2, Download, Check, Heart, Eye, Target, ArrowRight, Star, Quote } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-12 md:py-20 px-6 bg-[#FFFBF2]/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center mb-12 md:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-accent/10 rounded-[3rem] rotate-2 -z-10 group-hover:rotate-1 transition-transform duration-500" />
                <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/10">
                  <Image
                    src="/mouctar-about.jpg"
                    alt="Mouctar Barry"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-6 block">
                À Propos de moi
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 md:mb-8 leading-tight">
                Je suis <span className="text-accent">Mouctar Barry</span>
              </h2>
              <h3 className="text-2xl font-serif text-foreground/80 mb-8 italic">Photographe Professionnel</h3>
              <div className="space-y-6 text-lg font-semibold text-foreground/80 leading-relaxed">
                <p>
                  Artiste visuel spécialisé dans la photographie et la vidéographie événementielle, je mets mon expertise au service de vos moments les plus marquants : mariages, célébrations culturelles, concerts et événements corporate.
                </p>
                <p>
                  Mon objectif est de capturer chaque émotion avec précision, créativité et rigueur technique, afin d&apos;offrir des souvenirs authentiques et durables.
                </p>
                <p>
                  Mon approche allie discrétion et créativité pour saisir l&apos;émotion brute. Chaque cliché est pensé, cadré et retravaillé avec une exigence technique sans faille.
                </p>
                <p>
                  Au-delà de la technique, c&apos;est votre histoire que je raconte. Avec un regard attentif et un matériel de pointe, je garantis des visuels d&apos;une qualité exceptionnelle qui traverseront les années.
                </p>
              </div>

              {/* Value Cards Integrated Under Bio */}
              <div className="mt-10 space-y-6">
                {[
                  {
                    title: "Passion",
                    desc: "Raconter des histoires visuelles qui résonnent et inspirent",
                    icon: Heart,
                    color: "bg-amber-600",
                    bg: "bg-amber-50"
                  },
                  {
                    title: "Vision",
                    desc: "Célébrer la beauté et l'authenticité de la culture africaine",
                    icon: Eye,
                    color: "bg-orange-600",
                    bg: "bg-orange-50/50"
                  },
                  {
                    title: "Mission",
                    desc: "Créer des œuvres visuelles qui transcendent le temps",
                    icon: Target,
                    color: "bg-neutral-700",
                    bg: "bg-neutral-50"
                  }
                ].map((card, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={i}
                    className={`flex items-center gap-6 p-6 rounded-3xl ${card.bg} border border-foreground/5 transition-transform hover:scale-[1.02] duration-300`}
                  >
                    <div className={`w-14 h-14 rounded-full ${card.color} flex items-center justify-center text-white shrink-0 shadow-lg shadow-black/5`}>
                      <card.icon className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{card.title}</h4>
                      <p className="text-sm font-light text-foreground/60 leading-relaxed">{card.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons Under Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 flex flex-wrap items-center gap-6"
              >
                <a
                  href="#portfolio"
                  className="px-8 py-4 bg-accent text-white rounded-full font-bold flex items-center gap-3 shadow-xl shadow-accent/20 hover:scale-105 transition-all duration-300"
                >
                  Voir le Portfolio <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 bg-[#E2E8F0] text-foreground rounded-full font-bold hover:bg-[#CBD5E1] transition-all duration-300"
                >
                  Me Contacter
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <Services />
      <Gallery />

      {/* Why Choose Us & Process Sections (Moved after Portfolio) */}
      <section className="py-12 md:py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Process Section */}
          <div className="mb-12 md:mb-20">
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4 block">Comment nous travaillons</span>
              <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight mb-6">Notre <span className="text-accent font-serif italic text-4xl md:text-5xl lg:text-7xl">Processus</span></h2>
              <p className="text-foreground/80 max-w-2xl mx-auto text-lg font-semibold">
                Cinq étapes simples pour capturer vos souvenirs les plus précieux avec professionnalisme
              </p>
            </div>

            <div className="relative">
              {/* Connection Line (Desktop) */}
              <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-accent/20 -z-10" />

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-8">
                {[
                  {
                    title: "Prise de Contact",
                    desc: "Discutez de votre événement via WhatsApp, email ou formulaire. Nous répondons dans l&apos;heure.",
                    extra: "Consultation gratuite et sans engagement",
                    icon: MessageSquare
                  },
                  {
                    title: "Planification",
                    desc: "Définissez votre vision, timeline, budget et besoins spécifiques.",
                    extra: "Devis personnalisé en 24h",
                    icon: Calendar
                  },
                  {
                    title: "Shooting",
                    desc: "Couverture professionnelle avec équipement haut de gamme et assistant si besoin.",
                    extra: "500+ photos en moyenne par événement",
                    icon: Camera
                  },
                  {
                    title: "Retouche",
                    desc: "Sélection des meilleures images et édition professionnelle en haute définition.",
                    extra: "Livraison en 3-5 jours",
                    icon: Wand2
                  },
                  {
                    title: "Livraison",
                    desc: "Photos en formats numériques, tirages haute qualité et album photo disponible.",
                    extra: "Support cloud sécurisé inclus",
                    icon: Download
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center text-white mb-8 shadow-xl shadow-accent/20 group-hover:scale-110 transition-transform duration-500 relative">
                      <item.icon className="w-10 h-10" strokeWidth={1.5} />
                    </div>

                    <div className="p-8 bg-white border border-foreground/5 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 w-full h-full flex flex-col">
                      <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                      <p className="text-sm font-semibold text-foreground/80 leading-relaxed mb-6 flex-grow">{item.desc}</p>

                      <div className="pt-6 border-t border-foreground/5 mt-auto flex items-center justify-center gap-2 text-xs font-medium text-accent">
                        <Check className="w-4 h-4" />
                        <span>{item.extra}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#FFFBF2] rounded-3xl p-12 md:p-20 shadow-xl shadow-black/5 border border-accent/5 mb-20 relative overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent/40 rounded-b-full" />

            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 tracking-tight text-[#0F172A]">
              Pourquoi nous <span className="text-accent">Choisir</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {[
                {
                  val: "100%",
                  label: "Satisfaction Garantie",
                  desc: "Ou remboursement complet"
                },
                {
                  val: "48h",
                  label: "Première Sélection",
                  desc: "Aperçu des photos avant édition"
                },
                {
                  val: "6K+",
                  label: "Ultra Haute Qualité",
                  desc: "Résolution professionnelle complète"
                },
              ].map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-5xl md:text-6xl font-bold text-accent mb-4 tracking-tighter group-hover:scale-105 transition-transform duration-500">
                    {stat.val}
                  </div>
                  <div className="text-lg font-bold text-[#0F172A] mb-2">{stat.label}</div>
                  <div className="text-sm font-semibold text-foreground/60 italic">{stat.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials Section */}
          <div className="mt-20">
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4 block">Témoignages</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ce que nos clients <span className="text-accent font-serif italic italic">pensent de notre travail</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Fatoumata & Amadou",
                  role: "Mariage Traditionnel",
                  content: "Mouctar a su capturer chaque émotion de notre mariage avec une discrétion et un professionnalisme exemplaires. Les photos sont sublimes !",
                  avatar: "/portfolio/mariage/photo_1_2026-02-04_15-05-10.jpg",
                  rating: 5
                },
                {
                  name: "Ousmane Sylla",
                  role: "Directeur Événementiel",
                  content: "Une collaboration parfaite pour nos concerts. La réactivité et la qualité des vidéos MP4 livrées en 48h ont fait toute la différence.",
                  avatar: "/portfolio/concert/photo_2026-01-29_16-44-11.jpg",
                  rating: 5
                },
                {
                  name: "Mariama Camara",
                  role: "Baptême & Célébration",
                  content: "Magnifique travail sur la lumière et les détails. Il a su honorer notre culture avec authenticité. Je recommande à 100% !",
                  avatar: "/portfolio/baptemes/photo_1_2026-02-04_15-04-44.jpg",
                  rating: 5
                }
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[2.5rem] border border-foreground/5 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-500 relative group flex flex-col"
                >
                  <Quote className="absolute top-6 right-8 w-10 h-10 text-accent/10 group-hover:text-accent/20 transition-colors" />

                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="text-foreground/80 font-semibold italic leading-relaxed mb-8 flex-grow">
                    &quot;{testimonial.content}&quot;
                  </p>

                  <div className="pt-6 border-t border-foreground/5 flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent/20">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{testimonial.name}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-foreground/40">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Contact />
      <Footer />
    </main >
  );
}
