import { Suspense, useState, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Scene from "./Scene";
import { PlanetTooltip, AsteroidTooltip } from "./Tooltip";
import type { AsteroidData } from "@/data/solarSystemData";
import { asteroids } from "@/data/solarSystemData";
import { useLanguage } from "@/i18n/LanguageContext";

const SolarSystemMap = () => {
  const [planetHover, setPlanetHover] = useState<{ name: string; pos: [number, number] } | null>(null);
  const [asteroidHover, setAsteroidHover] = useState<{ data: AsteroidData; pos: [number, number] } | null>(null);
  const { t } = useLanguage();

  const handlePlanetHover = useCallback((name: string | null, pos: [number, number] | null) => {
    setPlanetHover(name && pos ? { name, pos } : null);
  }, []);

  const handleAsteroidHover = useCallback((data: AsteroidData | null, pos: [number, number] | null) => {
    setAsteroidHover(data && pos ? { data, pos } : null);
  }, []);

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 18, 30], fov: 55, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene onPlanetHover={handlePlanetHover} onAsteroidHover={handleAsteroidHover} />
          <OrbitControls
            enablePan={false}
            minDistance={8}
            maxDistance={70}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={0.1}
            autoRotate
            autoRotateSpeed={0.25}
            enableDamping
            dampingFactor={0.07}
          />
        </Suspense>
      </Canvas>

      {planetHover && <PlanetTooltip name={planetHover.name} pos={planetHover.pos} />}
      {asteroidHover && <AsteroidTooltip data={asteroidHover.data} pos={asteroidHover.pos} />}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass rounded-xl p-3 text-xs font-mono space-y-1.5 hidden sm:block">
        <p className="text-muted-foreground uppercase tracking-widest text-[9px] mb-2">{t("solar.legend")}</p>
        {[
          { color: "bg-red-500", label: t("solar.hazardous") },
          { color: "bg-violet-400", label: t("solar.asteroid") },
          { color: "bg-cyan-400", label: t("solar.highValue") },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${l.color}`} />
            <span className="text-muted-foreground">{l.label}</span>
          </div>
        ))}
      </div>

      {/* Controls hint */}
      <div className="absolute bottom-4 right-4 glass rounded-xl px-3 py-2 hidden sm:block">
        <p className="text-muted-foreground font-mono text-[10px]">{t("solar.controls")}</p>
      </div>

      {/* Asteroid quick-list */}
      <div className="absolute top-4 right-4 glass rounded-xl p-3 hidden lg:block">
        <p className="text-muted-foreground uppercase tracking-widest text-[9px] mb-2 font-mono">{t("solar.tracked")}</p>
        <div className="space-y-1.5">
          {asteroids.map((a) => (
            <div key={a.id} className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: a.color }}
              />
              <span className="font-mono text-[10px] text-muted-foreground">{a.name}</span>
              {a.hazardous && (
                <span className="text-[8px] text-red-400 font-mono animate-pulse">⚠</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolarSystemMap;
