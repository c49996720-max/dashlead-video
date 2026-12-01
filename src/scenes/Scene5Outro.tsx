import type React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DISPLAY_FONT } from "../fonts";
import { COLORS } from "../theme";

const Scene5OutroInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame: frame - Math.round(0.2 * fps),
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.8 },
  });

  const wordmarkSpring = spring({
    frame: frame - Math.round(0.35 * fps),
    fps,
    config: { damping: 16, stiffness: 195, mass: 0.8 },
  });

  // Synced to "Focus on the tools." (35.31s -> local 1.61s) & "We'll handle the rest." (36.77s -> local 3.07s)
  const taglineSpring = spring({
    frame: frame - Math.round(1.5 * fps),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.8 },
  });

  const restHighlightOpacity = interpolate(
    frame,
    [Math.round(2.9 * fps), Math.round(3.3 * fps)],
    [0.35, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const glowOpacity = interpolate(frame, [0, Math.round(0.8 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 84px",
        gap: 38,
        overflow: "hidden",
      }}
    >
      {/* Subtle blue / green / orange ambient glow behind the centered lockup */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: glowOpacity,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 36% 48%, rgba(37, 99, 235, 0.18) 0%, transparent 38%), radial-gradient(circle at 52% 50%, rgba(16, 185, 129, 0.13) 0%, transparent 40%), radial-gradient(circle at 66% 48%, rgba(255, 122, 0, 0.13) 0%, transparent 38%)",
        }}
      />

      {/* Clean centered horizontal brand lockup */}
      <Interactive.Div
        name="DashLead brand splash lockup"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 32,
            overflow: "hidden",
            backgroundColor: COLORS.white,
            border: "1px solid rgba(255, 255, 255, 0.22)",
            boxShadow:
              "0 24px 64px rgba(0, 0, 0, 0.65), 0 0 48px rgba(0, 180, 255, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            opacity: interpolate(logoSpring, [0, 0.35, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: `${interpolate(logoSpring, [0, 1], [0.76, 1])}`,
          }}
        >
          <Img
            src={staticFile("7F50F46D-A907-4201-BF53-F18B2A7057D5 (1).png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              scale: "0.96",
            }}
          />
        </div>

        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 98,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            color: COLORS.white,
            opacity: interpolate(wordmarkSpring, [0, 0.35, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `${interpolate(wordmarkSpring, [0, 1], [28, 0])}px 0px`,
          }}
        >
          DashLead
        </span>
      </Interactive.Div>

      {/* Supporting closing line */}
      <Interactive.Div
        name="Outro closing line"
        style={{
          position: "relative",
          fontFamily: DISPLAY_FONT,
          fontSize: 38,
          fontWeight: 600,
          lineHeight: 1.35,
          letterSpacing: "-0.02em",
          textAlign: "center",
          color: COLORS.textSecondary,
          opacity: interpolate(taglineSpring, [0, 0.35, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(taglineSpring, [0, 1], [24, 0])}px`,
        }}
      >
        Focus on the tools.{" "}
        <span
          style={{
            color: COLORS.white,
            fontWeight: 700,
            opacity: restHighlightOpacity,
          }}
        >
          We&rsquo;ll handle the rest.
        </span>
      </Interactive.Div>
    </div>
  );
};

export const Scene5Outro = Interactive.create({
  Component: Scene5OutroInner,
  layout: "absolute-fill",
});
