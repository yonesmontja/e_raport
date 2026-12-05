import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const eras = [
  { name: "KTSP 2006", color: C.muted },
  { name: "Kurikulum 2013", color: C.indigo },
  { name: "Kurikulum Merdeka", color: C.green },
  { name: "Pembelajaran Mendalam", color: C.amber },
];

export const VHook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.pink} />
      <AbsoluteFill style={{ alignItems: "center", padding: "260px 80px 0" }}>
        <RiseText text="Kurikulum berganti lagi?" delay={0} size={104} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 28, paddingTop: 80 }}>
        {eras.map((e, i) => {
          const d = 20 + i * 14;
          return (
            <div
              key={e.name}
              style={{
                width: 860,
                padding: "34px 44px",
                borderRadius: 32,
                background: C.card,
                border: `3px solid ${e.color}`,
                fontFamily: FONT,
                fontSize: 56,
                fontWeight: 800,
                color: C.text,
                display: "flex",
                alignItems: "center",
                gap: 28,
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
                opacity: interpolate(frame, [d, d + 10], [0, 1], clampOpts),
                translate: interpolate(frame, [d, d + 22], ["0px -260px", "0px 0px"], {
                  ...clampOpts,
                  easing: Easing.bezier(0.34, 1.4, 0.64, 1),
                }),
                rotate: interpolate(frame, [d, d + 22], [`${i % 2 ? 8 : -8}deg`, `${i % 2 ? 1.5 : -1.5}deg`], clampOpts),
              }}
            >
              <span style={{ width: 26, height: 26, borderRadius: "50%", background: e.color, flexShrink: 0 }} />
              {e.name}
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", padding: "0 80px 300px" }}>
        <RiseText text="Raport tetap aman." delay={82} size={96} color={C.amber} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
