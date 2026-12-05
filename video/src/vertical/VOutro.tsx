import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

export const VOutro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue="#8F5BFF" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 60, padding: "0 80px" }}>
        <div style={{ textAlign: "center" }}>
          <RiseText text="Kurikulum boleh berganti." delay={4} size={104} />
          <div style={{ height: 30 }} />
          <RiseText text="Raport tetap beres." delay={20} size={104} highlight={["beres."]} />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, width: 920 }}>
          {[
            ["KTSP", C.indigo],
            ["Kurikulum Merdeka", C.green],
            ["Pembelajaran Mendalam", C.amber],
          ].map(([t, c], i) => (
            <div
              key={t}
              style={{
                fontFamily: FONT,
                fontSize: 38,
                fontWeight: 600,
                color: C.text,
                padding: "16px 32px",
                borderRadius: 999,
                background: C.card,
                border: `2px solid ${c}88`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: interpolate(frame, [40 + i * 6, 52 + i * 6], [0, 1], clampOpts),
                translate: interpolate(frame, [40 + i * 6, 60 + i * 6], ["0px 30px", "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />
              {t}
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 50,
            fontWeight: 800,
            color: C.bg,
            background: C.amber,
            padding: "28px 60px",
            borderRadius: 28,
            textAlign: "center",
            whiteSpace: "nowrap",
            boxShadow: `0 20px 60px ${C.amber}66`,
            opacity: interpolate(frame, [66, 78], [0, 1], clampOpts),
            scale: interpolate(frame, [66, 86], [0.6, 1], { ...clampOpts, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
          }}
        >
          Coba E-Raport sekarang
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "black", opacity: interpolate(frame, [135, 150], [0, 1], clampOpts) }} />
    </AbsoluteFill>
  );
};
