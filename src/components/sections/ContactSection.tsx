import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("contact.title")} <span className="text-secondary text-glow-purple">{t("contact.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-xl p-8"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(t("contact.thanks"));
            }}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={t("contact.name")}
                required
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <input
                type="email"
                placeholder={t("contact.email")}
                required
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <textarea
              placeholder={t("contact.message")}
              rows={4}
              required
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
            <Button type="submit" className="font-orbitron w-full glow-cyan">
              {t("contact.send")}
            </Button>
          </form>

          <div className="flex flex-wrap justify-center gap-6 mt-8 pt-6 border-t border-border/50">
            <a href="https://wa.me/87716082844" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono">
              <Phone size={16} /> WhatsApp: 8 771 608 28 44
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="container mx-auto max-w-5xl mt-20 pt-8 border-t border-border/30 text-center">
        <p className="text-xs text-muted-foreground font-mono">
          {t("contact.footer")}
        </p>
      </footer>
    </section>
  );
};

export default ContactSection;
