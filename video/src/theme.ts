import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "800"],
  subsets: ["latin"],
});

export const FONT = fontFamily;

export const C = {
  bg: "#0B1020",
  bg2: "#141B33",
  card: "#1B2442",
  line: "#2A3560",
  text: "#F4F6FF",
  muted: "#A3ACCF",
  indigo: "#6C7BFF",
  amber: "#FFB547",
  green: "#3DDC97",
  pink: "#FF6B8B",
};

export const ease = { out: [0.16, 1, 0.3, 1] as const };
