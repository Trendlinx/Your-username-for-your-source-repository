import { motion } from "framer-motion";
import { Palette, RefreshCw, Search, Smartphone, ShoppingCart, Wrench, Bot, AppWindow, Database, Store, Package, TrendingUp, Megaphone, Globe, BarChart3 } from "lucide-react";

const services = [
  { icon: Palette, title: "Website Design & Development", desc: "Custom-built websites that captivate visitors and convert them into paying customers." },
  { icon: RefreshCw, title: "Website Redesign", desc: "Transform your outdated website into a modern, high-performing digital storefront." },
  { icon: AppWindow, title: "Web Apps & Software", desc: "Powerful web applications and SaaS products — from dashboards to full business platforms." },
  { icon: Bot, title: "AI Chatbots & Agents", desc: "Smart AI-powered chatbots and autonomous agents that handle support, sales, and lead generation 24/7." },
  { icon: Store, title: "Shopify & WooCommerce Stores", desc: "Launch and scale your e-commerce business with professionally built Shopify & WooCommerce stores." },
  { icon: ShoppingCart, title: "Custom E-commerce Solutions", desc: "Fully custom online stores with secure payments, inventory management, and scalable architecture." },
  { icon: Package, title: "Amazon Store Setup & Management", desc: "Complete Amazon seller setup — storefront design, product listing, and ongoing account management." },
  { icon: BarChart3, title: "Amazon SEO & PPC", desc: "Product listing optimization, keyword research, and PPC campaigns to dominate Amazon search results." },
  { icon: Globe, title: "Dropshipping Store Setup", desc: "Turnkey dropshipping stores with supplier integration, automated fulfillment, and profit optimization." },
  { icon: Search, title: "SEO Optimization", desc: "Rank higher on Google and drive organic traffic that turns into real revenue." },
  { icon: Megaphone, title: "Digital Marketing & Google Ads", desc: "Data-driven Google Ads, Facebook Ads, and social media campaigns that maximize your ROI." },
  { icon: TrendingUp, title: "Social Media Marketing", desc: "Build your brand presence across Instagram, Facebook, TikTok & LinkedIn with engaging content strategies." },
  { icon: Smartphone, title: "Mobile-Responsive Design", desc: "Flawless experience on every device — because 70% of your visitors are on mobile." },
  { icon: Database, title: "Custom Software Solutions", desc: "Tailored inventory, CRM, LMS, and business management systems built for your workflow." },
  { icon: Wrench, title: "Website Maintenance", desc: "Keep your website fast, secure, and up-to-date with our monthly care plans." },
];

const Services = () => (
  <section id="services" className="py-24 md:py-32 relative">
    <div className="container mx-auto px-4">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">What We Do</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Services That Drive <span className="text-gradient">Results</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            className="bg-gradient-card rounded-2xl p-8 border border-border/50 hover:border-primary/40 transition-all duration-300 group shadow-card hover:shadow-glow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <s.icon size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-foreground">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
