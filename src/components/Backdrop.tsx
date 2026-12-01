import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();

  // Keep subtle dot texture in Scenes 1-4, fading cleanly to pure #0B0C0E for Scene 5 splash outro
  const textureOpacity = interpolate(frame, [1470, 1505], [0.38, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridShiftY = interpolate(frame, [0, 1800], [0, -100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Soft Electric Blue #1E6FFF at 12% opacity top-left */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 14% 16%, rgba(30, 111, 255, 0.12) 0%, rgba(30, 111, 255, 0) 56%)",
        }}
      />

      {/* Soft Emerald #10B981 at 8% opacity bottom-right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 86% 84%, rgba(16, 185, 129, 0.08) 0%, rgba(16, 185, 129, 0) 56%)",
        }}
      />

      {/* Subtle architectural dot texture (Scenes 1-4) */}
      <div
        style={{
          position: "absolute",
          inset: -160,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
          translate: `0px ${gridShiftY}px`,
          opacity: textureOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
