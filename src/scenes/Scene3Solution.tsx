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
  CheckCircleIcon,
  PhoneMissedIcon,
  WhatsAppIcon,
} from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { COLORS } from "../theme";

const TypingDots: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const start = Math.round(1.75 * fps);
  const end = Math.round(2.38 * fps);

  const visible = frame >= start && frame < end;
  if (!visible) return null;

  const entry = spring({
    frame: frame - start,
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  return (
    <div
      style={{
        alignSelf: "flex-end",
        display: "flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: "rgba(16, 185, 129, 0.16)",
        border: "1.5px solid rgba(16, 185, 129, 0.4)",
        borderRadius: "24px 24px 6px 24px",
        padding: "18px 26px",
        opacity: interpolate(entry, [0, 1], [0, 1]),
        scale: `${interpolate(entry, [0, 1], [0.85, 1])}`,
      }}
    >
      {[0, 1, 2].map((i) => {
        const pulse = Math.sin((frame - start) * 0.28 - i * 0.9);
        const dotOpacity = interpolate(pulse, [-1, 1], [0.35, 1]);
        const dotY = interpolate(pulse, [-1, 1], [3, -4]);
        return (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: COLORS.emeraldBright,
              opacity: dotOpacity,
              translate: `0px ${dotY}px`,
            }}
          />
        );
      })}
    </div>
  );
};

const Scene3SolutionInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Phone frame slides in
  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.85 },
  });

  // Incoming missed call notification banner
  const notifSpring = spring({
    frame: frame - Math.round(0.75 * fps),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  // AI WhatsApp message bubble
  const aiMsgSpring = spring({
    frame: frame - Math.round(2.38 * fps),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  // Customer reply bubble
  const replySpring = spring({
    frame: frame - Math.round(3.45 * fps),
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.7 },
  });

  // AI quote confirmation bubble
  const aiQuoteSpring = spring({
    frame: frame - Math.round(4.15 * fps),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  // Auto-captured job card pops in
  const jobCardSpring = spring({
    frame: frame - Math.round(4.95 * fps),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.75 },
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const exitScale = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 1.04],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 1, 1),
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "110px 84px 100px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 34,
        opacity: exitOpacity,
        scale: `${exitScale}`,
      }}
    >
      {/* Top banner */}
      <Interactive.Div
        name="Solution header"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(16, 185, 129, 0.12)",
          border: "1.5px solid rgba(16, 185, 129, 0.4)",
          borderRadius: 999,
          padding: "12px 26px",
          opacity: interpolate(phoneSpring, [0, 0.5, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: COLORS.emerald,
            boxShadow: `0 0 16px ${COLORS.emerald}`,
          }}
        />
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: COLORS.emeraldBright,
          }}
        >
          24/7 AI Receptionist Answered
        </span>
      </Interactive.Div>

      {/* Sleek Mobile Dashboard Shell */}
      <Interactive.Div
        name="DashLead mobile dashboard"
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          backgroundColor: COLORS.surface,
          borderRadius: 56,
          border: "2.5px solid rgba(255, 255, 255, 0.14)",
          padding: "32px 34px 36px",
          display: "flex",
          flexDirection: "column",
          gap: 26,
          overflow: "hidden",
          boxShadow:
            "0 40px 100px rgba(0, 0, 0, 0.75), 0 0 80px rgba(16, 185, 129, 0.12)",
          translate: `0px ${interpolate(phoneSpring, [0, 1], [220, 0])}px`,
          opacity: interpolate(phoneSpring, [0, 0.3, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Dynamic island + Dashboard Top Bar */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: 190,
              height: 36,
              borderRadius: 999,
              backgroundColor: COLORS.bg,
              border: `1px solid ${COLORS.surfaceBorder}`,
            }}
          />
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 16,
              borderBottom: `1px solid ${COLORS.surfaceBorder}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  overflow: "hidden",
                  backgroundColor: COLORS.white,
                  border: "1.5px solid rgba(255, 255, 255, 0.25)",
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
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.white,
                    letterSpacing: "-0.02em",
                  }}
                >
                  DashLead
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    color: COLORS.emeraldBright,
                  }}
                >
                  AI AUTO-PILOT • ON
                </span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.14)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                borderRadius: 999,
                padding: "10px 20px",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.emeraldBright,
                }}
              >
                LIVE
              </span>
            </div>
          </div>
        </div>

        {/* 1. Incoming Missed-Call Notification Banner */}
        <div
          style={{
            backgroundColor: COLORS.bg,
            border: "1.5px solid rgba(239, 68, 68, 0.55)",
            borderRadius: 26,
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(notifSpring, [0, 0.3, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(notifSpring, [0, 1], [-48, 0])}px`,
            scale: `${interpolate(notifSpring, [0, 1], [0.92, 1])}`,
            boxShadow: "0 14px 36px rgba(239, 68, 68, 0.16)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: "rgba(239, 68, 68, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PhoneMissedIcon size={28} color={COLORS.red} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Incoming Call Missed
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 21,
                  color: COLORS.textSecondary,
                }}
              >
                +27 82 491 3302 • 14:22
              </span>
            </div>
          </div>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: COLORS.amberBright,
            }}
          >
            TRIGGERED
          </span>
        </div>

        {/* 2. WhatsApp Thread Panel */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.bg,
            border: `1px solid ${COLORS.surfaceBorder}`,
            borderRadius: 30,
            padding: "28px 26px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <WhatsAppIcon size={26} color={COLORS.emeraldBright} />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 21,
                    fontWeight: 700,
                    color: COLORS.emeraldBright,
                    letterSpacing: "0.05em",
                  }}
                >
                  WHATSAPP AI THREAD • 0.8s
                </span>
              </div>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  color: COLORS.textMuted,
                }}
              >
                AUTO-QUALIFYING
              </span>
            </div>

            <TypingDots />

            {/* Outgoing AI WhatsApp bubble */}
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "90%",
                backgroundColor: "#0F2E24",
                border: "1.5px solid rgba(16, 185, 129, 0.5)",
                borderRadius: "28px 28px 6px 28px",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: interpolate(aiMsgSpring, [0, 0.3, 1], [0, 1, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: `${interpolate(aiMsgSpring, [0, 1], [0.88, 1])}`,
                translate: `0px ${interpolate(aiMsgSpring, [0, 1], [28, 0])}px`,
                transformOrigin: "bottom right",
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 34,
                  fontWeight: 600,
                  lineHeight: 1.32,
                  color: COLORS.white,
                }}
              >
                Hi! Sorry we missed your call — how can we help?
              </span>
              <span
                style={{
                  alignSelf: "flex-end",
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  color: COLORS.emeraldBright,
                }}
              >
                DashLead AI • 14:22 ✓✓
              </span>
            </div>

            {/* Customer quick reply */}
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "86%",
                backgroundColor: COLORS.surfaceElevated,
                border: `1px solid ${COLORS.surfaceBorderStrong}`,
                borderRadius: "28px 28px 28px 6px",
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: interpolate(replySpring, [0, 0.3, 1], [0, 1, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: `${interpolate(replySpring, [0, 1], [0.88, 1])}`,
                translate: `0px ${interpolate(replySpring, [0, 1], [28, 0])}px`,
                transformOrigin: "bottom left",
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 31,
                  fontWeight: 500,
                  lineHeight: 1.32,
                  color: COLORS.white,
                }}
              >
                Need an urgent callout in Sea Point today — can you quote?
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  color: COLORS.textMuted,
                }}
              >
                Caller • 14:23
              </span>
            </div>

            {/* AI Instant Quote reply */}
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "88%",
                backgroundColor: "#0F2E24",
                border: "1.5px solid rgba(16, 185, 129, 0.5)",
                borderRadius: "28px 28px 6px 28px",
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: interpolate(aiQuoteSpring, [0, 0.3, 1], [0, 1, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: `${interpolate(aiQuoteSpring, [0, 1], [0.88, 1])}`,
                translate: `0px ${interpolate(aiQuoteSpring, [0, 1], [28, 0])}px`,
                transformOrigin: "bottom right",
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 31,
                  fontWeight: 600,
                  lineHeight: 1.32,
                  color: COLORS.white,
                }}
              >
                On it! Sent a R4,200 quote &amp; today&apos;s 14:00 slot.
              </span>
              <span
                style={{
                  alignSelf: "flex-end",
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  color: COLORS.emeraldBright,
                }}
              >
                DashLead AI • 14:23 ✓✓
              </span>
            </div>
          </div>

          {/* Extracted tags bar at bottom of thread */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              paddingTop: 14,
              borderTop: `1px solid ${COLORS.surfaceBorder}`,
              opacity: interpolate(jobCardSpring, [0, 0.4, 1], [0, 1, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {["Job: Urgent Callout", "Area: Cape Town", "Quote: R4,200"].map(
              (chip) => (
                <span
                  key={chip}
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 19,
                    fontWeight: 600,
                    color: COLORS.emeraldBright,
                    backgroundColor: "rgba(16, 185, 129, 0.1)",
                    border: "1px solid rgba(16, 185, 129, 0.3)",
                    borderRadius: 999,
                    padding: "8px 16px",
                  }}
                >
                  ✓ {chip}
                </span>
              )
            )}
          </div>
        </div>

        {/* 3. Auto-Captured Job Card */}
        <Interactive.Div
          name="Auto-captured job card"
          style={{
            backgroundColor: COLORS.surfaceElevated,
            border: "2px solid rgba(16, 185, 129, 0.65)",
            borderRadius: 30,
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            boxShadow: "0 20px 50px rgba(16, 185, 129, 0.2)",
            opacity: interpolate(jobCardSpring, [0, 0.25, 1], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: `${interpolate(jobCardSpring, [0, 1], [0.86, 1])}`,
            translate: `0px ${interpolate(jobCardSpring, [0, 1], [64, 0])}px`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <CheckCircleIcon size={28} color={COLORS.emerald} />
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 21,
                  fontWeight: 700,
                  color: COLORS.emeraldBright,
                  letterSpacing: "0.06em",
                }}
              >
                AUTO-CAPTURED JOB
              </span>
            </div>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.amberBright,
                backgroundColor: "rgba(245, 158, 11, 0.14)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                borderRadius: 999,
                padding: "6px 16px",
              }}
            >
              NEW LEAD
            </span>
          </div>

          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: COLORS.white,
            }}
          >
            Urgent Callout • Cape Town • Quote Sent
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 12,
              borderTop: `1px solid ${COLORS.surfaceBorder}`,
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.emeraldBright,
              }}
            >
              Est. Value: R4,200
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 22,
                color: COLORS.textSecondary,
              }}
            >
              Ready to book →
            </span>
          </div>
        </Interactive.Div>
      </Interactive.Div>
    </div>
  );
};

export const Scene3Solution = Interactive.create({
  Component: Scene3SolutionInner,
  layout: "absolute-fill",
});
