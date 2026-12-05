import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Background, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const stack = [
  { name: "Laravel 8", color: "#FF5A4E" },
  { name: "MySQL", color: "#4DA3FF" },
  { name: "AdminLTE", color: C.green },
];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue="#8F5BFF" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 50, padding: 160 }}>
        <div style={{ textAlign: "center" }}>
          <RiseText text="Raport beres." delay={4} size={130} />
          <RiseText text="Guru fokus mengajar." delay={16} size={130} highlight={["mengajar."]} />
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {stack.map((s, i) => (
            <div
              key={s.name}
              style={{
                fontFamily: FONT,
                fontSize: 36,
                fontWeight: 600,
                color: C.text,
                padding: "16px 34px",
                borderRadius: 999,
                background: C.card,
                border: `2px solid ${s.color}88`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: interpolate(frame, [40 + i * 6, 52 + i * 6], [0, 1], clampOpts),
                translate: interpolate(frame, [40 + i * 6, 60 + i * 6], ["0px 30px", "0px 0px"], {
                  ...clampOpts,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: s.color }} />
              {s.name}
            </div>
          ))}
        </div>
        <Interactive.Div
          name="CTA"
          style={{
            fontFamily: FONT,
            fontSize: 46,
            fontWeight: 800,
            color: C.bg,
            background: C.amber,
            padding: "24px 56px",
            borderRadius: 24,
            boxShadow: `0 20px 60px ${C.amber}66`,
            opacity: interpolate(frame, [64, 76], [0, 1], clampOpts),
            scale: interpolate(frame, [64, 84], [0.6, 1], { ...clampOpts, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
          }}
        >
          E-Raport · Siap dipakai sekolah Anda
        </Interactive.Div>
      </AbsoluteFill>
      {/* final fade to black */}
      <AbsoluteFill style={{ background: "black", opacity: interpolate(frame, [135, 150], [0, 1], clampOpts) }} />
    </AbsoluteFill>
  );
};
