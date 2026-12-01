import type React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneMissedIcon } from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { COLORS } from "../theme";

const MissedCallRow: React.FC<{
  readonly time: string;
  readonly label: string;
  readonly value: string;
  readonly delayFrames: number;
}> = ({ time, label, value, delayFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });

  const translateY = interpolate(appear, [0, 1], [36, 0]);
  const opacity = interpolate(appear, [0, 0.4, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.surface,
        border: `1px solid ${COLORS.surfaceBorder}`,
        borderRadius: 20,
        padding: "20px 28px",
        opacity,
        translate: `0px ${translateY}px`,
        boxShadow: "0 14px 30px rgba(0, 0, 0, 0.35)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: COLORS.red,
            boxShadow: `0 0 14px ${COLORS.red}`,
          }}
        />
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.textMuted,
          }}
        >
          {time}
        </span>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.white,
          }}
        >
          {label}
        </span>
      </div>
      <span
        style={{
          fontFamily: MONO_FONT,
          fontSize: 26,
          fontWeight: 700,
          color: COLORS.coral,
        }}
      >
        {value}
      </span>
    </div>
  );
};

const LossCounterBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - Math.round(0.65 * fps),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });

  // Melt & count-up phase: 1.2s -> 3.1s (frames 72..186)
  const meltStart = Math.round(1.2 * fps);
  const meltEnd = Math.round(3.1 * fps);

  const countProgress = interpolate(frame, [meltStart, meltEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const meltProgress = interpolate(frame, [meltStart, meltEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  // Lock-in pop when hitting R10,500+
  const lockPop = spring({
    frame: frame - meltEnd,
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });

  const amount = Math.round(countProgress * 10500);
  const formattedAmount = amount.toLocaleString("en-US");
  const isDone = countProgress >= 0.999;

  const badgeText =
    countProgress <= 0.01
      ? "R0 lost"
      : isDone
        ? "R10,500+ gone."
        : `R${formattedAmount} lost`;

  const accentColor = interpolateColors(
    meltProgress,
    [0, 0.5, 1],
    [COLORS.amber, "#F97316", COLORS.red]
  );

  const glowColor = interpolateColors(
    meltProgress,
    [0, 0.5, 1],
    [
      "rgba(245, 158, 11, 0.25)",
      "rgba(249, 115, 22, 0.38)",
      "rgba(239, 68, 68, 0.45)",
    ]
  );

  // Subtle melting vertical stretch & liquid shimmer during transition
  const meltStretchY =
    1 + Math.sin(meltProgress * Math.PI) * 0.055;
  const meltSkewX = Math.sin(meltProgress * Math.PI * 3) * 1.4 * (1 - lockPop);
  const popScale =
    frame >= meltEnd
      ? interpolate(lockPop, [0, 0.5, 1], [1, 1.07, 1])
      : 1;
  const entryScale = interpolate(entrance, [0, 1], [0.8, 1]);
  const totalScale = entryScale * popScale;

  const shimmerX = interpolate(
    frame,
    [meltStart, meltEnd + 20],
    [-260, 960],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        opacity: interpolate(entrance, [0, 0.35, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `scale(${totalScale}, ${totalScale * meltStretchY}) skewX(${meltSkewX}deg)`,
        transformOrigin: "center top",
      }}
    >
      {/* Outer radial glow */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          borderRadius: 44,
          background: `radial-gradient(circle at 50% 50%, ${glowColor} 0%, transparent 72%)`,
          filter: "blur(24px)",
        }}
      />

      {/* Main badge card */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: COLORS.surface,
          border: `2.5px solid ${accentColor}`,
          borderRadius: 34,
          padding: "38px 44px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          boxShadow: `0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.12)`,
        }}
      >
        {/* Molten sweep highlight */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: 180,
            left: shimmerX,
            background:
              "linear-gradient(90deg, transparent, rgba(251, 146, 60, 0.22), transparent)",
            transform: "skewX(-18deg)",
          }}
        />

        {/* Top drip/melt bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "rgba(239, 68, 68, 0.14)",
            border: `1px solid ${accentColor}`,
            borderRadius: 999,
            padding: "8px 20px",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: accentColor,
            }}
          />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: accentColor,
              textTransform: "uppercase",
            }}
          >
            {isDone ? "ESTIMATED LOST REVENUE" : "UNANSWERED VALUE"}
          </span>
        </div>

        {/* Big ticking amount */}
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 94,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: COLORS.white,
            textAlign: "center",
            fontVariantNumeric: "tabular-nums",
            textShadow: `0 0 36px ${glowColor}`,
          }}
        >
          {badgeText}
        </div>
      </div>
    </div>
  );
};

const Scene1HookInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const exitY = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [0, -48],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 1, 1),
    }
  );

  const line1Spring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.7 },
  });
  const line2Spring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.7 },
  });

  const bgScale = interpolate(frame, [0, durationInFrames], [1.02, 1.08], {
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
            "linear-gradient(180deg, rgba(11, 12, 14, 0.95) 0%, rgba(11, 12, 14, 0.88) 18%, rgba(11, 12, 14, 0.54) 48%, rgba(11, 12, 14, 0.74) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "140px 84px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          translate: `0px ${exitY}px`,
        }}
      >
      {/* Top section: Status pill + kinetic headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <Interactive.Div
          name="Missed call status pill"
          style={{
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "1.5px solid rgba(239, 68, 68, 0.45)",
            borderRadius: 999,
            padding: "14px 26px",
            scale: interpolate(frame, [0, 0.35 * fps], [0.82, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14, stiffness: 220 }),
              output: "perceptual-scale",
            }),
            opacity: interpolate(frame, [0, 0.25 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <PhoneMissedIcon size={28} color={COLORS.red} />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: COLORS.coral,
            }}
          >
            MISSED CALL LOG • TODAY
          </span>
        </Interactive.Div>

        <Interactive.Div
          name="Hook headline"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 108,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: COLORS.white,
              opacity: interpolate(line1Spring, [0, 0.4, 1], [0, 1, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(line1Spring, [0, 1], [56, 0])}px`,
            }}
          >
            3 missed calls
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 108,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: COLORS.amberBright,
              opacity: interpolate(line2Spring, [0, 0.4, 1], [0, 1, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(line2Spring, [0, 1], [56, 0])}px`,
            }}
          >
            today.
          </div>
        </Interactive.Div>
      </div>

      {/* Middle Hero: Glowing melting badge */}
      <LossCounterBadge />

      {/* Bottom: 3 missed job breakdown rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <MissedCallRow
          time="09:14"
          label="Urgent Callout"
          value="~R3,500"
          delayFrames={Math.round(1.35 * fps)}
        />
        <MissedCallRow
          time="12:41"
          label="On-Site Quote"
          value="~R3,500"
          delayFrames={Math.round(1.65 * fps)}
        />
        <MissedCallRow
          time="15:08"
          label="After-Hours Job"
          value="~R3,500"
          delayFrames={Math.round(1.95 * fps)}
        />
      </div>
      </div>
    </div>
  );
};

export const Scene1Hook = Interactive.create({
  Component: Scene1HookInner,
  layout: "absolute-fill",
});
