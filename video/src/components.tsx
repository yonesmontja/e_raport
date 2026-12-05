import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, FONT } from "./theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Animated background: soft gradient blobs + drifting grid
export const Background: React.FC<{ hue?: string }> = ({ hue = C.indigo }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line}55 1px, transparent 1px), linear-gradient(90deg, ${C.line}55 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          backgroundPosition: `${frame * 0.6}px ${frame * 0.4}px`,
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: hue,
          filter: "blur(220px)",
          opacity: 0.35,
          left: -200 + Math.sin(frame / 40) * 80,
          top: -300 + Math.cos(frame / 50) * 60,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: C.amber,
          filter: "blur(220px)",
          opacity: 0.18,
          right: -150 + Math.cos(frame / 45) * 70,
          bottom: -250 + Math.sin(frame / 35) * 60,
        }}
      />
    </AbsoluteFill>
  );
};

// Word-by-word rising headline
export const RiseText: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  weight?: number;
  highlight?: string[];
  align?: "center" | "flex-start";
}> = ({ text, delay = 0, size = 96, color = C.text, weight = 800, highlight = [], align = "center" }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.1,
        letterSpacing: -2,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align,
        gap: `0 ${size * 0.28}px`,
      }}
    >
      {words.map((w, i) => {
        const start = delay + i * 4;
        return (
          <span key={i} style={{ overflow: "hidden", display: "inline-block", paddingBottom: size * 0.12 }}>
            <span
              style={{
                display: "inline-block",
                color: highlight.includes(w.replace(/[.,!]/g, "")) ? C.amber : undefined,
                translate: interpolate(frame, [start, start + 18], ["0px 110%", "0px 0%"], {
                  ...clamp,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
                opacity: interpolate(frame, [start, start + 10], [0, 1], clamp),
              }}
            >
              {w}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; color?: string; delay?: number }> = ({
  children,
  color = C.indigo,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 30,
        letterSpacing: 4,
        textTransform: "uppercase",
        color,
        padding: "12px 28px",
        borderRadius: 999,
        border: `2px solid ${color}66`,
        background: `${color}1A`,
        opacity: interpolate(frame, [delay, delay + 12], [0, 1], clamp),
        translate: interpolate(frame, [delay, delay + 18], ["0px -20px", "0px 0px"], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {children}
    </div>
  );
};

export const useEnter = (delay: number, dur = 20) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void fps;
  return interpolate(frame, [delay, delay + dur], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
};

export const clampOpts = clamp;
