import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

const PricingSection = () => {
  const { t } = useLanguage();

  const tiers = [
    {
      name: t("pricing.explorer"),
      price: t("pricing.free"),
      desc: t("pricing.explorerDesc"),
      features: [
        t("pricing.f.publicDb"),
        t("pricing.f.5queries"),
        t("pricing.f.basicRisk"),
        t("pricing.f.communitySupport"),
      ],
      highlight: false,
    },
    {
      name: t("pricing.mission"),
      price: "$299/mo",
      desc: t("pricing.missionDesc"),
      features: [
        t("pricing.f.fullDb"),
        t("pricing.f.unlimitedAi"),
        t("pricing.f.detailedReports"),
        t("pricing.f.apiAccess"),
        t("pricing.f.prioritySupport"),
        t("pricing.f.customAlerts"),
      ],
      highlight: true,
    },
    {
      name: t("pricing.enterprise"),
      price: t("pricing.custom"),
      desc: t("pricing.enterpriseDesc"),
      features: [
        t("pricing.f.everythingMission"),
        t("pricing.f.customModels"),
        t("pricing.f.dedicatedAnalyst"),
        t("pricing.f.sla"),
        t("pricing.f.whiteLabel"),
        t("pricing.f.onPremise"),
      ],
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("pricing.title")} <span className="text-primary text-glow-cyan">{t("pricing.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm md:text-base">
            {t("pricing.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`glass rounded-xl p-6 flex flex-col ${tier.highlight ? "glow-cyan border-primary/40" : ""}`}
            >
              <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">{tier.name}</h3>
              <p className="font-orbitron text-2xl font-black text-primary mb-2">{tier.price}</p>
              <p className="text-muted-foreground text-sm font-mono mb-6">{tier.desc}</p>
              <ul className="flex-1 space-y-2 mb-6">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm font-mono text-foreground">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.highlight ? "default" : "outline"}
                className="font-orbitron w-full"
              >
                {tier.price === t("pricing.custom") ? t("pricing.contactSales") : t("pricing.getStarted")}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
