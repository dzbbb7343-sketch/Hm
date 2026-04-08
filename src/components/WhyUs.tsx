import { motion } from "motion/react";
import { CheckCircle2, Award, Heart, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: <Award className="w-8 h-8 text-secondary" />,
    title: "Centuries of Craft",
    description: "Perfected since 1878, our recipes are closely guarded family secrets."
  },
  {
    icon: <Heart className="w-8 h-8 text-secondary" />,
    title: "Cultural Icon",
    description: "More than a drink, it's a piece of Algerian identity and shared memories."
  },
  {
    icon: <Zap className="w-8 h-8 text-secondary" />,
    title: "Unique Profile",
    description: "Distinctive caramel and citrus notes you won't find in global brands."
  },
  {
    icon: <CheckCircle2 className="w-8 h-8 text-secondary" />,
    title: "Premium Quality",
    description: "Sourced from the finest natural ingredients and Mediterranean essences."
  }
];

export function WhyUs() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 italic">Why Hamoud Boualem?</h2>
          <p className="text-white/70 text-lg">
            Discover why we've remained the preferred choice for generations of Algerians at home and abroad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-white/10 group-hover:bg-secondary/20 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
