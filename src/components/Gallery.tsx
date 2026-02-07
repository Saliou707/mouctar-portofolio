"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { X, Maximize2, Volume2, VolumeX } from "lucide-react";

// Helper function to shuffle array
const shuffleArray = <T,>(array: T[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

const photos = [
    // BAPTÊMES
    { id: 1, src: "/portfolio/baptemes/photo_1_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 2, src: "/portfolio/baptemes/photo_2_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 3, src: "/portfolio/baptemes/photo_3_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 4, src: "/portfolio/baptemes/photo_4_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 5, src: "/portfolio/baptemes/photo_5_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 6, src: "/portfolio/baptemes/photo_6_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 7, src: "/portfolio/baptemes/photo_7_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 8, src: "/portfolio/baptemes/photo_8_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 9, src: "/portfolio/baptemes/photo_9_2026-02-04_15-04-44.jpg", category: "Baptêmes" },
    { id: 10, src: "/portfolio/baptemes/photo_10_2026-02-04_15-04-44.jpg", category: "Baptêmes" },

    // CONCERTS
    { id: 11, src: "/portfolio/concert/photo_2026-01-29_16-44-11.jpg", category: "Concerts" },
    { id: 12, src: "/portfolio/concert/photo_2026-01-29_16-44-36.jpg", category: "Concerts" },
    { id: 13, src: "/portfolio/concert/photo_2026-01-29_16-44-40.jpg", category: "Concerts" },
    { id: 14, src: "/portfolio/concert/photo_2026-01-29_16-44-42.jpg", category: "Concerts" },
    { id: 15, src: "/portfolio/concert/photo_2026-01-29_16-44-48.jpg", category: "Concerts" },
    { id: 16, src: "/portfolio/concert/photo_2026-01-29_16-44-58.jpg", category: "Concerts" },
    { id: 17, src: "/portfolio/concert/photo_2026-01-29_16-45-07.jpg", category: "Concerts" },
    { id: 18, src: "/portfolio/concert/photo_2026-01-29_16-45-10.jpg", category: "Concerts" },
    { id: 19, src: "/portfolio/concert/photo_2026-01-29_16-45-13.jpg", category: "Concerts" },
    { id: 20, src: "/portfolio/concert/photo_2026-01-29_16-45-16.jpg", category: "Concerts" },
    { id: 21, src: "/portfolio/concert/photo_2026-01-29_16-45-19.jpg", category: "Concerts" },
    { id: 22, src: "/portfolio/concert/photo_2026-01-29_16-45-24.jpg", category: "Concerts" },
    { id: 23, src: "/portfolio/concert/photo_2026-01-29_16-45-27.jpg", category: "Concerts" },
    { id: 24, src: "/portfolio/concert/photo_2026-01-29_16-45-30.jpg", category: "Concerts" },
    { id: 25, src: "/portfolio/concert/photo_2026-01-29_16-45-35.jpg", category: "Concerts" },
    { id: 26, src: "/portfolio/concert/photo_2026-01-29_16-45-43.jpg", category: "Concerts" },
    { id: 27, src: "/portfolio/concert/photo_2026-01-29_16-45-50.jpg", category: "Concerts" },

    // MARIAGES
    { id: 28, src: "/portfolio/mariage/photo_1_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 29, src: "/portfolio/mariage/photo_2_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 30, src: "/portfolio/mariage/photo_3_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 31, src: "/portfolio/mariage/photo_4_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 32, src: "/portfolio/mariage/photo_5_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 33, src: "/portfolio/mariage/photo_6_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 34, src: "/portfolio/mariage/photo_7_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 35, src: "/portfolio/mariage/photo_8_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 36, src: "/portfolio/mariage/photo_9_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 37, src: "/portfolio/mariage/photo_10_2026-02-04_15-05-10.jpg", category: "Mariages" },
    { id: 38, src: "/portfolio/mariage/photo_2026-01-29_01-55-51.jpg", category: "Mariages" },
    { id: 39, src: "/portfolio/mariage/photo_2026-01-29_01-56-32.jpg", category: "Mariages" },
    { id: 40, src: "/portfolio/mariage/photo_2026-01-29_01-56-35.jpg", category: "Mariages" },
    { id: 41, src: "/portfolio/mariage/photo_2026-01-29_01-56-41.jpg", category: "Mariages" },
    { id: 42, src: "/portfolio/mariage/photo_2026-01-29_01-56-44.jpg", category: "Mariages" },
    { id: 43, src: "/portfolio/mariage/photo_2026-01-29_01-56-47.jpg", category: "Mariages" },
    { id: 44, src: "/portfolio/mariage/photo_2026-01-29_01-56-51.jpg", category: "Mariages" },
    { id: 45, src: "/portfolio/mariage/photo_2026-01-29_01-56-56.jpg", category: "Mariages" },
    { id: 46, src: "/portfolio/mariage/photo_2026-01-29_01-57-00.jpg", category: "Mariages" },
    { id: 47, src: "/portfolio/mariage/photo_2026-01-29_01-57-04.jpg", category: "Mariages" },
    { id: 48, src: "/portfolio/mariage/photo_2026-01-29_01-57-08.jpg", category: "Mariages" },
    { id: 49, src: "/portfolio/mariage/photo_2026-01-29_16-45-54.jpg", category: "Mariages" },

    // SPORTS
    { id: 50, src: "/portfolio/street/sport/photo_2026-01-29_01-43-30.jpg", category: "Sports" },
    { id: 51, src: "/portfolio/street/sport/photo_2026-01-29_01-44-08.jpg", category: "Sports" },
    { id: 52, src: "/portfolio/street/sport/photo_2026-01-29_01-44-13.jpg", category: "Sports" },
    { id: 53, src: "/portfolio/street/sport/photo_2026-01-29_01-44-18.jpg", category: "Sports" },
    { id: 54, src: "/portfolio/street/sport/photo_2026-01-29_01-44-24.jpg", category: "Sports" },
    { id: 55, src: "/portfolio/street/sport/photo_2026-01-29_01-44-32.jpg", category: "Sports" },
    { id: 56, src: "/portfolio/street/sport/photo_2026-01-29_01-44-37.jpg", category: "Sports" },
    { id: 57, src: "/portfolio/street/sport/photo_2026-01-29_01-44-40.jpg", category: "Sports" },
    { id: 58, src: "/portfolio/street/sport/photo_2026-01-29_01-44-46.jpg", category: "Sports" },
    { id: 59, src: "/portfolio/street/sport/photo_2026-01-29_01-44-49.jpg", category: "Sports" },

    // VIDÉOS
    { id: 60, src: "/portfolio/videos/IMG_2334.MP4", category: "Vidéos", type: "video" },
    { id: 61, src: "/portfolio/videos/IMG_2335.MP4", category: "Vidéos", type: "video" },
    { id: 62, src: "/portfolio/videos/IMG_2336.MP4", category: "Vidéos", type: "video" },
];

const categories = ["Tous les Événements", "Mariages", "Sports", "Concerts", "Baptêmes", "Vidéos"];

const Gallery = () => {
    const [filter, setFilter] = useState("Tous les Événements");
    const [selectedPhoto, setSelectedPhoto] = useState<null | typeof photos[0]>(null);
    const [unmutedId, setUnmutedId] = useState<number | null>(null);

    const toggleMute = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setUnmutedId(unmutedId === id ? null : id);
    };

    const [shuffledPhotos, setShuffledPhotos] = useState(photos);

    useEffect(() => {
        setShuffledPhotos(shuffleArray(photos));
    }, []);

    const filteredPhotos = filter === "Tous les Événements"
        ? shuffledPhotos
        : photos.filter(p => p.category === filter);

    return (
        <section id="portfolio" className="py-20 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-8">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4 block"
                        >
                            Portfolio
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold tracking-tight"
                        >
                            Nos <span className="text-accent font-serif">Réalisations</span>
                        </motion.h2>
                    </div>

                    <div className="flex flex-wrap gap-4 md:gap-8 border-b border-foreground/5 pb-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`text-[11px] font-bold tracking-widest uppercase transition-all duration-300 relative py-2 ${filter === cat ? "text-accent" : "text-foreground/30 hover:text-foreground/60"
                                    }`}
                            >
                                {cat}
                                {filter === cat && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className="absolute bottom-0 left-0 w-full h-0.5 bg-accent"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className={`grid gap-4 ${filter === "Tous les Événements"
                        ? "grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
                        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                        }`}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredPhotos.map((photo) => (
                            <motion.div
                                layout
                                key={photo.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                whileHover={{ y: -5 }}
                                onClick={() => setSelectedPhoto(photo)}
                                className="relative aspect-[4/5] overflow-hidden group cursor-pointer rounded-3xl bg-neutral-100"
                            >
                                {photo.type === "video" ? (
                                    <div className="relative w-full h-full">
                                        <video
                                            src={photo.src}
                                            muted={unmutedId !== photo.id}
                                            loop
                                            playsInline
                                            autoPlay
                                            className="w-full h-full object-cover transition-all duration-700 ease-in-out scale-100 group-hover:scale-110"
                                        />
                                        <button
                                            onClick={(e) => toggleMute(e, photo.id)}
                                            className="absolute bottom-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-colors"
                                        >
                                            {unmutedId === photo.id ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                                        </button>
                                    </div>
                                ) : (
                                    <Image
                                        src={photo.src}
                                        alt={photo.category}
                                        fill
                                        className="object-cover transition-all duration-700 ease-in-out scale-100 group-hover:scale-110"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
                                    <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-bold">{photo.category}</span>
                                    <div className="mt-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-md group-hover:bg-accent transition-colors">
                                        <Maximize2 className="w-5 h-5" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox / Modal */}
            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-sm"
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedPhoto(null)}
                        >
                            <X className="w-8 h-8" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                                {selectedPhoto.type === "video" ? (
                                    <div className="relative w-full h-full flex items-center justify-center">
                                        <video
                                            src={selectedPhoto.src}
                                            controls
                                            autoPlay
                                            muted={unmutedId !== selectedPhoto.id}
                                            className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl"
                                        />
                                        <button
                                            onClick={(e) => toggleMute(e, selectedPhoto.id)}
                                            className="absolute bottom-12 right-12 z-[110] w-12 h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-colors shadow-xl"
                                        >
                                            {unmutedId === selectedPhoto.id ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                                        </button>
                                    </div>
                                ) : (
                                    <Image
                                        src={selectedPhoto.src}
                                        alt={selectedPhoto.category}
                                        fill
                                        className="object-contain"
                                    />
                                )}
                            </div>
                            <div className="mt-6 text-center">
                                <span className="text-xs font-bold tracking-[0.3em] uppercase text-accent block">{selectedPhoto.category}</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
