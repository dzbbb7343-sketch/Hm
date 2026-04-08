import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Separator } from "@/src/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="font-serif text-3xl font-bold tracking-tighter">
              HAMOUD <span className="text-secondary">BOUALEM</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Refreshing generations since 1878. The authentic taste of Algeria, crafted with passion and family legacy.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-foreground transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest text-secondary">Quick Links</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#products" className="hover:text-secondary transition-colors">Our Products</a></li>
              <li><a href="#story" className="hover:text-secondary transition-colors">Brand Story</a></li>
              <li><a href="#heritage" className="hover:text-secondary transition-colors">Heritage</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest text-secondary">Products</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-secondary transition-colors">Selecto</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Hamoud White</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Slim Range</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Fruit Juices</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Mineral Water</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest text-secondary">Newsletter</h4>
            <p className="text-muted-foreground mb-6">Join our community for exclusive updates and heritage stories.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border-none rounded-full px-4 py-2 w-full focus:ring-2 focus:ring-secondary outline-none"
              />
              <button className="bg-secondary text-foreground font-bold px-6 py-2 rounded-full hover:bg-secondary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p>© 2026 Hamoud Boualem. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
          </div>
          <p className="arabic-text text-lg text-secondary font-bold">صنع بكل فخر في الجزائر</p>
        </div>
      </div>
    </footer>
  );
}
