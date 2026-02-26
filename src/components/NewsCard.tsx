import { motion } from "framer-motion";
import type { NewsItem } from "@/data/newsItems";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  item: NewsItem;
  index: number;
  onClick: () => void;
}

const categoryColors: Record<string, string> = {
  Mission:   "border-primary/40 text-primary",
  Discovery: "border-secondary/40 text-secondary",
  Industry:  "border-yellow-400/40 text-yellow-400",
  Science:   "border-green-400/40 text-green-400",
  Policy:    "border-orange-400/40 text-orange-400",
};

const NewsCard = ({ item, index, onClick }: Props) => {
  const { lang } = useLanguage();
  const locale = lang === "ru" ? "ru-RU" : "en-US";

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      onClick={onClick}
      className="glass rounded-xl overflow-hidden text-left hover:glow-cyan transition-shadow duration-300 group w-full flex flex-col"
    >
      <div className="h-44 overflow-hidden relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        <span
          className={`absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider border rounded-full px-2 py-0.5 bg-card/70 backdrop-blur-sm ${categoryColors[item.category]}`}
        >
          {lang === "ru" ? item.category_ru : item.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
          <span>{item.source}</span>
          <span>{new Date(item.date).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>

        <h3 className="font-orbitron text-sm font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {lang === "ru" ? item.title_ru : item.title}
        </h3>

        <p className="text-muted-foreground text-xs font-mono line-clamp-3 flex-1">
          {lang === "ru" ? item.summary_ru : item.summary}
        </p>

        <div className="flex flex-wrap gap-1 mt-1">
          {item.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] font-mono text-muted-foreground border border-border/40 rounded px-1.5 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
};

export default NewsCard;
