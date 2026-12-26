import React from "react";
import { Composition } from "remotion";
import { StoryComp } from "./StoryComp";
import timingsData from "./timings.json";
import type { TimingsData } from "../../../studio/src/types";

const t = timingsData as unknown as TimingsData;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LanternStory"
      component={StoryComp}
      durationInFrames={Math.max(1, t.total_frames || 30)}
      fps={t.fps || 30}
      width={1080}
      height={1920}
    />
  );
};
