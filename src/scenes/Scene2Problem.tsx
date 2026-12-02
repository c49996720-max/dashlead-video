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
import { CARD_SHADOW, COLORS } from "../theme";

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

  const accent = isCritical ? COLORS.orange : COLORS.amber;
  const pillBg = isCritical
    ? "rgba(255, 122, 0, 0.16)"
    : "rgba(245, 158, 11, 0.14)";
  const borderCol = isCritical
    ? "rgba(255, 122, 0, 0.55)"
    : COLORS.surfaceBorder;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.surface,
        border: `1px solid ${borderCol}`,
        borderRadius: 28,
        padding: "28px 32px",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
        boxShadow: isCritical
          ? `0 20px 50px rgba(255, 122, 0, 0.25), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`
          : CARD_SHADOW,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            width: 74,
            height: 74,
            borderRadius: 20,
            backgroundColor: pillBg,
            border: `1px solid ${accent}`,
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

  // Fully fade out the 4 stacked pain-point pills to 0% opacity before the closer card animates in (~0:13.6s -> local 7.0s)
  const recedeStart = Math.round(6.45 * fps);
  const recedeEnd = Math.round(7.0 * fps);

  const stackOpacity = interpolate(frame, [recedeStart, recedeEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const stackScale = interpolate(frame, [recedeStart, recedeEnd], [1, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const stackY = interpolate(frame, [recedeStart, recedeEnd], [0, -64], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const closerSpring = spring({
    frame: frame - Math.round(7.1 * fps),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
  });

  const highlightWidth = interpolate(
    frame,
    [Math.round(9.2 * fps), Math.round(9.9 * fps)],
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

  // Continuous Ken Burns scale + pan continuing seamlessly from Scene 1 (6.60s -> 17.65s)
  const bgScale = interpolate(frame, [0, durationInFrames], [1.22, 1.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgTranslateX = interpolate(frame, [0, durationInFrames], [-4, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgTranslateY = interpolate(frame, [0, durationInFrames], [-8, -22], {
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
          padding: "130px 84px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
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
            opacity: interpolate(
              frame,
              [0, 18, recedeStart, recedeEnd],
              [0, 1, 1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            ),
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
              fontWeight: 600,
              color: COLORS.textSecondary,
            }}
          >
            REAL LIFE ON THE TOOLS
          </span>
        </Interactive.Div>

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
            delayFrames={Math.round(0.5 * fps)}
            tiltDeg={-1.2}
          />
          <ExcuseCard
            title="Up on a ladder"
            tag="MISSED"
            icon={<LadderIcon size={38} color={COLORS.amber} />}
            delayFrames={Math.round(2.0 * fps)}
            tiltDeg={1.1}
          />
          <ExcuseCard
            title="Driving between jobs"
            tag="MISSED"
            icon={<TruckIcon size={38} color={COLORS.amber} />}
            delayFrames={Math.round(3.1 * fps)}
            tiltDeg={-0.9}
          />
          <ExcuseCard
            title="Voicemail full"
            tag="LOST LEAD"
            icon={<VoicemailIcon size={38} color={COLORS.orange} />}
            delayFrames={Math.round(4.95 * fps)}
            tiltDeg={1.3}
            isCritical
          />
        </div>

        <Interactive.Div
          name="Problem closing headline"
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            bottom: 220,
            backgroundColor: "rgba(17, 19, 24, 0.94)",
            border: "1px solid rgba(255, 122, 0, 0.55)",
            borderRadius: 36,
            padding: "52px 48px",
            boxShadow: `0 30px 90px rgba(0, 0, 0, 0.85), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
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
                  backgroundColor: "rgba(255, 122, 0, 0.5)",
                  borderRadius: 6,
                  zIndex: 0,
                }}
              />
              <span
                style={{
                  position: "relative",
                  zIndex: 1,
                  color: COLORS.orange,
                }}
              >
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
