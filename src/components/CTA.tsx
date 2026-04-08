import { motion } from "motion/react";
import { Button } from "@/src/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/algiers-night/1920/600"
          alt="Algiers at night"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/90 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
            Taste the <span className="text-secondary italic">Legend</span>, <br />
            Carry the <span className="text-secondary italic">Pride</span>.
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join millions who choose authenticity every day. Find Hamoud Boualem in a store near you or order directly to your doorstep.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="h-16 px-12 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xl font-bold group">
              Shop Online Now
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-12 rounded-full border-white text-white hover:bg-white hover:text-primary text-xl font-bold">
              Store Locator
            </Button>
          </div>

          <p className="mt-12 arabic-text text-3xl text-secondary font-bold">
            "حمود بوعلام: البنة لي تجمعنا"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
