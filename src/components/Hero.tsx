"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 px-6 bg-background">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-accent leading-tight mb-6 md:mb-8">
                        L&apos;Art de Capturer <br /> l&apos;Instant
                    </h1>
                    <p className="text-lg md:text-xl font-semibold text-foreground/80 max-w-lg mb-12 leading-relaxed">
                        Plus qu&apos;une simple image, une émotion figée dans le temps. Pour vos mariages, événements et projets, je transforme vos instants précieux en souvenirs éternels.
                    </p>

                    <motion.a
                        href="#portfolio"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-semibold rounded-full shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all duration-300"
                    >
                        Découvrir mon travail <ArrowDown className="w-5 h-5" />
                    </motion.a>
                </motion.div>

                {/* Right Image Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative aspect-square md:aspect-[4/5]"
                >
                    <div className="absolute inset-0 bg-accent/10 rounded-[2.5rem] rotate-3 -z-10" />
                    <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/10">
                        <Image
                            src="/mouctar-camera.jpg"
                            alt="Mouctar Barry - Photographe"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>

            </div>

            {/* Subtle background glow */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-accent/5 blur-[120px] rounded-full -z-10" />
        </section>
    );
};

export default Hero;
