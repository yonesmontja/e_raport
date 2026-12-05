import React from "react";
import { Composition, Folder } from "remotion";
import { EraportPromo } from "./EraportPromo";
import { HookScene } from "./scenes/HookScene";
import { LogoScene } from "./scenes/LogoScene";
import { RolesScene } from "./scenes/RolesScene";
import { CurriculumScene } from "./scenes/CurriculumScene";
import { WorkflowScene } from "./scenes/WorkflowScene";
import { DashboardScene } from "./scenes/DashboardScene";
import { OutroScene } from "./scenes/OutroScene";
import { EraportVertical } from "./vertical/EraportVertical";
import { VHook } from "./vertical/VHook";
import { VLogo } from "./vertical/VLogo";
import { VSwitcher } from "./vertical/VSwitcher";
import { VPrinsip } from "./vertical/VPrinsip";
import { VDimensi } from "./vertical/VDimensi";
import { VDeskripsi } from "./vertical/VDeskripsi";
import { VOutro } from "./vertical/VOutro";

const base = { width: 1920, height: 1080, fps: 30 };
const vert = { width: 1080, height: 1920, fps: 30 };

// 150+120+150+150+180+150+150 = 1050, minus 6 transitions × 15 = 960 frames (32s)
export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="EraportPromo-Scenes">
      <Composition id="Hook" component={HookScene} {...base} durationInFrames={150} />
      <Composition id="Logo" component={LogoScene} {...base} durationInFrames={120} />
      <Composition id="Roles" component={RolesScene} {...base} durationInFrames={150} />
      <Composition id="Curriculum" component={CurriculumScene} {...base} durationInFrames={150} />
      <Composition id="Workflow" component={WorkflowScene} {...base} durationInFrames={180} />
      <Composition id="Dashboard" component={DashboardScene} {...base} durationInFrames={150} />
      <Composition id="Outro" component={OutroScene} {...base} durationInFrames={150} />
    </Folder>
    <Composition id="EraportPromo" component={EraportPromo} {...base} durationInFrames={960} />
    <Folder name="EraportVertical-Scenes">
      <Composition id="V-Hook" component={VHook} {...vert} durationInFrames={120} />
      <Composition id="V-Logo" component={VLogo} {...vert} durationInFrames={90} />
      <Composition id="V-Switcher" component={VSwitcher} {...vert} durationInFrames={180} />
      <Composition id="V-Prinsip" component={VPrinsip} {...vert} durationInFrames={150} />
      <Composition id="V-Dimensi" component={VDimensi} {...vert} durationInFrames={180} />
      <Composition id="V-Deskripsi" component={VDeskripsi} {...vert} durationInFrames={150} />
      <Composition id="V-Outro" component={VOutro} {...vert} durationInFrames={150} />
    </Folder>
    {/* 9:16 for Reels / TikTok / Shorts — 930 frames (31s) */}
    <Composition id="EraportVertical" component={EraportVertical} {...vert} durationInFrames={930} />
  </>
);
