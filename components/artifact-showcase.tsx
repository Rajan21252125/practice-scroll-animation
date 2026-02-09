'use client';

import { motion } from 'framer-motion';

interface ArtifactCardProps {
    title: string;
    description: string;
    era: string;
    rarity: string;
    index: number;
}

function ArtifactCard({ title, description, era, rarity, index }: ArtifactCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative h-full"
        >
            <div className="absolute inset-0 bg-artifact-bg-secondary rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out" />

            <div className="relative h-full border border-artifact-border/30 bg-artifact-bg-primary/50 backdrop-blur-sm p-8 md:p-10 flex flex-col justify-between group-hover:border-artifact-accent/50 transition-colors duration-500">

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-artifact-accent/0 group-hover:border-artifact-accent/100 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-artifact-accent/0 group-hover:border-artifact-accent/100 transition-all duration-500" />

                <div>
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-artifact-accent text-xs font-bold tracking-[0.2em] uppercase">{era}</span>
                        <div className="px-3 py-1 border border-artifact-border rounded-full">
                            <span className="text-artifact-text-secondary text-[10px] tracking-widest uppercase">{rarity}</span>
                        </div>
                    </div>

                    <h3 className="font-serif text-3xl text-artifact-text-primary mb-4 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                        {title}
                    </h3>

                    <p className="font-sans text-artifact-text-secondary/80 text-sm leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="mt-8 pt-8 border-t border-artifact-border/20 group-hover:border-artifact-accent/20 transition-colors duration-500">
                    <div className="flex items-center gap-3 text-artifact-accent text-xs tracking-[0.2em] uppercase group/btn cursor-pointer">
                        <span>Inspect</span>
                        <span className="block w-8 h-[1px] bg-artifact-accent group-hover/btn:w-12 transition-all duration-300" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export function ArtifactShowcase() {
    const artifacts = [
        {
            title: "The Codex Gigas",
            description: "Legend whispers it was scribed in a single night. A monumental volume containing the sum of medieval knowledge.",
            era: "13th Century",
            rarity: "Unique"
        },
        {
            title: "Voynich Manuscript",
            description: "An enigma wrapped in vellum. Its language remains undeciphered, its biological illustrations defying classification.",
            era: "15th Century",
            rarity: "Unsolved"
        },
        {
            title: "Book of Kells",
            description: "Insular illumination at its zenith. A testament to the devotion that transcends the mere written word.",
            era: "9th Century",
            rarity: "Masterpiece"
        }
    ];

    return (
        <section className="relative py-32 lg:py-40 px-4 md:px-8 max-w-[1920px] mx-auto bg-background">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-artifact-border/30 pb-12"
                >
                    <div>
                        <span className="block text-artifact-accent text-sm tracking-[0.3em] uppercase mb-4">The Collection</span>
                        <h2 className="font-serif text-5xl md:text-7xl text-artifact-text-primary">Ancient Knowledge</h2>
                    </div>
                    <p className="font-sans text-artifact-text-secondary max-w-sm text-sm leading-relaxed mb-2">
                        Curated artifacts from the lost eras of human history. Preserved for the discerning few.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-12">
                    {artifacts.map((artifact, index) => (
                        <ArtifactCard
                            key={index}
                            {...artifact}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
