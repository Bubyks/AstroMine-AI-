import ReactMarkdown from "react-markdown";
import type { NewsItem } from "@/data/newsItems";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  item: NewsItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categoryColors: Record<string, string> = {
  Mission:   "text-primary",
  Discovery: "text-secondary",
  Industry:  "text-yellow-400",
  Science:   "text-green-400",
  Policy:    "text-orange-400",
};

const NewsModal = ({ item, open, onOpenChange }: Props) => {
  const { lang } = useLanguage();
  if (!item) return null;
  const locale = lang === "ru" ? "ru-RU" : "en-US";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border/50 max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className={`font-mono text-[10px] uppercase tracking-widest ${categoryColors[item.category]}`}>
              {lang === "ru" ? item.category_ru : item.category}
            </span>
            <span className="text-muted-foreground font-mono text-[10px]">·</span>
            <span className="text-muted-foreground font-mono text-[10px]">
              {new Date(item.date).toLocaleDateString(locale, { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="text-muted-foreground font-mono text-[10px]">·</span>
            <span className="text-muted-foreground font-mono text-[10px]">{item.source}</span>
          </div>
          <DialogTitle className="font-orbitron text-lg text-foreground leading-snug">
            {lang === "ru" ? item.title_ru : item.title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-mono text-xs">
            {lang === "ru" ? item.summary_ru : item.summary}
          </DialogDescription>
        </DialogHeader>

        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-cover rounded-lg"
        />

        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className="text-[10px] font-mono text-muted-foreground border border-border/40 rounded px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>

        <div className="prose prose-invert prose-sm max-w-none font-mono text-muted-foreground [&_strong]:text-foreground [&_h2]:font-orbitron [&_h2]:text-sm [&_h2]:text-foreground [&_h3]:font-orbitron [&_h3]:text-xs [&_h3]:text-foreground [&_table]:text-xs [&_th]:text-foreground [&_th]:font-mono [&_td]:font-mono [&_li]:text-muted-foreground">
          <ReactMarkdown>{lang === "ru" ? item.fullContent_ru : item.fullContent}</ReactMarkdown>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NewsModal;
