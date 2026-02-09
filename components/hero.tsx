'use client';

import { useScroll, useTransform, motion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const yText = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 0; i <= 79; i++) {
        const img = new Image();
        const paddedIndex = i < 10 ? `0${i}` : `${i}`;
        const filename = `frame_${paddedIndex}_delay-0.1s.jpg`;
        img.src = `/frames/${filename}`;
        await new Promise((resolve) => {
          img.onload = () => resolve(true);
          img.onerror = () => {
            console.error(`Failed to load image: ${filename}`);
            resolve(false);
          };
        });
        // Only push successfully loaded images to avoid "broken" state errors
        if (img.complete && img.naturalWidth > 0) {
          loadedImages.push(img);
        }
      }
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, []);

  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const img = images[0];
      if (!img) return;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const progress = smoothProgress.get();
      const frameIndex = Math.min(
        images.length - 1,
        Math.floor(progress * (images.length - 1))
      );

      const img = images[frameIndex];
      if (img) {
        const scaleVal = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scaleVal;
        const y = (canvas.height / 2) - (img.height / 2) * scaleVal;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scaleVal, img.height * scaleVal);
      }

      requestAnimationFrame(render);
    };

    const animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [images, smoothProgress]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.canvas
          ref={canvasRef}
          style={{ scale }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Cinematic Vignette & Grain */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/20 to-background/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none" />

        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background text-artifact-text-primary z-50">
            <div className="flex flex-col items-center">
              <div className="w-16 h-[1px] bg-artifact-accent/50 mb-4 animate-pulse" />
              <p className="font-serif text-xl tracking-[0.2em] uppercase text-artifact-accent">Initializing Artifact</p>
            </div>
          </div>
        )}

        <motion.div
          style={{ opacity, y: yText }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center text-artifact-text-primary z-10 pointer-events-none px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block py-1 px-3 border border-artifact-accent/30 rounded-full text-xs font-sans tracking-[0.3em] text-artifact-accent uppercase bg-background/50 backdrop-blur-sm">
              Est. 1642
            </span>
          </motion.div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-6 drop-shadow-2xl">
            The <span className="text-artifact-gold italic">Progeny</span>
          </h1>

          <p className="font-sans text-sm md:text-lg text-artifact-text-secondary tracking-[0.2em] uppercase max-w-md border-t border-artifact-border/30 pt-6 mt-2">
            Scroll to Unseal History
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flexflex-col items-center gap-2 pointer-events-none"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-artifact-accent to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
