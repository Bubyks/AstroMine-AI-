import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const partners = ["NASA", "ESA", "SpaceX", "JAXA", "Roscosmos"];

const AboutSection = () => {
  const { t } = useLanguage();

  const team = [
    { name: "Dr. Elena Vasquez", role: t("about.elena.role"), bio: t("about.elena.bio") },
    { name: "Arjun Patel", role: t("about.arjun.role"), bio: t("about.arjun.bio") },
    { name: "Dr. Yuki Tanaka", role: t("about.yuki.role"), bio: t("about.yuki.bio") },
    { name: "Marcus Reed", role: t("about.marcus.role"), bio: t("about.marcus.bio") },
  ];

  return (
    <section id="about" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("about.title")} <span className="text-secondary text-glow-purple">{t("about.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm md:text-base">
            {t("about.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:glow-purple transition-shadow duration-300"
            >
              <h3 className="font-orbitron text-base font-semibold text-foreground">{member.name}</h3>
              <p className="text-primary text-xs font-mono mb-2">{member.role}</p>
              <p className="text-muted-foreground text-sm font-mono">{member.bio}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground text-xs font-mono mb-4 uppercase tracking-widest">{t("about.partners")}</p>
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map((p) => (
              <span
                key={p}
                className="font-orbitron text-sm text-muted-foreground border border-border/50 rounded-lg px-4 py-2 hover:text-primary hover:border-primary/30 transition-colors"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
