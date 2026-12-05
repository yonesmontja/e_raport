import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const subjects = ["Matematika", "B. Indonesia", "IPA", "Bahasa Daerah", "Seni Tari", "Baca Tulis Al-Qur'an", "Batik", "PJOK"];
const mulok = new Set(["Bahasa Daerah", "Seni Tari", "Baca Tulis Al-Qur'an", "Batik"]);

export const CurriculumScene: React.FC = () => {
  const frame = useCurrentFrame();
  // toggle slides from KTSP to K13 at frame 55
  const t = interpolate(frame, [55, 72], [0, 1], { ...clampOpts, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  return (
    <AbsoluteFill>
      <Background hue={C.amber} />
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 160px", gap: 100 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 36 }}>
          <Pill color={C.amber}>Kurikulum</Pill>
          <div style={{ textAlign: "left" }}>
            <RiseText text="KTSP 2006 & K13." delay={6} size={100} align="flex-start" />
          </div>
          <div style={{ fontFamily: FONT, fontSize: 44, color: C.muted, lineHeight: 1.35, opacity: interpolate(frame, [24, 40], [0, 1], clampOpts) }}>
            Plus mata pelajaran <span style={{ color: C.amber, fontWeight: 800 }}>muatan lokal</span> sebanyak yang sekolah butuhkan.
          </div>
          {/* Toggle */}
          <div
            style={{
              position: "relative",
              display: "flex",
              background: C.card,
              borderRadius: 999,
              padding: 8,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 36,
              opacity: interpolate(frame, [34, 48], [0, 1], clampOpts),
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                width: 240,
                height: 76,
                borderRadius: 999,
                background: C.amber,
                translate: `${t * 240}px 0px`,
              }}
            />
            {["KTSP", "K13"].map((k, i) => (
              <div
                key={k}
                style={{
                  position: "relative",
                  width: 240,
                  height: 76,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: (i === 0 ? 1 - t : t) > 0.5 ? C.bg : C.muted,
                }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            width: 680,
            borderRadius: 32,
            background: C.card,
            border: `2px solid ${C.line}`,
            padding: 40,
            fontFamily: FONT,
            boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
            opacity: interpolate(frame, [14, 30], [0, 1], clampOpts),
            translate: interpolate(frame, [14, 40], ["120px 0px", "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <div style={{ fontSize: 30, color: C.muted, marginBottom: 20, letterSpacing: 2 }}>MATA PELAJARAN</div>
          {subjects.map((s, i) => {
            const d = 30 + i * 6;
            const isMulok = mulok.has(s);
            return (
              <div
                key={s}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 0",
                  borderTop: i ? `1px solid ${C.line}` : undefined,
                  fontSize: 34,
                  color: C.text,
                  opacity: interpolate(frame, [d, d + 10], [0, 1], clampOpts),
                  translate: interpolate(frame, [d, d + 16], ["40px 0px", "0px 0px"], clampOpts),
                }}
              >
                <span>{s}</span>
                {isMulok && (
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: C.bg,
                      background: C.amber,
                      borderRadius: 999,
                      padding: "6px 16px",
                      scale: interpolate(frame, [d + 10, d + 20], [0, 1], { ...clampOpts, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
                    }}
                  >
                    MULOK
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
