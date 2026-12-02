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
import { CARD_SHADOW, COLORS } from "../theme";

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
        boxShadow: CARD_SHADOW,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: COLORS.orange,
            boxShadow: `0 0 14px ${COLORS.orange}`,
          }}
        />
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.textSecondary,
          }}
        >
          {time}
        </span>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 30,
            fontWeight: 700,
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
          color: COLORS.amber,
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
    frame: frame - Math.round(1.45 * fps),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });

  // Synced to voiceover: "That's over ten thousand five hundred rand... gone." (2.45s -> 5.67s)
  const meltStart = Math.round(2.45 * fps);
  const meltEnd = Math.round(5.65 * fps);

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
    [COLORS.amber, COLORS.orange, COLORS.red]
  );

  const glowColor = interpolateColors(
    meltProgress,
    [0, 0.5, 1],
    [
      "rgba(245, 158, 11, 0.28)",
      "rgba(255, 122, 0, 0.40)",
      "rgba(239, 68, 68, 0.48)",
    ]
  );

  const meltStretchY = 1 + Math.sin(meltProgress * Math.PI) * 0.055;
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
      <div
        style={{
          position: "absolute",
          inset: -24,
          borderRadius: 44,
          background: `radial-gradient(circle at 50% 50%, ${glowColor} 0%, transparent 72%)`,
          filter: "blur(24px)",
        }}
      />

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: COLORS.surface,
          border: `1.5px solid ${accentColor}`,
          borderRadius: 34,
          padding: "38px 44px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          boxShadow: `0 24px 60px rgba(0,0,0,0.65), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: 180,
            left: shimmerX,
            background:
              "linear-gradient(90deg, transparent, rgba(255, 122, 0, 0.24), transparent)",
            transform: "skewX(-18deg)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "rgba(255, 122, 0, 0.14)",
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

  // Continuous Ken Burns scale + pan across 0:00 -> 6.60s (seamless into Scene 2)
  const bgScale = interpolate(frame, [0, durationInFrames], [1.19, 1.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgTranslateX = interpolate(frame, [0, durationInFrames], [-14, -4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgTranslateY = interpolate(frame, [0, durationInFrames], [0, -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed tradesman photo background + rich dark vignette */}
      <Img
        src={staticFile("IMG_1759.JPG")}
        style={{
          position: "absolute",
          top: "-1%",
          left: 0,
          width: "100%",
          height: "104%",
          objectFit: "cover",
          objectPosition: "center bottom",
          scale: `${bgScale}`,
          translate: `${bgTranslateX}px ${bgTranslateY}px`,
          transformOrigin: "center bottom",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 12, 14, 0.45) 0%, rgba(11, 12, 14, 0.88) 100%)",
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
          opacity: exitOpacity,
          translate: `0px ${exitY}px`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <Interactive.Div
            name="Missed call status pill"
            style={{
              alignSelf: "flex-start",
              display: "flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "rgba(17, 19, 24, 0.88)",
              border: "1px solid rgba(255, 122, 0, 0.55)",
              borderRadius: 999,
              padding: "14px 26px",
              boxShadow: CARD_SHADOW,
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
            <PhoneMissedIcon size={28} color={COLORS.orange} />
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: COLORS.amber,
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
                textShadow: "0 8px 32px rgba(0, 0, 0, 0.7)",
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
                color: COLORS.amber,
                textShadow: "0 8px 32px rgba(0, 0, 0, 0.7)",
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

        <LossCounterBadge />

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <MissedCallRow
            time="09:14"
            label="Urgent Callout"
            value="~R3,500"
            delayFrames={Math.round(2.45 * fps)}
          />
          <MissedCallRow
            time="12:41"
            label="On-Site Quote"
            value="~R3,500"
            delayFrames={Math.round(3.15 * fps)}
          />
          <MissedCallRow
            time="15:08"
            label="After-Hours Job"
            value="~R3,500"
            delayFrames={Math.round(3.85 * fps)}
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
