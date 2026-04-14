import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";

const serviceOptions = [
  "Website Design & Development",
  "Shopify / WooCommerce Store",
  "Amazon Store Setup",
  "Custom Web App / Software",
  "AI Chatbot / Agent",
  "SEO Optimization",
  "Digital Marketing / Google Ads",
  "Social Media Marketing",
  "Dropshipping Store",
  "Website Maintenance",
  "Other",
];

const budgetOptions = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Not Sure Yet",
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectClass = "w-full px-5 py-3.5 rounded-xl bg-secondary border border-border/50 text-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm appearance-none";
  const inputClass = "w-full px-5 py-3.5 rounded-xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm";

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className="container mx-auto px-4 relative">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-extrabold">Let's Build Something <span className="text-gradient">Great</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 rounded-2xl glass">
                <CheckCircle size={48} className="text-primary mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" required className={inputClass} />
                <input type="email" placeholder="Email Address" required className={inputClass} />
                <input type="tel" placeholder="Phone Number" className={inputClass} />
                <select required className={selectClass} defaultValue="">
                  <option value="" disabled className="text-muted-foreground">Service Needed</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select required className={selectClass} defaultValue="">
                  <option value="" disabled className="text-muted-foreground">Budget Range</option>
                  {budgetOptions.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                <textarea placeholder="Tell us about your project..." rows={4} required className={`${inputClass} resize-none`} />
                <button type="submit" className="w-full bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity shadow-glow flex items-center justify-center gap-2">
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </motion.div>

          <motion.div className="flex flex-col gap-6" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="p-6 rounded-2xl glass flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Mail size={22} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                <p className="text-muted-foreground text-sm">trendkhan486@gmail.com</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl glass flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone size={22} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Call / WhatsApp</h4>
                <p className="text-muted-foreground text-sm">+971 056 921 7191</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl glass flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Location</h4>
                <p className="text-muted-foreground text-sm">7 Belly Yard, London, UK<br />Asas Tower, Al Taawun, Sharjah, UAE</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
