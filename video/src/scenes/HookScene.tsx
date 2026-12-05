import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Background, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const papers = [
  { x: -760, y: -290, r: -18, label: "Nilai Mulok" },
  { x: 760, y: -270, r: 14, label: "Rekap UTS" },
  { x: -740, y: 300, r: 10, label: "Leger.xls" },
  { x: 770, y: 290, r: -12, label: "Raport PAS" },
  { x: -260, y: -410, r: 6, label: "Absensi" },
  { x: 280, y: 420, r: -8, label: "Ekskul" },
];

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.pink} />
      {papers.map((p, i) => {
        const d = i * 5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 230,
              height: 290,
              marginLeft: -115,
              marginTop: -145,
              borderRadius: 18,
              background: "#F4F1E8",
              boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
              padding: 26,
              fontFamily: FONT,
              translate: interpolate(frame, [d, d + 30], ["0px 0px", `${p.x}px ${p.y}px`], {
                ...clampOpts,
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
              rotate: `${interpolate(frame, [d, d + 30], [0, p.r], clampOpts) + Math.sin((frame + i * 20) / 18) * 3}deg`,
              opacity: interpolate(frame, [d, d + 8, 40, 60, 120, 145], [0, 1, 1, 0.45, 0.45, 0], clampOpts),
              filter: `blur(${interpolate(frame, [40, 60], [0, 3], clampOpts)}px)`,
            }}
          >
            <div style={{ fontSize: 26, fontWeight: 800, color: "#1B2442" }}>{p.label}</div>
            {[0, 1, 2, 3, 4, 5].map((l) => (
              <div
                key={l}
                style={{
                  height: 12,
                  marginTop: 18,
                  borderRadius: 6,
                  width: `${90 - ((l * 17 + i * 11) % 45)}%`,
                  background: l === 2 ? `${C.pink}AA` : "#C9C3B2",
                }}
              />
            ))}
          </div>
        );
      })}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 160 }}>
        <Interactive.Div
          name="Headline"
          style={{
            textAlign: "center",
            scale: interpolate(frame, [110, 145], [1, 0.92], clampOpts),
            opacity: interpolate(frame, [125, 145], [1, 0], clampOpts),
          }}
        >
          <RiseText text="Nilai berserakan." delay={18} size={120} />
          <div style={{ height: 20 }} />
          <RiseText
            text="Mulok tak tertampung di raport standar."
            delay={40}
            size={64}
            weight={600}
            color={C.muted}
            highlight={["Mulok"]}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
