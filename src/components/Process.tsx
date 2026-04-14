import { motion } from "framer-motion";
import { MessageSquare, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  { icon: MessageSquare, step: "01", title: "Discovery", desc: "We learn about your business, goals, and target audience to craft the perfect strategy." },
  { icon: PenTool, step: "02", title: "Design", desc: "We create wireframes and mockups that align with your brand and convert visitors." },
  { icon: Code2, step: "03", title: "Development", desc: "Our developers bring designs to life with clean, fast, SEO-optimized code." },
  { icon: Rocket, step: "04", title: "Launch & Grow", desc: "We launch your site, monitor performance, and optimize for continuous growth." },
];

const Process = () => (
  <section id="process" className="py-24 md:py-32 relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
    <div className="container mx-auto px-4 relative">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Process</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">From Idea to <span className="text-gradient">Launch</span></h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            className="relative p-8 rounded-2xl glass hover:border-primary/40 transition-all duration-300 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="text-5xl font-extrabold text-primary/10 mb-4">{s.step}</div>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <s.icon size={28} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            {i < 3 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
