import type { AsteroidData } from "@/data/solarSystemData";

interface PlanetTooltipProps {
  name: string;
  pos: [number, number];
}

interface AsteroidTooltipProps {
  data: AsteroidData;
  pos: [number, number];
}

export const PlanetTooltip = ({ name, pos }: PlanetTooltipProps) => (
  <div
    className="fixed z-50 pointer-events-none select-none"
    style={{ left: pos[0] + 14, top: pos[1] - 12 }}
  >
    <div className="glass rounded-lg px-3 py-1.5 border border-border/60">
      <p className="font-orbitron text-xs text-foreground">{name}</p>
    </div>
  </div>
);

export const AsteroidTooltip = ({ data, pos }: AsteroidTooltipProps) => {
  const riskColor: Record<string, string> = {
    Low: "text-green-400",
    Medium: "text-yellow-400",
    High: "text-orange-400",
    Critical: "text-red-400",
  };

  return (
    <div
      className="fixed z-50 pointer-events-none select-none"
      style={{ left: pos[0] + 14, top: pos[1] - 12 }}
    >
      <div className="glass rounded-xl border border-border/60 p-3 max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <p className="font-orbitron text-xs font-bold text-foreground">{data.name}</p>
          {data.hazardous && (
            <span className="text-[9px] font-mono text-red-400 border border-red-400/40 rounded-full px-1.5 py-0.5 animate-pulse">
              ⚠ HAZARDOUS
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-2">
          {[
            { label: "Type", value: data.tooltip.type },
            { label: "Diameter", value: data.tooltip.diameter },
            { label: "Δv", value: data.tooltip.deltaV },
            { label: "Value", value: data.tooltip.value },
          ].map((r) => (
            <div key={r.label}>
              <p className="text-[9px] font-mono text-muted-foreground uppercase">{r.label}</p>
              <p className="text-[10px] font-mono text-foreground">{r.value}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1 mb-2">
          <span className="text-[9px] font-mono text-muted-foreground uppercase">Risk:</span>
          <span className={`text-[10px] font-mono font-semibold ${riskColor[data.tooltip.risk]}`}>
            {data.tooltip.risk}
          </span>
        </div>
        <p className="text-[10px] font-mono text-muted-foreground leading-relaxed">{data.tooltip.summary}</p>
      </div>
    </div>
  );
};
