import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Factory, Droplets, TreePine, Flame, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Progress } from "@/components/ui/progress";

interface AsteroidEcoData {
  name: string;
  resource: string;
  resource_ru: string;
  earthCO2: number; // tonnes CO2 per kg mined on Earth
  spaceCO2: number;
  earthWater: number; // liters per kg
  spaceWater: number;
  earthDeforestation: number; // m² per kg
  earthToxicWaste: number; // kg per kg mined
  savedValue: string;
  savedValue_ru: string;
}

const ecoData: AsteroidEcoData[] = [
  {
    name: "16 Psyche",
    resource: "Iron & Nickel",
    resource_ru: "Железо и Никель",
    earthCO2: 1.8,
    spaceCO2: 0.02,
    earthWater: 45,
    spaceWater: 0,
    earthDeforestation: 12,
    earthToxicWaste: 2.5,
    savedValue: "~99% less CO₂ emissions",
    savedValue_ru: "~99% меньше выбросов CO₂",
  },
  {
    name: "101955 Bennu",
    resource: "Platinum Group Metals",
    resource_ru: "Металлы платиновой группы",
    earthCO2: 12.5,
    spaceCO2: 0.05,
    earthWater: 380,
    spaceWater: 0,
    earthDeforestation: 35,
    earthToxicWaste: 8.2,
    savedValue: "~99.6% less CO₂ emissions",
    savedValue_ru: "~99,6% меньше выбросов CO₂",
  },
  {
    name: "433 Eros",
    resource: "Gold & Platinum",
    resource_ru: "Золото и Платина",
    earthCO2: 18.9,
    spaceCO2: 0.08,
    earthWater: 560,
    spaceWater: 0,
    earthDeforestation: 48,
    earthToxicWaste: 12.4,
    savedValue: "~99.6% less CO₂ emissions",
    savedValue_ru: "~99,6% меньше выбросов CO₂",
  },
];

const EcoCounterSection = () => {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState(0);
  const data = ecoData[selected];

  const reductionCO2 = Math.round((1 - data.spaceCO2 / data.earthCO2) * 100);

  return (
    <section id="eco" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("eco.title")}{" "}
            <span className="text-primary text-glow-cyan">{t("eco.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm md:text-base">
            {t("eco.subtitle")}
          </p>
        </motion.div>

        {/* Asteroid selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {ecoData.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setSelected(i)}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 border ${
                selected === i
                  ? "border-primary bg-primary/20 text-primary shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50"
              }`}
            >
              {item.name}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {/* Resource label */}
            <p className="text-center text-muted-foreground font-mono text-xs mb-6">
              {t("eco.resource")}: <span className="text-foreground">{lang === "ru" ? data.resource_ru : data.resource}</span>
            </p>

            {/* Comparison cards */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Earth mining */}
              <div className="glass rounded-xl p-6 border border-destructive/30">
                <div className="flex items-center gap-3 mb-5">
                  <Factory className="text-destructive" size={28} />
                  <h3 className="font-orbitron text-lg font-semibold text-foreground">
                    {t("eco.earthMining")}
                  </h3>
                </div>
                <div className="space-y-4">
                  <StatRow
                    icon={<Flame size={16} className="text-destructive" />}
                    label={t("eco.co2")}
                    value={`${data.earthCO2} ${t("eco.tPerKg")}`}
                    barValue={100}
                    barColor="bg-destructive"
                  />
                  <StatRow
                    icon={<Droplets size={16} className="text-blue-400" />}
                    label={t("eco.water")}
                    value={`${data.earthWater} ${t("eco.lPerKg")}`}
                    barValue={100}
                    barColor="bg-blue-400"
                  />
                  <StatRow
                    icon={<TreePine size={16} className="text-green-400" />}
                    label={t("eco.deforestation")}
                    value={`${data.earthDeforestation} ${t("eco.m2PerKg")}`}
                    barValue={100}
                    barColor="bg-green-400"
                  />
                  <StatRow
                    icon={<Factory size={16} className="text-orange-400" />}
                    label={t("eco.toxicWaste")}
                    value={`${data.earthToxicWaste} ${t("eco.kgPerKg")}`}
                    barValue={100}
                    barColor="bg-orange-400"
                  />
                </div>
              </div>

              {/* Space mining */}
              <div className="glass rounded-xl p-6 border border-primary/30">
                <div className="flex items-center gap-3 mb-5">
                  <Leaf className="text-primary" size={28} />
                  <h3 className="font-orbitron text-lg font-semibold text-foreground">
                    {t("eco.spaceMining")}
                  </h3>
                </div>
                <div className="space-y-4">
                  <StatRow
                    icon={<Flame size={16} className="text-primary" />}
                    label={t("eco.co2")}
                    value={`${data.spaceCO2} ${t("eco.tPerKg")}`}
                    barValue={Math.max((data.spaceCO2 / data.earthCO2) * 100, 2)}
                    barColor="bg-primary"
                  />
                  <StatRow
                    icon={<Droplets size={16} className="text-primary" />}
                    label={t("eco.water")}
                    value={`0 ${t("eco.lPerKg")}`}
                    barValue={2}
                    barColor="bg-primary"
                  />
                  <StatRow
                    icon={<TreePine size={16} className="text-primary" />}
                    label={t("eco.deforestation")}
                    value={`0 ${t("eco.m2PerKg")}`}
                    barValue={2}
                    barColor="bg-primary"
                  />
                  <StatRow
                    icon={<Factory size={16} className="text-primary" />}
                    label={t("eco.toxicWaste")}
                    value={`0 ${t("eco.kgPerKg")}`}
                    barValue={2}
                    barColor="bg-primary"
                  />
                </div>
              </div>
            </div>

            {/* Big savings banner */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-xl p-6 text-center border border-primary/20"
            >
              <Leaf className="mx-auto text-primary mb-3" size={36} />
              <p className="font-orbitron text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-2">
                {reductionCO2}% {t("eco.lessCO2")}
              </p>
              <p className="text-muted-foreground font-mono text-sm max-w-lg mx-auto">
                {t("eco.savingsDesc")}
              </p>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <MiniStat emoji="🌲" value={`${data.earthDeforestation} m²`} label={t("eco.forestSaved")} />
                <MiniStat emoji="💧" value={`${data.earthWater} L`} label={t("eco.waterSaved")} />
                <MiniStat emoji="☁️" value={`${data.earthCO2} t`} label={t("eco.co2Avoided")} />
                <MiniStat emoji="☢️" value={`${data.earthToxicWaste} kg`} label={t("eco.wastePrevented")} />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const StatRow = ({
  icon,
  label,
  value,
  barValue,
  barColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  barValue: number;
  barColor: string;
}) => (
  <div>
    <div className="flex items-center justify-between mb-1">
      <span className="flex items-center gap-2 text-muted-foreground text-xs font-mono">
        {icon} {label}
      </span>
      <span className="text-foreground text-xs font-mono font-semibold">{value}</span>
    </div>
    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${barColor}`}
        initial={{ width: 0 }}
        whileInView={{ width: `${barValue}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  </div>
);

const MiniStat = ({ emoji, value, label }: { emoji: string; value: string; label: string }) => (
  <div className="glass rounded-lg p-3">
    <span className="text-xl">{emoji}</span>
    <p className="font-orbitron text-sm font-bold text-foreground mt-1">{value}</p>
    <p className="text-muted-foreground text-[10px] font-mono">{label}</p>
  </div>
);

export default EcoCounterSection;

