import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$499",
    desc: "Perfect for small businesses getting online",
    features: [
      "5-Page Responsive Website",
      "Mobile-Friendly Design",
      "Basic SEO Setup",
      "Contact Form Integration",
      "Social Media Links",
      "1 Month Free Support",
    ],
    popular: false,
  },
  {
    name: "Business",
    price: "$999",
    desc: "For growing brands that need more power",
    features: [
      "10-Page Custom Website",
      "E-commerce / Shopify Setup",
      "Advanced SEO & Analytics",
      "WhatsApp & Live Chat Integration",
      "Blog / News Section",
      "Google Ads Setup",
      "3 Months Free Support",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$2,499",
    desc: "Full-scale digital transformation package",
    features: [
      "Unlimited Pages & Features",
      "Custom Web App / Software",
      "AI Chatbot Integration",
      "Amazon Store Setup",
      "Full Digital Marketing Package",
      "Social Media Management",
      "Priority Support for 6 Months",
      "Dedicated Project Manager",
    ],
    popular: false,
  },
];

const Pricing = () => (
  <section id="pricing" className="py-24 md:py-32 relative">
    <div className="container mx-auto px-4">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Pricing</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Transparent <span className="text-gradient">Pricing Plans</span></h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">No hidden fees. Choose the plan that fits your business goals.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            className={`relative rounded-2xl p-8 border transition-all duration-300 ${
              plan.popular
                ? "bg-gradient-card border-primary/50 shadow-glow scale-[1.02]"
                : "bg-gradient-card border-border/50 hover:border-primary/30 shadow-card"
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Star size={12} /> Most Popular
              </div>
            )}
            <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
            <p className="text-muted-foreground text-sm mt-1 mb-5">{plan.desc}</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
              <span className="text-muted-foreground text-sm ml-1">/ project</span>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check size={16} className="text-primary mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all ${
                plan.popular
                  ? "bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
                  : "glass text-foreground hover:border-primary/50"
              }`}
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
