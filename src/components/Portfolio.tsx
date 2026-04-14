import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const categories = ["All", "Websites", "Web Apps", "Software", "AI & Chatbots"];

const projects = [
  {
    title: "Al Safina Restaurant",
    category: "Websites",
    desc: "A stunning website for a premium UAE restaurant — featuring online reservations, menu display, and Google Maps integration.",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "GlowUp Beauty Studio",
    category: "Websites",
    desc: "Modern booking-enabled website for a luxury beauty salon chain, driving 40% more appointments within the first month.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "QuickFix Home Services",
    category: "Websites",
    desc: "Lead-generation website for a home maintenance company with service area pages and instant quote requests.",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    title: "UrbanNest Real Estate",
    category: "Web Apps",
    desc: "Property listing platform with advanced search filters, virtual tour integration, and agent contact system.",
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    title: "TaskFlow Pro",
    category: "Web Apps",
    desc: "Full-stack project management web app with real-time collaboration, Kanban boards, time tracking, and team analytics.",
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    title: "MedConnect Patient Portal",
    category: "Web Apps",
    desc: "HIPAA-ready patient portal with appointment scheduling, telehealth video calls, prescription management, and lab results.",
    color: "from-rose-500/20 to-rose-500/5",
  },
  {
    title: "FitPulse Fitness Tracker",
    category: "Web Apps",
    desc: "Progressive web app for fitness tracking with workout logging, nutrition plans, progress charts, and social challenges.",
    color: "from-orange-500/20 to-orange-500/5",
  },
  {
    title: "InvoiceGenius",
    category: "Software",
    desc: "Cloud-based invoicing & accounting software with automated billing, expense tracking, tax reports, and multi-currency support.",
    color: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    title: "StockSense Inventory",
    category: "Software",
    desc: "Smart inventory management system with barcode scanning, low-stock alerts, supplier management, and sales forecasting.",
    color: "from-lime-500/20 to-lime-500/5",
  },
  {
    title: "EduVault LMS",
    category: "Software",
    desc: "Learning management system with course builder, video hosting, quizzes, certificates, and student progress analytics.",
    color: "from-indigo-500/20 to-indigo-500/5",
  },
  {
    title: "SupportBot AI",
    category: "AI & Chatbots",
    desc: "GPT-powered customer support chatbot that handles 80% of queries automatically, with seamless human handoff and multilingual support.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
  },
  {
    title: "LeadGen AI Agent",
    category: "AI & Chatbots",
    desc: "Intelligent sales agent that qualifies website visitors, books meetings, and syncs leads to your CRM — fully autonomous 24/7.",
    color: "from-teal-500/20 to-teal-500/5",
  },
  {
    title: "DocuMind AI Assistant",
    category: "AI & Chatbots",
    desc: "Custom AI assistant trained on your business documents — answers employee & customer questions instantly with source citations.",
    color: "from-sky-500/20 to-sky-500/5",
  },
  {
    title: "WhatsApp Order Bot",
    category: "AI & Chatbots",
    desc: "Automated WhatsApp chatbot for restaurants and e-commerce — handles orders, payments, and delivery tracking via conversation.",
    color: "from-green-500/20 to-green-500/5",
  },
];

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
          <h2 className="text-3xl md:text-5xl font-extrabold">Projects That <span className="text-gradient">Speak Results</span></h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              className="group relative rounded-2xl border border-border/50 overflow-hidden hover:border-primary/40 transition-all duration-300 shadow-card hover:shadow-glow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              layout
            >
              <div className={`h-40 bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-2xl bg-card/80 backdrop-blur flex items-center justify-center">
                  <ExternalLink size={22} className="text-primary group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="p-5 bg-gradient-card">
                <span className="text-primary text-xs font-semibold tracking-wider uppercase">{p.category}</span>
                <h3 className="text-lg font-bold mt-1 mb-2 text-foreground">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
