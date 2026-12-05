import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Background, Pill, RiseText, clampOpts } from "../components";
import { C, FONT } from "../theme";

const TEXT =
  "Ananda Sinta menunjukkan penguasaan yang sangat baik dalam operasi pecahan dan mampu menjelaskan langkahnya kepada teman. Perlu bimbingan dalam pengukuran sudut.";

export const VDeskripsi: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = Math.floor(interpolate(frame, [50, 130], [0, TEXT.length], clampOpts));
  const cursorOn = Math.floor(frame / 8) % 2 === 0 || (chars > 0 && chars < TEXT.length);
  return (
    <AbsoluteFill>
      <Background hue={C.indigo} />
      <AbsoluteFill style={{ alignItems: "center", padding: "240px 80px 0", gap: 30 }}>
        <Pill>Capaian Kompetensi</Pill>
        <RiseText text="Deskripsi raport, tersusun otomatis." delay={4} size={92} highlight={["otomatis."]} />
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 760 }}>
        <div
          style={{
            width: 920,
            borderRadius: 36,
            background: C.card,
            border: `2px solid ${C.line}`,
            boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
            padding: 48,
            fontFamily: FONT,
            opacity: interpolate(frame, [14, 28], [0, 1], clampOpts),
            translate: interpolate(frame, [14, 38], ["0px 120px", "0px 0px"], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div style={{ width: 110, height: 110, borderRadius: "50%", background: `linear-gradient(135deg, ${C.pink}, ${C.amber})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, fontWeight: 800, color: C.bg }}>
              S
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 48, fontWeight: 800, color: C.text }}>Sinta Maharani</div>
              <div style={{ fontSize: 32, color: C.muted }}>Kelas 5A · Matematika</div>
            </div>
            <div style={{ fontSize: 88, fontWeight: 800, color: C.green }}>
              {Math.round(interpolate(frame, [26, 56], [0, 88], { ...clampOpts, easing: Easing.bezier(0.16, 1, 0.3, 1) }))}
            </div>
          </div>
          <div style={{ height: 2, background: C.line, margin: "36px 0" }} />
          <div style={{ fontSize: 28, color: C.muted, letterSpacing: 2, marginBottom: 16 }}>DESKRIPSI CAPAIAN</div>
          <div style={{ fontSize: 42, color: C.text, lineHeight: 1.45, minHeight: 370 }}>
            {TEXT.slice(0, chars)}
            <span style={{ display: "inline-block", width: 4, height: 48, marginLeft: 4, verticalAlign: "middle", background: C.amber, opacity: cursorOn ? 1 : 0 }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
