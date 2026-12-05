import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const dims = [
  { t: "Keimanan & Ketakwaan", v: 0.92 },
  { t: "Kewargaan", v: 0.84 },
  { t: "Penalaran Kritis", v: 0.78 },
  { t: "Kreativitas", v: 0.88 },
  { t: "Kolaborasi", v: 0.95 },
  { t: "Kemandirian", v: 0.8 },
  { t: "Kesehatan", v: 0.9 },
  { t: "Komunikasi", v: 0.86 },
];
const palette = [C.indigo, C.green, C.amber, C.pink];

export const VDimensi: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.green} />
      <AbsoluteFill style={{ alignItems: "center", padding: "220px 80px 0", gap: 30 }}>
        <Pill color={C.green}>Kokurikuler</Pill>
        <RiseText text="8 Dimensi Profil Lulusan." delay={4} size={96} highlight={["8"]} />
        <div style={{ fontFamily: FONT, fontSize: 44, color: C.muted, textAlign: "center", opacity: interpolate(frame, [20, 34], [0, 1], clampOpts) }}>
          Perkembangan tiap murid tercatat rapi.
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 720 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: 920 }}>
          {dims.map((d, i) => {
            const st = 30 + i * 6;
            const c = palette[i % 4];
            const fill = interpolate(frame, [st + 10, st + 50], [0, d.v], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) });
            return (
              <div
                key={d.t}
                style={{
                  height: 190,
                  borderRadius: 28,
                  background: C.card,
                  border: `2px solid ${c}55`,
                  padding: "26px 30px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  fontFamily: FONT,
                  opacity: interpolate(frame, [st, st + 10], [0, 1], clampOpts),
                  scale: interpolate(frame, [st, st + 18], [0.6, 1], { ...clampOpts, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 30, fontWeight: 800, color: c }}>{String(i + 1).padStart(2, "0")}</span>
                  <span style={{ fontSize: 30, color: C.muted }}>{Math.round(fill * 100)}%</span>
                </div>
                <div style={{ fontSize: 36, fontWeight: 800, color: C.text, lineHeight: 1.1 }}>{d.t}</div>
                <div style={{ height: 12, borderRadius: 6, background: C.line }}>
                  <div style={{ height: 12, borderRadius: 6, width: `${fill * 100}%`, background: c }} />
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
