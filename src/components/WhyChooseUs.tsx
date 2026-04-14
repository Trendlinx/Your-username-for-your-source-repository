import { motion } from "framer-motion";
import { Globe, Smartphone, BarChart3, Headphones } from "lucide-react";

const stats = [
  { icon: Globe, value: "50+", label: "Websites Delivered", desc: "Across restaurants, clinics, startups & more" },
  { icon: Smartphone, value: "100%", label: "Mobile Responsive", desc: "Every site looks perfect on any device" },
  { icon: BarChart3, value: "SEO", label: "Optimized", desc: "Built to rank and drive organic traffic" },
  { icon: Headphones, value: "24/7", label: "Support", desc: "We're always here when you need us" },
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-24 md:py-32 relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
    <div className="container mx-auto px-4 relative">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Trendlinux</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Built for <span className="text-gradient">Business Growth</span></h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="text-center p-8 rounded-2xl glass hover:border-primary/40 transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <s.icon size={28} className="text-primary" />
            </div>
            <div className="text-3xl font-extrabold text-gradient mb-1">{s.value}</div>
            <div className="text-foreground font-semibold mb-1">{s.label}</div>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
