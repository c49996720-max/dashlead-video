import type React from "react";
import {
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WhatsAppIcon } from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { COLORS } from "../theme";

const PulsingCTAPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaEnter = spring({
    frame: frame - Math.round(0.85 * fps),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.75 },
  });

  // Smooth deterministic pulse once visible
  const pulsePhase = Math.max(0, frame - Math.round(1.3 * fps));
  const wave = (Math.sin(pulsePhase * 0.14) + 1) * 0.5; // 0..1
  const breatheScale = 1 + wave * 0.035;
  const ringScale = 1 + wave * 0.14;
  const ringOpacity = interpolate(wave, [0, 1], [0.55, 0.08]);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(ctaEnter, [0, 0.3, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(ctaEnter, [0, 1], [48, 0])}px`,
        scale: `${interpolate(ctaEnter, [0, 1], [0.85, 1]) * breatheScale}`,
      }}
    >
      {/* Pulsing outer ring */}
      <div
        style={{
          position: "absolute",
          inset: -10,
          borderRadius: 999,
          border: `3px solid ${COLORS.emeraldBright}`,
          opacity: ringOpacity,
          scale: `${ringScale}`,
        }}
      />

      {/* CTA Pill */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(135deg, #34D399 0%, #10B981 100%)",
          borderRadius: 999,
          padding: "30px 44px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          boxShadow:
            "0 24px 60px rgba(16, 185, 129, 0.42), inset 0 2px 0 rgba(255,255,255,0.4)",
        }}
      >
        <WhatsAppIcon size={36} color="#06130E" />
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#06130E",
            whiteSpace: "nowrap",
          }}
        >
          Message us on WhatsApp to test it
        </span>
      </div>
    </div>
  );
};

const Scene5OutroInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.75 },
  });

  const headlineSpring = spring({
    frame: frame - Math.round(0.35 * fps),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const urlSpring = spring({
    frame: frame - Math.round(1.25 * fps),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "140px 84px 140px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 64,
        textAlign: "center",
      }}
    >
      {/* DashLead Logo Lockup */}
      <Interactive.Div
        name="DashLead logo lockup"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(logoSpring, [0, 0.35, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(logoSpring, [0, 1], [0.8, 1])}`,
          translate: `0px ${interpolate(logoSpring, [0, 1], [40, 0])}px`,
        }}
      >
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: 28,
            overflow: "hidden",
            backgroundColor: COLORS.white,
            border: "2px solid rgba(255, 255, 255, 0.28)",
            boxShadow: "0 16px 42px rgba(16, 185, 129, 0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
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
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: COLORS.white,
          }}
        >
          DashLead
        </span>
      </Interactive.Div>

      {/* Bold Centered Headline */}
      <Interactive.Div
        name="Outro headline"
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 98,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: "-0.045em",
          color: COLORS.white,
          opacity: interpolate(headlineSpring, [0, 0.35, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(headlineSpring, [0, 1], [56, 0])}px`,
        }}
      >
        Stop losing jobs to{" "}
        <span style={{ color: COLORS.emeraldBright }}>voicemail.</span>
      </Interactive.Div>

      {/* Pulsing CTA Pill */}
      <PulsingCTAPill />

      {/* Domain Lockup */}
      <Interactive.Div
        name="Website URL"
        style={{
          backgroundColor: COLORS.surface,
          border: `1.5px solid ${COLORS.surfaceBorderStrong}`,
          borderRadius: 999,
          padding: "14px 32px",
          opacity: interpolate(urlSpring, [0, 1], [0, 1]),
          translate: `0px ${interpolate(urlSpring, [0, 1], [24, 0])}px`,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: COLORS.textSecondary,
          }}
        >
          getdashlead.com
        </span>
      </Interactive.Div>
    </div>
  );
};

export const Scene5Outro = Interactive.create({
  Component: Scene5OutroInner,
  layout: "absolute-fill",
});
