import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    role: "Owner, Al Safina Restaurant",
    text: "Trendlinux completely transformed our online presence. Within two months, our online reservations increased by 60%. The website looks absolutely premium — our customers love it.",
  },
  {
    name: "Sarah Mitchell",
    role: "Founder, GlowUp Beauty Studio",
    text: "Working with Waqas was a game-changer. He understood our brand instantly and delivered a website that not only looks stunning but actually brings in new clients every week.",
  },
  {
    name: "Raj Kapoor",
    role: "CEO, QuickFix Home Services",
    text: "We were skeptical about investing in a new website, but the ROI has been incredible. Our lead generation tripled and the site ranks on the first page of Google for our key services.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-24 md:py-32">
    <div className="container mx-auto px-4">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">What Our Clients <span className="text-gradient">Say</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            className="p-8 rounded-2xl glass hover:border-primary/40 transition-all duration-300 flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Quote size={32} className="text-primary/30 mb-4" />
            <p className="text-foreground/90 text-sm leading-relaxed flex-1 mb-6">{t.text}</p>
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={14} className="text-primary fill-primary" />
              ))}
            </div>
            <div>
              <div className="font-semibold text-foreground">{t.name}</div>
              <div className="text-muted-foreground text-sm">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
