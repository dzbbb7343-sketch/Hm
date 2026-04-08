import { motion } from "motion/react";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ShoppingCart } from "lucide-react";

const PRODUCTS = [
  {
    id: "selecto",
    name: "Selecto",
    tagline: "The Caramel Legend",
    description: "Our most iconic creation. A unique blend of caramel and natural flavors that has defined Algerian taste for over a century.",
    color: "bg-[#4A2C2A]",
    image: "https://picsum.photos/seed/selecto/400/600",
    arabic: "سليكتو - ذوق الأسطورة"
  },
  {
    id: "hamoud",
    name: "Hamoud",
    tagline: "Traditional White Soda",
    description: "The original white soda. Crisp, refreshing, and perfectly balanced with a hint of lemon essence.",
    color: "bg-[#FDFBF7]",
    image: "https://picsum.photos/seed/hamoud-white/400/600",
    arabic: "حمود - الإنتعاش الأصلي"
  },
  {
    id: "slim",
    name: "Slim Lemon",
    tagline: "Zesty & Vibrant",
    description: "A burst of Mediterranean sunshine. Made with real lemon extracts for a sharp, natural refreshment.",
    color: "bg-[#F4D03F]",
    image: "https://picsum.photos/seed/slim-lemon/400/600",
    arabic: "سليم ليمون - حيوية طبيعية"
  }
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest">
            Our Collection
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Crafted for the <span className="text-primary italic">Connoisseur</span></h2>
          <p className="text-muted-foreground text-lg">
            Every bottle tells a story of tradition, quality, and the unique flavors of the Mediterranean.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="group overflow-hidden border-none shadow-2xl hover:shadow-primary/10 transition-all duration-500 bg-background">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="arabic-text text-xl mb-1 opacity-90">{product.arabic}</p>
                    <h3 className="text-3xl font-serif font-bold">{product.name}</h3>
                  </div>
                </div>
                <CardContent className="p-8">
                  <p className="text-primary font-bold text-sm uppercase tracking-widest mb-2">{product.tagline}</p>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Button variant="link" className="p-0 h-auto text-primary font-bold group/btn">
                      Learn More
                      <motion.span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</motion.span>
                    </Button>
                    <Button size="icon" className="rounded-full bg-primary text-white hover:scale-110 transition-transform">
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
