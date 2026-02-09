'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function FeatureHighlights() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <section ref={containerRef} className="py-24 md:py-48 px-4 md:px-12 bg-background relative overflow-hidden">

            {/* Background typographic decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif text-artifact-border/5 whitespace-nowrap pointer-events-none select-none">
                Chronicle
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">

                {/* Text Content */}
                <div className="order-2 lg:order-1 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="h-[1px] w-12 bg-artifact-accent" />
                            <span className="text-artifact-accent text-xs tracking-[0.2em] uppercase">The Craftsmanship</span>
                        </div>

                        <h2 className="font-serif text-5xl md:text-7xl text-artifact-text-primary mb-8 leading-[0.9]">
                            Bound in <span className="text-artifact-gold italic">History</span>.
                        </h2>

                        <p className="font-sans text-artifact-text-secondary text-lg leading-relaxed mb-12 max-w-xl">
                            Every crease in the leather tells a story of survival. The pages, worn by centuries of scholarship,
                            hold secrets that have outlived empires. Touching it is touching the past itself.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { label: "Material", value: "Vellum & Leather" },
                                { label: "Origin", value: "Unknown Monastery" },
                                { label: "Date", value: "Circa 1450" },
                                { label: "Condition", value: "Museum Grade" }
                            ].map((item, i) => (
                                <div key={i} className="border-l border-artifact-border/30 pl-6">
                                    <span className="block text-artifact-text-secondary/50 text-xs uppercase tracking-wider mb-1">{item.label}</span>
                                    <span className="block text-artifact-text-primary font-serif text-xl">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Visual Composition */}
                <div className="order-1 lg:order-2 relative h-[60vh] w-full">
                    <motion.div
                        style={{ y: y1 }}
                        className="absolute top-0 right-0 w-4/5 h-4/5 bg-artifact-bg-secondary rounded-sm overflow-hidden border border-artifact-border/20 z-10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-background to-transparent mix-blend-multiply opacity-80" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* Placeholder for detail shot */}
                            <span className="font-serif text-artifact-text-secondary/10 text-9xl italic">Age</span>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y: y2, rotate }}
                        className="absolute bottom-0 left-0 w-3/5 h-3/5 bg-artifact-bg-primary rounded-sm overflow-hidden border-2 border-artifact-border/30 z-20 shadow-2xl shadow-black/50"
                    >
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <p className="font-serif text-artifact-gold text-2xl italic leading-tight">"A window into the soul of the ancient world."</p>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
