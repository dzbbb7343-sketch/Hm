import { motion } from "motion/react";
import { Menu, X, Globe, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/src/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl font-bold text-primary tracking-tighter">
              HAMOUD <span className="text-secondary">BOUALEM</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#products" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Products</a>
            <a href="#story" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Our Story</a>
            <a href="#heritage" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest">Heritage</a>
            <Button variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
              <Globe className="w-4 h-4 mr-2" />
              EN / AR
            </Button>
            <Button size="sm" className="rounded-full bg-primary text-white hover:bg-primary/90">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Shop Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#products" className="block px-3 py-2 text-base font-medium hover:bg-muted">Products</a>
            <a href="#story" className="block px-3 py-2 text-base font-medium hover:bg-muted">Our Story</a>
            <a href="#heritage" className="block px-3 py-2 text-base font-medium hover:bg-muted">Heritage</a>
            <div className="pt-4 pb-2 border-t border-border">
              <Button className="w-full bg-primary text-white mb-2">Shop Now</Button>
              <Button variant="outline" className="w-full border-primary text-primary">EN / AR</Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
