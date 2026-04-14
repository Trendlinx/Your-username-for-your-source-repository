import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "Most websites are completed within 1–3 weeks depending on complexity. E-commerce stores and custom web apps may take 3–6 weeks. We'll give you a clear timeline before we start.",
  },
  {
    q: "Do you provide website hosting and domain?",
    a: "Yes! We can help you set up hosting and domain registration. We recommend the best hosting solutions based on your project needs and budget.",
  },
  {
    q: "Can you help with Amazon and Shopify store setup?",
    a: "Absolutely! We specialize in Shopify, WooCommerce, and Amazon store setup including product listings, SEO optimization, and PPC campaign management.",
  },
  {
    q: "Do you offer ongoing support after the website is live?",
    a: "Yes, all our plans include free support (1–6 months depending on plan). We also offer monthly maintenance packages for updates, security, and performance monitoring.",
  },
  {
    q: "What if I'm not happy with the design?",
    a: "We offer unlimited design revisions until you're 100% satisfied. We work closely with you throughout the process to ensure the final result matches your vision.",
  },
  {
    q: "Do you work with clients outside the UAE?",
    a: "Yes! We work with clients worldwide. With offices in London (UK) and Sharjah (UAE), we serve businesses across the Middle East, Europe, and beyond.",
  },
];

const FAQ = () => (
  <section id="faq" className="py-24 md:py-32 relative">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">FAQ</p>
        <h2 className="text-3xl md:text-5xl font-extrabold">Frequently Asked <span className="text-gradient">Questions</span></h2>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="glass rounded-xl px-6 border-border/50">
              <AccordionTrigger className="text-foreground text-sm font-semibold hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQ;
