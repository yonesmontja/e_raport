import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const bars = [72, 85, 64, 91, 78, 88];
const classes = ["1A", "2A", "3A", "4A", "5A", "6A"];
const stats = [
  { label: "Siswa", value: 312, color: C.indigo },
  { label: "Guru", value: 24, color: C.green },
  { label: "Mapel", value: 16, color: C.amber },
];

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.indigo} />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 160px", gap: 90 }}>
        <div style={{ width: 620, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 36 }}>
          <Pill>Dashboard</Pill>
          <div style={{ textAlign: "left" }}>
            <RiseText text="Semua data, sekali pandang." delay={6} size={92} highlight={["sekali"]} align="flex-start" />
          </div>
          <div style={{ fontFamily: FONT, fontSize: 42, color: C.muted, lineHeight: 1.35, opacity: interpolate(frame, [26, 42], [0, 1], clampOpts) }}>
            Responsif di laptop maupun ponsel.
          </div>
        </div>
        {/* Mock window */}
        <div
          style={{
            flex: 1,
            height: 720,
            borderRadius: 32,
            background: C.card,
            border: `2px solid ${C.line}`,
            boxShadow: "0 50px 100px rgba(0,0,0,0.5)",
            overflow: "hidden",
            fontFamily: FONT,
            opacity: interpolate(frame, [8, 24], [0, 1], clampOpts),
            scale: interpolate(frame, [8, 40], [0.85, 1], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
            rotate: interpolate(frame, [8, 40], ["-4deg", "0deg"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <div style={{ height: 64, background: C.bg2, display: "flex", alignItems: "center", gap: 12, padding: "0 28px" }}>
            {[C.pink, C.amber, C.green].map((c) => (
              <div key={c} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />
            ))}
            <div style={{ marginLeft: 20, fontSize: 24, color: C.muted }}>e-raport / dashboard</div>
          </div>
          <div style={{ padding: 40 }}>
            <div style={{ display: "flex", gap: 24 }}>
              {stats.map((s, i) => {
                const n = Math.round(
                  interpolate(frame, [30 + i * 6, 80 + i * 6], [0, s.value], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) })
                );
                return (
                  <div key={s.label} style={{ flex: 1, background: C.bg2, borderRadius: 22, padding: 26, borderLeft: `6px solid ${s.color}` }}>
                    <div style={{ fontSize: 26, color: C.muted }}>{s.label}</div>
                    <div style={{ fontSize: 64, fontWeight: 800, color: C.text }}>{n}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 26, color: C.muted, margin: "34px 0 14px" }}>Rata-rata nilai per kelas</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 30, height: 300, borderBottom: `2px solid ${C.line}` }}>
              {bars.map((b, i) => {
                const h = interpolate(frame, [40 + i * 5, 80 + i * 5], [0, b], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) });
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                    <div style={{ fontSize: 24, color: C.text, fontWeight: 600, marginBottom: 8 }}>{Math.round(h)}</div>
                    <div
                      style={{
                        width: "100%",
                        height: `${h * 2.6}px`,
                        borderRadius: "12px 12px 0 0",
                        background: `linear-gradient(180deg, ${b > 85 ? C.green : C.indigo}, ${b > 85 ? C.green : C.indigo}55)`,
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 30, marginTop: 10 }}>
              {classes.map((c) => (
                <div key={c} style={{ flex: 1, textAlign: "center", fontSize: 24, color: C.muted }}>{c}</div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
