import { motion } from "motion/react";
import { Button } from "@/src/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/algeria-heritage/1920/1080?blur=2"
          alt="Algerian Heritage"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
      </div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-widest uppercase mb-6 border border-secondary/20"
          >
            Established 1878
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-6 tracking-tighter">
            The Taste of <br />
            <span className="text-primary italic">Algerian Pride</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            From the heart of Algiers to the world. Experience the legendary caramel fizz of Selecto and the timeless heritage of Hamoud Boualem.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button size="lg" className="h-14 px-8 rounded-full bg-primary text-white hover:bg-primary/90 text-lg group">
              Discover Our Flavors
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-primary text-primary hover:bg-primary/5 text-lg">
              Our Legacy
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative flex justify-center"
        >
          {/* Product Visual Focus */}
          <div className="relative w-64 md:w-80 lg:w-96 aspect-[1/2]">
             {/* Placeholder for Selecto Bottle */}
             <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-primary/40 rounded-[3rem] blur-3xl opacity-50 animate-pulse" />
             <img
               src="https://picsum.photos/seed/soda-bottle/800/1600"
               alt="Selecto Bottle"
               className="relative z-10 w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(139,0,0,0.4)]"
               referrerPolicy="no-referrer"
             />
             
             {/* Floating Elements */}
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl border border-border z-20 hidden md:block"
             >
               <p className="text-xs font-bold uppercase tracking-tighter text-muted-foreground">Original Recipe</p>
               <p className="text-xl font-serif font-bold text-primary">Since 1878</p>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
