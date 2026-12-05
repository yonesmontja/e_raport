import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { VHook } from "./VHook";
import { VLogo } from "./VLogo";
import { VSwitcher } from "./VSwitcher";
import { VPrinsip } from "./VPrinsip";
import { VDimensi } from "./VDimensi";
import { VDeskripsi } from "./VDeskripsi";
import { VOutro } from "./VOutro";

const T = 15;

// 120+90+180+150+180+150+150 = 1020, minus 6 × 15 = 930 frames (31s)
export const EraportVertical: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={120}>
      <VHook />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Logo" durationInFrames={90}>
      <VLogo />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Switcher" durationInFrames={180}>
      <VSwitcher />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Prinsip" durationInFrames={150}>
      <VPrinsip />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Dimensi" durationInFrames={180}>
      <VDimensi />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Deskripsi" durationInFrames={150}>
      <VDeskripsi />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Outro" durationInFrames={150}>
      <VOutro />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
