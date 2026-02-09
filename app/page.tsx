'use client';

import { Hero } from "@/components/hero";
import { ArtifactShowcase } from "@/components/artifact-showcase";
import { FeatureHighlights } from "@/components/feature-highlights";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Hero />
      <div className="relative z-10 bg-background">
        <FeatureHighlights />
        <ArtifactShowcase />
      </div>

      {/* Footer */}
      <footer className="py-12 text-center text-artifact-text-secondary/40 text-sm border-t border-artifact-border/30">
        <p>© 2025 The Chronicle. All rights reserved.</p>
      </footer>
    </main>
  );
}
