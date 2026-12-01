import type React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CalendarCheckIcon,
  CheckCircleIcon,
  CursorPointerIcon,
} from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { CARD_SHADOW, COLORS } from "../theme";

const Scene4PayoffInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const cursorGlideStart = Math.round(0.65 * fps);
  const tapFrame = Math.round(1.5 * fps); // lands right on "approve" at 27.6s

  const cursorX = interpolate(frame, [cursorGlideStart, tapFrame], [280, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorY = interpolate(frame, [cursorGlideStart, tapFrame], [240, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorOpacity = interpolate(
    frame,
    [cursorGlideStart - 10, cursorGlideStart + 8, tapFrame + 28, tapFrame + 42],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const pressScale = interpolate(
    frame,
    [tapFrame - 2, tapFrame + 5, tapFrame + 16],
    [1, 0.93, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const cursorScale = interpolate(
    frame,
    [tapFrame - 2, tapFrame + 5, tapFrame + 14],
    [1, 0.82, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const rippleProgress = interpolate(
    frame,
    [tapFrame, tapFrame + 28],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  // Morphs right as "Calendar slot locked" begins at 28.36s (local 2.26s)
  const morphStart = tapFrame + Math.round(0.3 * fps);
  const morphEnd = tapFrame + Math.round(0.95 * fps);
  const morph = interpolate(frame, [morphStart, morphEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Pops in right as "and a 4,200 rand invoice" begins at 29.97s (local 3.87s)
  const invoiceSpring = spring({
    frame: frame - Math.round(3.85 * fps),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });

  // Extra PAID badge pop right when narrator says "paid." at 32.87s (local 6.77s)
  const paidPopSpring = spring({
    frame: frame - Math.round(6.7 * fps),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });

  const kickerColor = interpolateColors(
    morph,
    [0, 1],
    [COLORS.blueBright, COLORS.emerald]
  );

  const cardBorderColor = interpolateColors(
    morph,
    [0, 1],
    ["rgba(0, 180, 255, 0.5)", "rgba(16, 185, 129, 0.7)"]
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
  const exitY = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [0, -40],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "130px 84px 130px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 44,
        opacity: exitOpacity,
        translate: `0px ${exitY}px`,
      }}
    >
      {/* Top kicker */}
      <Interactive.Div
        name="Payoff kicker"
        style={{
          alignSelf: "center",
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor:
            morph < 0.5
              ? "rgba(37, 99, 235, 0.16)"
              : "rgba(16, 185, 129, 0.14)",
          border: `1px solid ${kickerColor}`,
          borderRadius: 999,
          padding: "12px 28px",
          boxShadow: CARD_SHADOW,
          opacity: interpolate(cardEnter, [0, 0.5, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: kickerColor,
          }}
        >
          {morph < 0.5 ? "ONE TAP TO APPROVE" : "BOOKED & PAID"}
        </span>
      </Interactive.Div>

      {/* Main Hero DashLead Card */}
      <Interactive.Div
        name="DashLead booking card"
        style={{
          position: "relative",
          backgroundColor: COLORS.surface,
          border: `1px solid ${cardBorderColor}`,
          borderRadius: 40,
          padding: "46px 44px",
          display: "flex",
          flexDirection: "column",
          gap: 32,
          boxShadow: `0 36px 90px rgba(0, 0, 0, 0.72), 0 0 80px rgba(16, 185, 129, 0.16), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
          scale: `${interpolate(cardEnter, [0, 1], [0.88, 1])}`,
          translate: `0px ${interpolate(cardEnter, [0, 1], [80, 0])}px`,
          opacity: interpolate(cardEnter, [0, 0.3, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Top Row: Status Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                border: `1px solid ${COLORS.emerald}`,
                borderRadius: 999,
                padding: "10px 22px",
              }}
            >
              <div
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  backgroundColor: COLORS.emerald,
                }}
              />
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.emerald,
                }}
              >
                {morph < 0.5 ? "QUOTE SENT" : "CONFIRMED SLOT"}
              </span>
            </div>

            {morph < 0.5 && (
              <div
                style={{
                  backgroundColor: "rgba(255, 122, 0, 0.14)",
                  border: `1px solid ${COLORS.orange}`,
                  borderRadius: 999,
                  padding: "10px 18px",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLORS.amber,
                  }}
                >
                  URGENT
                </span>
              </div>
            )}
          </div>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 22,
              color: COLORS.textSecondary,
            }}
          >
            #DL-4092
          </span>
        </div>

        {/* Job Title & Location */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.14,
              letterSpacing: "-0.03em",
              color: COLORS.white,
            }}
          >
            {morph < 0.5
              ? "Urgent Callout • Sea Point"
              : "Urgent Callout • Sea Point • R4,200 Booked"}
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 32,
              fontWeight: 500,
              color: COLORS.textSecondary,
            }}
          >
            {morph < 0.5
              ? "Cape Town • R4,200 Quote Sent"
              : "Cape Town • Priority Site Dispatch"}
          </div>
        </div>

        {/* Morphing Action Area: Button -> Confirmed Calendar Slot */}
        <div style={{ position: "relative", minHeight: 122 }}>
          {/* Pre-tap Approve & Book button */}
          <div
            style={{
              position: "relative",
              background: "linear-gradient(135deg, #2563EB 0%, #10B981 100%)",
              borderRadius: 24,
              padding: "30px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: interpolate(morph, [0, 0.45], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: `${pressScale * interpolate(morph, [0, 0.5], [1, 0.94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}`,
              boxShadow: `0 18px 44px rgba(16, 185, 129, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.28)`,
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: COLORS.white,
              }}
            >
              Approve &amp; Book
            </span>

            {frame >= tapFrame && frame <= tapFrame + 28 && (
              <div
                style={{
                  position: "absolute",
                  right: 120,
                  bottom: 6,
                  width: 84,
                  height: 84,
                  borderRadius: "50%",
                  border: "4px solid #FFFFFF",
                  scale: `${interpolate(rippleProgress, [0, 1], [0.35, 2.5])}`,
                  opacity: interpolate(rippleProgress, [0, 1], [0.9, 0]),
                }}
              />
            )}

            <div
              style={{
                position: "absolute",
                right: 110,
                bottom: -18,
                opacity: cursorOpacity,
                translate: `${cursorX}px ${cursorY}px`,
                scale: `${cursorScale}`,
                filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.65))",
              }}
            >
              <CursorPointerIcon size={72} />
            </div>
          </div>

          {/* Post-morph Confirmed Calendar Slot */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: COLORS.bg,
              border: "1px solid rgba(16, 185, 129, 0.6)",
              borderRadius: 24,
              padding: "22px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: `inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
              opacity: interpolate(morph, [0.35, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: `${interpolate(morph, [0.35, 1], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  backgroundColor: "rgba(16, 185, 129, 0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CalendarCheckIcon size={36} color={COLORS.emerald} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.white,
                  }}
                >
                  Thu • 14:00 – 15:30
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 21,
                    fontWeight: 600,
                    color: COLORS.emerald,
                  }}
                >
                  CALENDAR SLOT LOCKED
                </span>
              </div>
            </div>
          </div>
        </div>
      </Interactive.Div>

      {/* Paid R4,200 Invoice Badge */}
      <Interactive.Div
        name="Paid invoice badge"
        style={{
          alignSelf: "center",
          width: "100%",
          backgroundColor: COLORS.surface,
          border: "1px solid rgba(16, 185, 129, 0.7)",
          borderRadius: 32,
          padding: "32px 38px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `0 24px 64px rgba(16, 185, 129, 0.22), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
          opacity: interpolate(invoiceSpring, [0, 0.3, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(invoiceSpring, [0, 1], [0.8, 1])}`,
          translate: `0px ${interpolate(invoiceSpring, [0, 1], [54, 0])}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <CheckCircleIcon size={54} color={COLORS.emerald} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: COLORS.white,
              }}
            >
              R4,200 Invoice
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.emerald,
              }}
            >
              WHATSAPP DEPOSIT RECEIVED
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: COLORS.emerald,
            borderRadius: 999,
            padding: "12px 26px",
            scale: `${
              frame >= Math.round(6.7 * fps)
                ? interpolate(paidPopSpring, [0, 0.5, 1], [1, 1.15, 1])
                : 1
            }`,
            boxShadow:
              frame >= Math.round(6.7 * fps)
                ? "0 0 28px rgba(16, 185, 129, 0.55)"
                : "none",
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 26,
              fontWeight: 800,
              color: "#06130E",
            }}
          >
            PAID
          </span>
        </div>
      </Interactive.Div>
    </div>
  );
};

export const Scene4Payoff = Interactive.create({
  Component: Scene4PayoffInner,
  layout: "absolute-fill",
});
