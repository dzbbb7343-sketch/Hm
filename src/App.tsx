/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/components/Hero";
import { Products } from "@/src/components/Products";
import { BrandStory } from "@/src/components/BrandStory";
import { WhyUs } from "@/src/components/WhyUs";
import { Lifestyle } from "@/src/components/Lifestyle";
import { CTA } from "@/src/components/CTA";
import { Footer } from "@/src/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        
        {/* Social Proof / Credibility Strip */}
        <section className="py-12 bg-muted/50 border-y border-border overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-center">
                <p className="text-3xl font-serif font-bold">1878</p>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Foundation</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold">ALGIERS</p>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Headquarters</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold">GLOBAL</p>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Distribution</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold">FAMILY</p>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Owned</p>
              </div>
            </div>
          </div>
        </section>

        <Products />
        <BrandStory />
        <WhyUs />
        <Lifestyle />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

