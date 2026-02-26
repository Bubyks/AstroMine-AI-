import { motion } from "framer-motion";
import { Brain, Database, BarChart3, Shield } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const IdeaSection = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Database, title: t("idea.dataAggregation"), desc: t("idea.dataAggregationDesc") },
    { icon: Brain, title: t("idea.aiAnalysis"), desc: t("idea.aiAnalysisDesc") },
    { icon: BarChart3, title: t("idea.actionableIntelligence"), desc: t("idea.actionableIntelligenceDesc") },
    { icon: Shield, title: t("idea.riskAssessment"), desc: t("idea.riskAssessmentDesc") },
  ];

  return (
    <section id="idea" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("idea.title")} <span className="text-primary text-glow-cyan">{t("idea.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm md:text-base">
            {t("idea.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:glow-cyan transition-shadow duration-300"
            >
              <f.icon className="text-primary mb-4" size={32} />
              <h3 className="font-orbitron text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm font-mono">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IdeaSection;
