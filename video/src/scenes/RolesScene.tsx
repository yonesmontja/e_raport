import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const roles = [
  { name: "Admin", desc: "Data master & user", color: C.indigo, icon: "⚙" },
  { name: "Guru", desc: "Input nilai & KD", color: C.green, icon: "✎" },
  { name: "Wali Kelas", desc: "Absensi & cetak raport", color: C.amber, icon: "★" },
  { name: "Siswa", desc: "Lihat nilai sendiri", color: C.pink, icon: "☺" },
];

export const RolesScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background hue={C.green} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 130, gap: 30 }}>
        <Pill color={C.green}>Multi User</Pill>
        <RiseText text="Satu aplikasi, empat peran." delay={6} size={96} highlight={["empat"]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 170 }}>
        <div style={{ display: "flex", gap: 40 }}>
          {roles.map((r, i) => {
            const d = 30 + i * 8;
            return (
              <div
                key={r.name}
                style={{
                  width: 360,
                  height: 400,
                  borderRadius: 32,
                  background: `linear-gradient(180deg, ${C.card}, ${C.bg2})`,
                  border: `2px solid ${r.color}55`,
                  padding: 40,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  fontFamily: FONT,
                  boxShadow: `0 30px 60px rgba(0,0,0,0.4)`,
                  opacity: interpolate(frame, [d, d + 12], [0, 1], clampOpts),
                  translate: interpolate(frame, [d, d + 26], ["0px 200px", `0px ${Math.sin((frame + i * 15) / 20) * 8}px`], {
                    ...clampOpts,
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  }),
                  rotate: interpolate(frame, [d, d + 26], [`${(i - 1.5) * 6}deg`, "0deg"], clampOpts),
                }}
              >
                <div
                  style={{
                    width: 110,
                    height: 110,
                    borderRadius: 28,
                    background: `${r.color}26`,
                    color: r.color,
                    fontSize: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {r.icon}
                </div>
                <div>
                  <div style={{ fontSize: 52, fontWeight: 800, color: C.text }}>{r.name}</div>
                  <div style={{ fontSize: 30, color: C.muted, marginTop: 10 }}>{r.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
