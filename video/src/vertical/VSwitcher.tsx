import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const tabs = ["KTSP", "Merdeka", "Mendalam"];
const tabColors = [C.indigo, C.green, C.amber];
const captions = ["Nilai angka & predikat", "Nilai akhir + deskripsi capaian", "Kokurikuler & profil lulusan"];

const row: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "22px 0",
  borderTop: `1px solid ${C.line}`,
  fontSize: 40,
  color: C.text,
};

const Badge: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span style={{ fontSize: 30, fontWeight: 800, color: C.bg, background: color, borderRadius: 14, padding: "6px 18px" }}>{children}</span>
);

const KtspPanel = () => (
  <div>
    {[
      ["Matematika", "85", "B"],
      ["IPA", "90", "A"],
      ["B. Indonesia", "88", "A"],
      ["Bahasa Daerah", "82", "B"],
    ].map(([m, n, p]) => (
      <div key={m} style={row}>
        <span>{m}</span>
        <span style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <b>{n}</b>
          <Badge color={C.indigo}>{p}</Badge>
        </span>
      </div>
    ))}
  </div>
);

const MerdekaPanel = () => (
  <div>
    {[
      ["Matematika", "88", "Menguasai operasi pecahan; perlu bimbingan pada pengukuran sudut."],
      ["IPAS", "91", "Mampu menjelaskan siklus air dengan contoh di sekitarnya."],
    ].map(([m, n, d]) => (
      <div key={m} style={{ ...row, flexDirection: "column", alignItems: "stretch", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{m}</span>
          <Badge color={C.green}>{n}</Badge>
        </div>
        <div style={{ fontSize: 32, color: C.muted, lineHeight: 1.35 }}>{d}</div>
      </div>
    ))}
  </div>
);

const MendalamPanel = () => (
  <div>
    <div style={{ ...row }}>
      <span>Kokurikuler</span>
      <Badge color={C.amber}>Sekolah Hijau</Badge>
    </div>
    <div style={{ ...row, flexWrap: "wrap", justifyContent: "flex-start", gap: 14 }}>
      {["Penalaran Kritis", "Kolaborasi", "Kreativitas", "Kesehatan"].map((t) => (
        <span key={t} style={{ fontSize: 30, color: C.amber, border: `2px solid ${C.amber}88`, borderRadius: 999, padding: "8px 22px" }}>{t}</span>
      ))}
    </div>
    <div style={{ ...row, fontSize: 34, color: C.muted }}>Berkesadaran · Bermakna · Menggembirakan</div>
  </div>
);

export const VSwitcher: React.FC = () => {
  const frame = useCurrentFrame();
  const sw = { ...clampOpts, easing: Easing.bezier(0.65, 0, 0.35, 1) };
  const panels = [KtspPanel, MerdekaPanel, MendalamPanel];
  // panel visibility windows
  const vis = [
    interpolate(frame, [20, 34, 62, 72], [0, 1, 1, 0], clampOpts),
    interpolate(frame, [68, 80, 118, 128], [0, 1, 1, 0], clampOpts),
    interpolate(frame, [124, 136], [0, 1], clampOpts),
  ];
  const active = frame < 70 ? 0 : frame < 126 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Background hue={tabColors[active]} />
      <AbsoluteFill style={{ alignItems: "center", padding: "220px 80px 0", gap: 30 }}>
        <Pill color={tabColors[active]}>Multi Kurikulum</Pill>
        <RiseText text="Satu aplikasi, semua kurikulum." delay={4} size={96} highlight={["semua"]} />
        {/* Tabs */}
        <div
          style={{
            position: "relative",
            display: "flex",
            background: C.card,
            borderRadius: 999,
            padding: 10,
            marginTop: 30,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 40,
            opacity: interpolate(frame, [14, 26], [0, 1], clampOpts),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 290,
              height: 96,
              borderRadius: 999,
              background: tabColors[active],
              translate: `${interpolate(frame, [62, 74, 118, 130], [0, 290, 290, 580], sw)}px 0px`,
            }}
          />
          {tabs.map((t, i) => (
            <div key={t} style={{ position: "relative", width: 290, height: 96, display: "flex", alignItems: "center", justifyContent: "center", color: active === i ? C.bg : C.muted }}>
              {t}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: FONT, fontSize: 46, color: C.text, fontWeight: 600, height: 60 }}>{captions[active]}</div>
      </AbsoluteFill>
      {/* Raport card */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 900 }}>
        <div
          style={{
            position: "relative",
            width: 920,
            height: 620,
            borderRadius: 36,
            background: C.card,
            border: `2px solid ${C.line}`,
            boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
            padding: "36px 48px",
            fontFamily: FONT,
            opacity: interpolate(frame, [16, 30], [0, 1], clampOpts),
            translate: interpolate(frame, [16, 40], ["0px 120px", "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: C.muted, letterSpacing: 2, marginBottom: 10 }}>
            <span>RAPORT · KELAS 5A</span>
            <span style={{ color: tabColors[active] }}>{tabs[active].toUpperCase()}</span>
          </div>
          {panels.map((P, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 48,
                right: 48,
                top: 90,
                opacity: vis[i],
                translate: `0px ${(1 - vis[i]) * 30}px`,
              }}
            >
              <P />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
