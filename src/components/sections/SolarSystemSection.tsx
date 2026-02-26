import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const SolarSystemMap = lazy(() => import("@/components/solar-system/SolarSystemMap"));

const SolarSystemSection = () => {
  const { t } = useLanguage();

  return (
    <section id="map" className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("solar.title")} <span className="text-secondary text-glow-purple">{t("solar.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            {t("solar.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden"
          style={{ height: "600px" }}
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="font-mono text-xs text-muted-foreground">{t("solar.loading")}</p>
                </div>
              </div>
            }
          >
            <SolarSystemMap />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
};

export default SolarSystemSection;
