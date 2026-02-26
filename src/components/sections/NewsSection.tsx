import { useState } from "react";
import { motion } from "framer-motion";
import { newsItems, type NewsItem } from "@/data/newsItems";
import NewsCard from "@/components/NewsCard";
import NewsModal from "@/components/NewsModal";
import { useLanguage } from "@/i18n/LanguageContext";

const NewsSection = () => {
  const [selected, setSelected] = useState<NewsItem | null>(null);
  const { t } = useLanguage();

  return (
    <section id="news" className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("news.title")} <span className="text-primary text-glow-cyan">{t("news.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            {t("news.subtitle")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {newsItems.map((item, i) => (
            <NewsCard key={item.id} item={item} index={i} onClick={() => setSelected(item)} />
          ))}
        </div>
      </div>

      <NewsModal
        item={selected}
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </section>
  );
};

export default NewsSection;
