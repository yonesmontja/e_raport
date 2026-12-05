import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const prinsip = [
  { n: "01", t: "Berkesadaran", d: "Murid paham tujuan belajarnya", c: C.indigo },
  { n: "02", t: "Bermakna", d: "Terhubung dengan kehidupan nyata", c: C.green },
  { n: "03", t: "Menggembirakan", d: "Belajar dengan gembira & tertantang", c: C.amber },
];

export const VPrinsip: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.amber} />
      <AbsoluteFill style={{ alignItems: "center", padding: "240px 80px 0", gap: 30 }}>
        <Pill color={C.amber}>Deep Learning</Pill>
        <RiseText text="Pembelajaran Mendalam." delay={4} size={100} highlight={["Mendalam."]} />
        <div style={{ fontFamily: FONT, fontSize: 46, color: C.muted, opacity: interpolate(frame, [20, 34], [0, 1], clampOpts) }}>
          Tiga prinsip, satu raport.
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 36, paddingTop: 300 }}>
        {prinsip.map((p, i) => {
          const d = 28 + i * 14;
          return (
            <div
              key={p.t}
              style={{
                width: 920,
                borderRadius: 36,
                background: `linear-gradient(90deg, ${p.c}22, ${C.card})`,
                border: `2px solid ${p.c}66`,
                padding: "40px 48px",
                display: "flex",
                alignItems: "center",
                gap: 40,
                fontFamily: FONT,
                boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
                opacity: interpolate(frame, [d, d + 12], [0, 1], clampOpts),
                translate: interpolate(frame, [d, d + 24], [`${i % 2 ? 300 : -300}px 0px`, "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
              }}
            >
              <div style={{ fontSize: 96, fontWeight: 800, color: p.c, lineHeight: 1 }}>{p.n}</div>
              <div>
                <div style={{ fontSize: 64, fontWeight: 800, color: C.text }}>{p.t}</div>
                <div style={{ fontSize: 38, color: C.muted, marginTop: 8 }}>{p.d}</div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
