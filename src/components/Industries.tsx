import { motion } from "framer-motion";
import { Shirt, Cpu, Sparkles, UtensilsCrossed, Stethoscope, GraduationCap, Home, Dumbbell, Car, Briefcase } from "lucide-react";

const industries = [
  { icon: Shirt, name: "Fashion & Apparel" },
  { icon: Cpu, name: "Electronics & Tech" },
  { icon: Sparkles, name: "Beauty & Cosmetics" },
  { icon: UtensilsCrossed, name: "Food & Restaurant" },
  { icon: Stethoscope, name: "Healthcare & Medical" },
  { icon: GraduationCap, name: "Education & E-Learning" },
  { icon: Home, name: "Real Estate & Property" },
  { icon: Dumbbell, name: "Fitness & Sports" },
  { icon: Car, name: "Automotive" },
  { icon: Briefcase, name: "Business & Finance" },
];

const Industries = () => (
  <section className="py-24 md:py-32 relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
    <div className="container mx-auto px-4 relative">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Who We Serve</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Industries We <span className="text-gradient">Specialize In</span></h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.name}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl glass hover:border-primary/40 transition-all duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <ind.icon size={26} className="text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground text-center">{ind.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Industries;
