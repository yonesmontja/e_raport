import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, clampOpts } from "../components";
import { C, FONT } from "../theme";

export const VLogo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 50 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 460,
              height: 460,
              borderRadius: "50%",
              border: `3px solid ${C.indigo}`,
              scale: interpolate(frame, [i * 8, i * 8 + 60], [0.3, 2.8], clampOpts),
              opacity: interpolate(frame, [i * 8, i * 8 + 60], [0.8, 0], clampOpts),
            }}
          />
        ))}
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: 64,
            background: `linear-gradient(135deg, ${C.indigo}, #8F5BFF)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 30px 90px ${C.indigo}88`,
            scale: interpolate(frame, [0, 24], [0, 1], { ...clampOpts, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
            rotate: interpolate(frame, [0, 24], ["-90deg", "0deg"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <svg width="150" height="150" viewBox="0 0 24 24" fill="none">
            <path d="M6 3h9l4 4v14H6z" fill="white" />
            <path d="M15 3v4h4" fill="#C9CEFF" />
            <path d="M9 14l2 2 4-4" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10" strokeDashoffset={interpolate(frame, [20, 36], [10, 0], clampOpts)} />
          </svg>
        </div>
        <div style={{ display: "flex", fontFamily: FONT, fontWeight: 800, fontSize: 150, letterSpacing: 4, color: C.text }}>
          {"E-RAPORT".split("").map((l, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                color: l === "-" ? C.amber : undefined,
                opacity: interpolate(frame, [16 + i * 3, 28 + i * 3], [0, 1], clampOpts),
                translate: interpolate(frame, [16 + i * 3, 34 + i * 3], ["0px 60px", "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
                filter: `blur(${interpolate(frame, [16 + i * 3, 30 + i * 3], [12, 0], clampOpts)}px)`,
              }}
            >
              {l}
            </span>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 52,
            color: C.muted,
            textAlign: "center",
            lineHeight: 1.3,
            opacity: interpolate(frame, [44, 62], [0, 1], clampOpts),
            translate: interpolate(frame, [44, 62], ["0px 20px", "0px 0px"], clampOpts),
          }}
        >
          Siap untuk <span style={{ color: C.text, fontWeight: 800 }}>semua kurikulum</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
