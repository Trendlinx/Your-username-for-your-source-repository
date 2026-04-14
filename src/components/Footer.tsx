import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border/30">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <a href="#" className="text-xl font-extrabold tracking-tight">
            <span className="text-gradient">Trend</span>
            <span className="text-foreground">linux</span>
          </a>
          <p className="text-muted-foreground text-sm mt-1">We Build Websites That Bring You Customers</p>
        </div>
        <div className="flex gap-4">
          {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="text-center text-muted-foreground text-sm mt-8">
        © {new Date().getFullYear()} Trendlinux. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
