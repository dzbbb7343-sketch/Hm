import { motion } from "motion/react";
import { Badge } from "@/src/components/ui/badge";

export function BrandStory() {
  return (
    <section id="story" className="py-24 overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://picsum.photos/seed/algiers-1900/800/1000"
                alt="Historic Algiers"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </motion.div>
            
            {/* Floating Vintage Element */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-10 -right-10 z-20 bg-secondary p-8 rounded-2xl shadow-2xl max-w-[280px] hidden md:block"
            >
              <p className="font-serif text-3xl font-bold text-white mb-2 italic">145+ Years</p>
              <p className="text-white/90 text-sm leading-relaxed">
                Of family legacy, preserving the authentic taste of Algeria through generations.
              </p>
            </motion.div>

            {/* Decorative Background Text */}
            <div className="absolute -top-20 -left-20 text-[12rem] font-serif font-bold text-muted/50 select-none -z-0 leading-none">
              1878
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <Badge variant="outline" className="w-fit mb-6 border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest">
              Our Legacy
            </Badge>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
              A Story Written in <br />
              <span className="text-primary italic">Golden Bubbles</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 1878 by Youcef Hamoud in the vibrant Belcourt district of Algiers, our story is one of resilience, passion, and uncompromising quality.
              </p>
              <p>
                From a small artisanal workshop to an international symbol of Algerian excellence, Hamoud Boualem has remained a family-owned legacy that survived eras, celebrated independence, and continues to refresh the world.
              </p>
              <p className="arabic-text text-2xl text-foreground font-bold pt-4">
                "حمود بوعلام: حكاية جيل وراء جيل، وذوق ما يتبدلش."
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-12">
              <div>
                <p className="text-3xl font-serif font-bold text-primary">1878</p>
                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Founded</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">100%</p>
                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Authentic</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">20+</p>
                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
