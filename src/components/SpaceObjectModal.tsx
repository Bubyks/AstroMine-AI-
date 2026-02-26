import type { SpaceObject } from "@/data/spaceObjects";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  object: SpaceObject | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const riskColors: Record<string, string> = {
  Low: "text-green-400",
  Medium: "text-yellow-400",
  High: "text-orange-400",
  Critical: "text-red-400 animate-pulse",
};

const riskLabels: Record<string, string> = {
  Low: "Низкий",
  Medium: "Средний",
  High: "Высокий",
  Critical: "Критический",
};

const SpaceObjectModal = ({ object, open, onOpenChange }: Props) => {
  const { t, lang } = useLanguage();
  if (!object) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border/50 max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-orbitron text-xl text-foreground">
            {object.name}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-mono text-xs">
            {object.type === "asteroid" ? t("modal.asteroid") : t("modal.comet")} · {t("modal.discovered")} {object.discoveryYear} {t("modal.by")} {object.discoveredBy}
          </DialogDescription>
        </DialogHeader>

        <img
          src={object.image}
          alt={object.name}
          className="w-full h-48 object-cover rounded-lg"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: t("modal.diameter"), value: object.diameter },
            { label: "Δv", value: object.deltaV },
            { label: t("modal.orbitalPeriod"), value: object.orbitalPeriod },
            { label: t("card.risk"), value: lang === "ru" ? riskLabels[object.riskLevel] : object.riskLevel, className: riskColors[object.riskLevel] },
          ].map((s) => (
            <div key={s.label} className="bg-muted/30 rounded-lg p-3 text-center">
              <p className="text-muted-foreground text-[10px] font-mono uppercase">{s.label}</p>
              <p className={`font-mono text-sm font-semibold ${s.className || "text-foreground"}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 rounded-lg p-3 text-center">
          <p className="text-muted-foreground text-[10px] font-mono uppercase">{t("modal.estimatedValue")}</p>
          <p className="font-orbitron text-lg font-bold text-primary text-glow-cyan">{object.estimatedValue}</p>
        </div>

        <div>
          <h4 className="font-orbitron text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">{t("modal.composition")}</h4>
          <div className="space-y-2">
            {object.composition.map((c) => (
              <div key={c.material}>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-muted-foreground">{lang === "ru" ? c.material_ru : c.material}</span>
                  <span className="text-foreground">{c.percentage}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${c.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-orbitron text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">{t("modal.aiAnalysis")}</h4>
          <p className="text-sm font-mono text-muted-foreground leading-relaxed">{lang === "ru" ? object.aiSummary_ru : object.aiSummary}</p>
        </div>

        {object.missionHistory.length > 0 && (
          <div>
            <h4 className="font-orbitron text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">{t("modal.missionHistory")}</h4>
            <ul className="space-y-1">
              {(lang === "ru" ? object.missionHistory_ru : object.missionHistory).map((m) => (
                <li key={m} className="text-xs font-mono text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-0.5">▸</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SpaceObjectModal;
