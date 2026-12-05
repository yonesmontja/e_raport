import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Background, clampOpts } from "../components";
import { C, FONT } from "../theme";

export const LogoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const letters = "E-RAPORT".split("");
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
        {/* Rings */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 420,
              height: 420,
              borderRadius: "50%",
              border: `3px solid ${C.indigo}`,
              scale: interpolate(frame, [i * 8, i * 8 + 60], [0.3, 2.6], clampOpts),
              opacity: interpolate(frame, [i * 8, i * 8 + 60], [0.8, 0], clampOpts),
            }}
          />
        ))}
        <Interactive.Div
          name="Icon"
          style={{
            width: 190,
            height: 190,
            borderRadius: 48,
            background: `linear-gradient(135deg, ${C.indigo}, #8F5BFF)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 30px 80px ${C.indigo}88`,
            scale: interpolate(frame, [0, 26], [0, 1], {
              ...clampOpts,
              easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
            rotate: interpolate(frame, [0, 26], ["-90deg", "0deg"], {
              ...clampOpts,
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <svg width="110" height="110" viewBox="0 0 24 24" fill="none">
            <path d="M6 3h9l4 4v14H6z" fill="white" />
            <path d="M15 3v4h4" fill="#C9CEFF" />
            <path
              d="M9 14l2 2 4-4"
              stroke={C.green}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10"
              strokeDashoffset={interpolate(frame, [22, 40], [10, 0], clampOpts)}
            />
          </svg>
        </Interactive.Div>
        <div style={{ display: "flex", fontFamily: FONT, fontWeight: 800, fontSize: 150, letterSpacing: 6, color: C.text }}>
          {letters.map((l, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                color: l === "-" ? C.amber : undefined,
                opacity: interpolate(frame, [18 + i * 3, 30 + i * 3], [0, 1], clampOpts),
                translate: interpolate(frame, [18 + i * 3, 36 + i * 3], ["0px 60px", "0px 0px"], {
                  ...clampOpts,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
                filter: `blur(${interpolate(frame, [18 + i * 3, 32 + i * 3], [12, 0], clampOpts)}px)`,
              }}
            >
              {l}
            </span>
          ))}
        </div>
        <Interactive.Div
          name="Tagline"
          style={{
            fontFamily: FONT,
            fontSize: 48,
            fontWeight: 400,
            color: C.muted,
            opacity: interpolate(frame, [50, 70], [0, 1], clampOpts),
            translate: interpolate(frame, [50, 70], ["0px 20px", "0px 0px"], clampOpts),
          }}
        >
          Raport digital untuk Sekolah Dasar — <span style={{ color: C.text, fontWeight: 600 }}>fleksibel & lengkap</span>
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
