import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Al Safina Restaurant",
    category: "Restaurant Website",
    desc: "A stunning website for a premium UAE restaurant — featuring online reservations, menu display, and Google Maps integration.",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "GlowUp Beauty Studio",
    category: "Salon & Spa",
    desc: "Modern booking-enabled website for a luxury beauty salon chain, driving 40% more appointments within the first month.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "QuickFix Home Services",
    category: "Local Services",
    desc: "Lead-generation website for a home maintenance company with service area pages and instant quote requests.",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    title: "UrbanNest Real Estate",
    category: "Real Estate",
    desc: "Property listing platform with advanced search filters, virtual tour integration, and agent contact system.",
    color: "from-amber-500/20 to-amber-500/5",
  },
];

const Portfolio = () => (
  <section id="portfolio" className="py-24 md:py-32">
    <div className="container mx-auto px-4">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Projects That <span className="text-gradient">Speak Results</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="group relative rounded-2xl border border-border/50 overflow-hidden hover:border-primary/40 transition-all duration-300 shadow-card hover:shadow-glow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className={`h-48 bg-gradient-to-br ${p.color} flex items-center justify-center`}>
              <div className="w-16 h-16 rounded-2xl bg-card/80 backdrop-blur flex items-center justify-center">
                <ExternalLink size={24} className="text-primary group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="p-6 bg-gradient-card">
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">{p.category}</span>
              <h3 className="text-xl font-bold mt-1 mb-2 text-foreground">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
