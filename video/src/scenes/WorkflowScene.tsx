import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const steps = [
  { title: "Import Excel", sub: "Data & nilai sekaligus", color: C.green, tag: "XLS" },
  { title: "Olah Nilai", sub: "Otomatis per KD", color: C.indigo, tag: "∑" },
  { title: "Raport PDF", sub: "PTS · PAS · Identitas", color: C.pink, tag: "PDF" },
  { title: "Leger Excel", sub: "Unduh satu klik", color: C.amber, tag: "XLS" },
];

export const WorkflowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 1600;
  const progress = interpolate(frame, [30, 130], [0, 1], { ...clampOpts, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 130, gap: 30 }}>
        <Pill>Alur Kerja</Pill>
        <RiseText text="Dari Excel ke raport, tanpa ketik ulang." delay={6} size={84} highlight={["raport,"]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 220 }}>
        <div style={{ position: "relative", width: W, height: 360 }}>
          {/* track */}
          <div style={{ position: "absolute", top: 90, left: 100, right: 100, height: 8, borderRadius: 4, background: C.line }} />
          <div
            style={{
              position: "absolute",
              top: 90,
              left: 100,
              height: 8,
              borderRadius: 4,
              width: (W - 200) * progress,
              background: `linear-gradient(90deg, ${C.green}, ${C.indigo}, ${C.pink}, ${C.amber})`,
              boxShadow: `0 0 30px ${C.indigo}`,
            }}
          />
          {/* moving packet */}
          <div
            style={{
              position: "absolute",
              top: 76,
              left: 100 + (W - 200) * progress - 18,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "white",
              boxShadow: `0 0 40px white`,
              opacity: interpolate(frame, [30, 36, 128, 134], [0, 1, 1, 0], clampOpts),
            }}
          />
          {steps.map((s, i) => {
            const at = 30 + (i / (steps.length - 1)) * 100;
            const x = 100 + (i / (steps.length - 1)) * (W - 200);
            const on = interpolate(frame, [at - 4, at + 10], [0, 1], clampOpts);
            return (
              <div
                key={s.title}
                style={{
                  position: "absolute",
                  left: x - 170,
                  top: 0,
                  width: 340,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  fontFamily: FONT,
                  opacity: interpolate(frame, [10 + i * 5, 24 + i * 5], [0, 1], clampOpts),
                }}
              >
                <div
                  style={{
                    width: 180,
                    height: 180,
                    borderRadius: 44,
                    background: on > 0.5 ? s.color : C.card,
                    border: `3px solid ${s.color}`,
                    color: on > 0.5 ? C.bg : s.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 50,
                    fontWeight: 800,
                    boxShadow: on > 0.5 ? `0 0 60px ${s.color}AA` : "none",
                    scale: 1 + Math.sin(on * Math.PI) * 0.18,
                  }}
                >
                  {s.tag}
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, color: C.text, marginTop: 30 }}>{s.title}</div>
                <div style={{ fontSize: 30, color: C.muted, marginTop: 8 }}>{s.sub}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
