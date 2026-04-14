import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import imgRestaurant from "@/assets/portfolio-restaurant.jpg";
import imgBeauty from "@/assets/portfolio-beauty.jpg";
import imgHome from "@/assets/portfolio-homeservices.jpg";
import imgRealestate from "@/assets/portfolio-realestate.jpg";
import imgTaskflow from "@/assets/portfolio-taskflow.jpg";
import imgMedical from "@/assets/portfolio-medical.jpg";
import imgFitness from "@/assets/portfolio-fitness.jpg";
import imgInvoice from "@/assets/portfolio-invoice.jpg";
import imgInventory from "@/assets/portfolio-inventory.jpg";
import imgLms from "@/assets/portfolio-lms.jpg";
import imgChatbot from "@/assets/portfolio-chatbot.jpg";
import imgLeadgen from "@/assets/portfolio-leadgen.jpg";
import imgDocumind from "@/assets/portfolio-documind.jpg";
import imgWhatsapp from "@/assets/portfolio-whatsapp.jpg";

const categories = ["All", "Websites", "Web Apps", "Software", "AI & Chatbots"];

const projects = [
  {
    title: "Al Safina Restaurant",
    category: "Websites",
    desc: "A stunning website for a premium UAE restaurant — featuring online reservations, menu display, and Google Maps integration.",
    image: imgRestaurant,
  },
  {
    title: "GlowUp Beauty Studio",
    category: "Websites",
    desc: "Modern booking-enabled website for a luxury beauty salon chain, driving 40% more appointments within the first month.",
    image: imgBeauty,
  },
  {
    title: "QuickFix Home Services",
    category: "Websites",
    desc: "Lead-generation website for a home maintenance company with service area pages and instant quote requests.",
    image: imgHome,
  },
  {
    title: "UrbanNest Real Estate",
    category: "Web Apps",
    desc: "Property listing platform with advanced search filters, virtual tour integration, and agent contact system.",
    image: imgRealestate,
  },
  {
    title: "TaskFlow Pro",
    category: "Web Apps",
    desc: "Full-stack project management web app with real-time collaboration, Kanban boards, time tracking, and team analytics.",
    image: imgTaskflow,
  },
  {
    title: "MedConnect Patient Portal",
    category: "Web Apps",
    desc: "HIPAA-ready patient portal with appointment scheduling, telehealth video calls, prescription management, and lab results.",
    image: imgMedical,
  },
  {
    title: "FitPulse Fitness Tracker",
    category: "Web Apps",
    desc: "Progressive web app for fitness tracking with workout logging, nutrition plans, progress charts, and social challenges.",
    image: imgFitness,
  },
  {
    title: "InvoiceGenius",
    category: "Software",
    desc: "Cloud-based invoicing & accounting software with automated billing, expense tracking, tax reports, and multi-currency support.",
    image: imgInvoice,
  },
  {
    title: "StockSense Inventory",
    category: "Software",
    desc: "Smart inventory management system with barcode scanning, low-stock alerts, supplier management, and sales forecasting.",
    image: imgInventory,
  },
  {
    title: "EduVault LMS",
    category: "Software",
    desc: "Learning management system with course builder, video hosting, quizzes, certificates, and student progress analytics.",
    image: imgLms,
  },
  {
    title: "SupportBot AI",
    category: "AI & Chatbots",
    desc: "GPT-powered customer support chatbot that handles 80% of queries automatically, with seamless human handoff and multilingual support.",
    image: imgChatbot,
  },
  {
    title: "LeadGen AI Agent",
    category: "AI & Chatbots",
    desc: "Intelligent sales agent that qualifies website visitors, books meetings, and syncs leads to your CRM — fully autonomous 24/7.",
    image: imgLeadgen,
  },
  {
    title: "DocuMind AI Assistant",
    category: "AI & Chatbots",
    desc: "Custom AI assistant trained on your business documents — answers employee & customer questions instantly with source citations.",
    image: imgDocumind,
  },
  {
    title: "WhatsApp Order Bot",
    category: "AI & Chatbots",
    desc: "Automated WhatsApp chatbot for restaurants and e-commerce — handles orders, payments, and delivery tracking via conversation.",
    image: imgWhatsapp,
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
              <div className="h-48 overflow-hidden relative">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur flex items-center justify-center">
                    <ExternalLink size={20} className="text-primary" />
                  </div>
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
