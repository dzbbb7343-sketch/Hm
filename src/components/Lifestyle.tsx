import { motion } from "motion/react";
import { Button } from "@/src/components/ui/button";

const IMAGES = [
  "https://picsum.photos/seed/ramadan-table/600/800",
  "https://picsum.photos/seed/algiers-cafe/600/400",
  "https://picsum.photos/seed/friends-soda/600/400",
  "https://picsum.photos/seed/family-dinner/600/800",
];

export function Lifestyle() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
              Moments That <br />
              <span className="text-primary italic">Matter</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              From the festive Ramadan tables to a quick break with friends at a local café, Hamoud Boualem is the silent witness to our most cherished moments. It's the taste of home, wherever you are.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold">01</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">The Ramadan Tradition</h4>
                  <p className="text-muted-foreground">No Iftar table is complete without the iconic fizz of Selecto.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold">02</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Modern Refreshment</h4>
                  <p className="text-muted-foreground">A new generation embracing the timeless quality of their heritage.</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="mt-12 rounded-full bg-primary text-white hover:bg-primary/90 h-14 px-10 text-lg">
              Share Your Story
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img src={IMAGES[0]} alt="Lifestyle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img src={IMAGES[1]} alt="Lifestyle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
            <div className="space-y-4 pt-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img src={IMAGES[2]} alt="Lifestyle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img src={IMAGES[3]} alt="Lifestyle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
