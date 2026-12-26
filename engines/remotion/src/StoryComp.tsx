import React, { useLayoutEffect, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { StudioEngine } from "../../../studio/src/engine";
import type { TimingsData } from "../../../studio/src/types";
import timingsData from "./timings.json";

const timings = timingsData as unknown as TimingsData;

export const StoryComp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<StudioEngine | null>(null);
  const frame = useCurrentFrame();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handle = delayRender(`Render frame ${frame}`);
    try {
      if (!engineRef.current) {
        engineRef.current = new StudioEngine(canvas);
        engineRef.current.init(timings);
      }
      if (timings.id === "preview_showcase") {
        // One crisp shot per frame (0..15) matching Puppeteer's 16-shot 4-world proof
        const seg = timings.segments[Math.min(frame, timings.segments.length - 1)];
        engineRef.current.renderSegment(seg, 0.45, 3.2 + frame * 0.4, null, false);
      } else {
        engineRef.current.renderFrame(frame);
      }
    } finally {
      continueRender(handle);
    }
  }, [frame]);

  return (
    <canvas
      ref={canvasRef}
      width={1080}
      height={1920}
      style={{ width: 1080, height: 1920, display: "block", background: "#0d1016" }}
    />
  );
};
