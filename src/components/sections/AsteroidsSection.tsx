import { useState } from "react";
import { motion } from "framer-motion";
import { asteroids, comets, type SpaceObject } from "@/data/spaceObjects";
import SpaceObjectCard from "@/components/SpaceObjectCard";
import SpaceObjectModal from "@/components/SpaceObjectModal";
import { useLanguage } from "@/i18n/LanguageContext";

const AsteroidsSection = () => {
  const [selected, setSelected] = useState<SpaceObject | null>(null);
  const { t } = useLanguage();

  return (
    <section id="asteroids" className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary text-glow-cyan">{t("asteroids.title")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            {t("asteroids.subtitle")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-24">
          {asteroids.map((a) => (
            <SpaceObjectCard key={a.id} object={a} onClick={() => setSelected(a)} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-secondary text-glow-purple">{t("asteroids.cometsTitle")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            {t("asteroids.cometsSubtitle")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {comets.map((c) => (
            <SpaceObjectCard key={c.id} object={c} onClick={() => setSelected(c)} />
          ))}
        </div>
      </div>

      <SpaceObjectModal
        object={selected}
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </section>
  );
};

export default AsteroidsSection;
