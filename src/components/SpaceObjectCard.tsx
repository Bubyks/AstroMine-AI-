import { motion } from "framer-motion";
import type { SpaceObject } from "@/data/spaceObjects";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  object: SpaceObject;
  onClick: () => void;
}

const riskColors: Record<string, string> = {
  Low: "text-green-400",
  Medium: "text-yellow-400",
  High: "text-orange-400",
  Critical: "text-red-400",
};

const riskLabels: Record<string, string> = {
  Low: "Низкий",
  Medium: "Средний",
  High: "Высокий",
  Critical: "Критический",
};

const SpaceObjectCard = ({ object, onClick }: Props) => {
  const { t, lang } = useLanguage();

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className="glass rounded-xl overflow-hidden text-left hover:glow-cyan transition-shadow duration-300 group w-full"
    >
      <div className="h-40 overflow-hidden">
        <img
          src={object.image}
          alt={object.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-orbitron text-sm font-bold text-foreground mb-1 truncate">{object.name}</h3>
        <p className="text-muted-foreground text-xs font-mono mb-3 line-clamp-2">{lang === "ru" ? object.shortDesc_ru : object.shortDesc}</p>
        <div className="grid grid-cols-3 gap-2 text-xs font-mono">
          <div>
            <p className="text-muted-foreground">{t("card.value")}</p>
            <p className="text-primary font-semibold truncate">{object.estimatedValue}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Δv</p>
            <p className="text-foreground">{object.deltaV}</p>
          </div>
          <div>
            <p className="text-muted-foreground">{t("card.risk")}</p>
            <p className={riskColors[object.riskLevel]}>{lang === "ru" ? riskLabels[object.riskLevel] : object.riskLevel}</p>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

export default SpaceObjectCard;
