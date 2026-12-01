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
import {
  LadderIcon,
  ToolboxIcon,
  TruckIcon,
  VoicemailIcon,
} from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { COLORS } from "../theme";

type ExcuseCardProps = {
  readonly title: string;
  readonly tag: string;
  readonly icon: React.ReactNode;
  readonly delayFrames: number;
  readonly tiltDeg: number;
  readonly isCritical?: boolean;
};

const ExcuseCard: React.FC<ExcuseCardProps> = ({
  title,
  tag,
  icon,
  delayFrames,
  tiltDeg,
  isCritical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const snap = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.65 },
  });

  const translateY = interpolate(snap, [0, 1], [120, 0]);
  const scale = interpolate(snap, [0, 1], [0.84, 1]);
  const rotate = interpolate(snap, [0, 1], [tiltDeg * 2.5, tiltDeg]);
  const opacity = interpolate(snap, [0, 0.3, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accent = isCritical ? COLORS.red : COLORS.amber;
  const pillBg = isCritical
    ? "rgba(239, 68, 68, 0.16)"
    : "rgba(245, 158, 11, 0.14)";
  const borderCol = isCritical
    ? "rgba(239, 68, 68, 0.55)"
    : "rgba(255, 255, 255, 0.12)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.surface,
        border: `2px solid ${borderCol}`,
        borderRadius: 28,
        padding: "28px 32px",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
        boxShadow: isCritical
          ? "0 20px 50px rgba(239, 68, 68, 0.25)"
          : "0 18px 40px rgba(0, 0, 0, 0.45)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            width: 74,
            height: 74,
            borderRadius: 20,
            backgroundColor: pillBg,
            border: `1.5px solid ${accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: COLORS.white,
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          backgroundColor: pillBg,
          border: `1px solid ${accent}`,
          borderRadius: 999,
          padding: "10px 20px",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: accent,
          }}
        >
          {tag}
        </span>
      </div>
    </div>
  );
};

const Scene2ProblemInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // At 3.2s (frame 192), cards recede upward & dim so the closer lands hard
  const recedeStart = Math.round(3.15 * fps);
  const recedeEnd = Math.round(3.65 * fps);

  const stackOpacity = interpolate(frame, [recedeStart, recedeEnd], [1, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const stackScale = interpolate(frame, [recedeStart, recedeEnd], [1, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const stackY = interpolate(frame, [recedeStart, recedeEnd], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Closer slam at 3.35s
  const closerSpring = spring({
    frame: frame - Math.round(3.35 * fps),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
  });

  const highlightWidth = interpolate(
    frame,
    [Math.round(3.75 * fps), Math.round(4.3 * fps)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const bgScale = interpolate(frame, [0, durationInFrames], [1.08, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      {/* Full-bleed tradesman photo background + dark #0B0C0E gradient overlay */}
      <Img
        src={staticFile("IMG_1759.JPG")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          scale: `${bgScale}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 12, 14, 0.95) 0%, rgba(11, 12, 14, 0.88) 18%, rgba(11, 12, 14, 0.54) 48%, rgba(11, 12, 14, 0.76) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "130px 84px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
      {/* Top kicker */}
      <Interactive.Div
        name="Problem kicker"
        style={{
          position: "absolute",
          top: 130,
          left: 84,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(frame, [0, 18, recedeStart, recedeEnd], [0, 1, 1, 0.25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: COLORS.amber,
          }}
        >
          WHY CALLERS MOVE ON
        </span>
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 500,
            color: COLORS.textMuted,
          }}
        >
          REAL LIFE ON THE TOOLS
        </span>
      </Interactive.Div>

      {/* Stacked rapid-fire cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
          opacity: stackOpacity,
          scale: `${stackScale}`,
          translate: `0px ${stackY}px`,
        }}
      >
        <ExcuseCard
          title="Hands full on site"
          tag="MISSED"
          icon={<ToolboxIcon size={38} color={COLORS.amber} />}
          delayFrames={Math.round(0.15 * fps)}
          tiltDeg={-1.2}
        />
        <ExcuseCard
          title="Up on a ladder"
          tag="MISSED"
          icon={<LadderIcon size={38} color={COLORS.amber} />}
          delayFrames={Math.round(0.75 * fps)}
          tiltDeg={1.1}
        />
        <ExcuseCard
          title="Driving between jobs"
          tag="MISSED"
          icon={<TruckIcon size={38} color={COLORS.amber} />}
          delayFrames={Math.round(1.35 * fps)}
          tiltDeg={-0.9}
        />
        <ExcuseCard
          title="Voicemail full"
          tag="LOST LEAD"
          icon={<VoicemailIcon size={38} color={COLORS.red} />}
          delayFrames={Math.round(1.95 * fps)}
          tiltDeg={1.3}
          isCritical
        />
      </div>

      {/* Closer bold kinetic statement */}
      <Interactive.Div
        name="Problem closing headline"
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 220,
          backgroundColor: "rgba(11, 12, 14, 0.88)",
          border: `2px solid rgba(239, 68, 68, 0.45)`,
          borderRadius: 36,
          padding: "52px 48px",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.85)",
          opacity: interpolate(closerSpring, [0, 0.35, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(closerSpring, [0, 1], [0.86, 1])}`,
          translate: `0px ${interpolate(closerSpring, [0, 1], [80, 0])}px`,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
            color: COLORS.white,
          }}
        >
          By 8 PM,
          <br />
          they already{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                bottom: 4,
                height: 16,
                width: `${highlightWidth}%`,
                backgroundColor: "rgba(239, 68, 68, 0.55)",
                borderRadius: 6,
                zIndex: 0,
              }}
            />
            <span style={{ position: "relative", zIndex: 1, color: COLORS.coral }}>
              hired someone else.
            </span>
          </span>
        </div>
      </Interactive.Div>
      </div>
    </div>
  );
};

export const Scene2Problem = Interactive.create({
  Component: Scene2ProblemInner,
  layout: "absolute-fill",
});
