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
import {
  ArrowLeftIcon,
  CallOutlineIcon,
  CameraIcon,
  DoubleTickIcon,
  EmojiIcon,
  MicIcon,
  MoreVerticalIcon,
  PaperclipIcon,
  PhoneIcon,
  VideoCallIcon,
} from "../components/Icons";
import { DISPLAY_FONT, MONO_FONT } from "../fonts";
import { CARD_SHADOW, COLORS } from "../theme";

// Subtle WhatsApp dark wallpaper SVG doodle pattern at ~3% white opacity
const WHATSAPP_DOODLE_SVG = `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1.5'%3E%3Ccircle cx='24' cy='24' r='9'/%3E%3Cpath d='M78 18l10 10-10 10-10-10z'/%3E%3Cpath d='M20 82c6-8 16-8 22 0'/%3E%3Crect x='76' y='74' width='18' height='14' rx='4'/%3E%3Cpath d='M52 50l6 10h-12z'/%3E%3C/g%3E%3C/svg%3E")`;

const LunaVoiceWaveform: React.FC<{ readonly active: boolean }> = ({
  active,
}) => {
  const frame = useCurrentFrame();

  const barCount = 18;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 92,
      }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const distFromCenter = Math.abs(i - (barCount - 1) / 2) / (barCount / 2);
        const envelope = 1 - distFromCenter * 0.55;
        const wave = active
          ? (Math.sin(frame * 0.25 + i * 0.75) +
              Math.cos(frame * 0.16 - i * 0.45) +
              2) *
            0.25
          : 0.08;
        const height = Math.round(14 + wave * 74 * envelope);
        return (
          <div
            key={i}
            style={{
              width: 9,
              height,
              borderRadius: 999,
              background:
                "linear-gradient(180deg, #00B4FF 0%, #2563EB 45%, #10B981 100%)",
              boxShadow: active ? "0 0 14px rgba(0, 180, 255, 0.35)" : "none",
            }}
          />
        );
      })}
    </div>
  );
};

const OutgoingBubble: React.FC<{
  readonly text: string;
  readonly time: string;
  readonly startFrame: number;
}> = ({ text, time, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "relative",
        alignSelf: "flex-end",
        maxWidth: "84%",
        marginRight: 10,
        backgroundColor: "#005C4B",
        borderRadius: "18px 0px 18px 18px",
        padding: "16px 20px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
        opacity: interpolate(appear, [0, 0.35, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: `${interpolate(appear, [0, 1], [0.88, 1])}`,
        translate: `0px ${interpolate(appear, [0, 1], [24, 0])}px`,
        transformOrigin: "top right",
      }}
    >
      {/* Top-right WhatsApp tail */}
      <svg
        width="14"
        height="16"
        viewBox="0 0 14 16"
        style={{ position: "absolute", top: 0, right: -12 }}
      >
        <path d="M0 0 H14 L0 14 Z" fill="#005C4B" />
      </svg>

      <span
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 28,
          fontWeight: 500,
          lineHeight: 1.32,
          color: "#E9EDEF",
        }}
      >
        {text}
      </span>
      <div
        style={{
          alignSelf: "flex-end",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 17,
            color: "rgba(233, 237, 239, 0.68)",
          }}
        >
          {time}
        </span>
        <DoubleTickIcon size={22} color="#53BDEB" />
      </div>
    </div>
  );
};

const IncomingBubble: React.FC<{
  readonly text: string;
  readonly time: string;
  readonly startFrame: number;
}> = ({ text, time, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "relative",
        alignSelf: "flex-start",
        maxWidth: "80%",
        marginLeft: 10,
        backgroundColor: "#202C33",
        borderRadius: "0px 18px 18px 18px",
        padding: "16px 20px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
        opacity: interpolate(appear, [0, 0.35, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: `${interpolate(appear, [0, 1], [0.88, 1])}`,
        translate: `0px ${interpolate(appear, [0, 1], [24, 0])}px`,
        transformOrigin: "top left",
      }}
    >
      {/* Top-left WhatsApp tail */}
      <svg
        width="14"
        height="16"
        viewBox="0 0 14 16"
        style={{ position: "absolute", top: 0, left: -12 }}
      >
        <path d="M14 0 H0 L14 14 Z" fill="#202C33" />
      </svg>

      <span
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 28,
          fontWeight: 500,
          lineHeight: 1.32,
          color: "#E9EDEF",
        }}
      >
        {text}
      </span>
      <span
        style={{
          alignSelf: "flex-end",
          fontFamily: MONO_FONT,
          fontSize: 17,
          color: "#8696A0",
        }}
      >
        {time}
      </span>
    </div>
  );
};

const Scene3SolutionInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Phone slides up
  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.85 },
  });

  // Part 1 timings synced to voiceover (scene starts at 17.65s):
  // "Meet Luna" (0.48s) -> "She answers every missed call automatically" (1.59s)
  const pickupFrame = Math.round(1.5 * fps);
  const isAnswered = frame >= pickupFrame;

  const pickupSpring = spring({
    frame: frame - pickupFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const captionSpring = spring({
    frame: frame - (pickupFrame + Math.round(0.35 * fps)),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.75 },
  });

  // Call timer counting 00:01 -> 00:03 across Luna answer segment
  const callSeconds = isAnswered
    ? Math.min(
        3,
        1 + Math.floor(((frame - pickupFrame) / Math.round(2.7 * fps)) * 2.5)
      )
    : 0;
  const formattedTimer = `00:0${callSeconds}`;

  // Incoming ring pulse before pickup
  const ringPulse = (Math.sin(frame * 0.32) + 1) * 0.5;

  // Screen transition Part 1 -> Part 2 synced to "follows up on WhatsApp" (22.20s -> local 4.55s)
  const slideStart = Math.round(4.3 * fps);
  const slideEnd = Math.round(4.75 * fps);
  const slideProgress = interpolate(frame, [slideStart, slideEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const statusBarBg = interpolateColors(
    slideProgress,
    [0, 1],
    ["rgba(11, 14, 20, 0)", "#202C33"]
  );

  // Scene exit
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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
        scale: `${exitScale}`,
      }}
    >
      {/* Realistic Samsung Galaxy S-Series Ultra Mockup */}
      <Interactive.Div
        name="Samsung Galaxy S Ultra frame"
        style={{
          position: "relative",
          width: 880,
          height: 1620,
          borderRadius: 22,
          padding: 10,
          background:
            "linear-gradient(145deg, #2B303B 0%, #1C1F26 45%, #12151B 100%)",
          border: "1.5px solid rgba(255, 255, 255, 0.22)",
          boxShadow:
            "0 44px 110px rgba(0, 0, 0, 0.85), 0 0 90px rgba(37, 99, 235, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
          translate: `0px ${interpolate(phoneSpring, [0, 1], [180, 0])}px`,
          opacity: interpolate(phoneSpring, [0, 0.3, 1], [0, 1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Right-side hardware Volume Rocker & Power Button */}
        <div
          style={{
            position: "absolute",
            right: -6,
            top: 320,
            width: 5,
            height: 164,
            borderRadius: "0 4px 4px 0",
            backgroundColor: "#2C313C",
            border: "1px solid rgba(255, 255, 255, 0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -6,
            top: 530,
            width: 5,
            height: 92,
            borderRadius: "0 4px 4px 0",
            backgroundColor: "#2C313C",
            border: "1px solid rgba(255, 255, 255, 0.18)",
          }}
        />

        {/* Inner OLED Screen */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            backgroundColor: "#0B0E14",
            border: "1px solid rgba(0, 0, 0, 0.8)",
          }}
        >
          {/* Samsung One UI Top Status Bar + Centered 10px Punch-Hole Camera */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 56,
              zIndex: 20,
              backgroundColor: statusBarBg,
              padding: "0 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              14:22
            </span>

            {/* Centered 10px circular punch-hole camera */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 16,
                width: 14,
                height: 14,
                marginLeft: -7,
                borderRadius: "50%",
                backgroundColor: "#000000",
                border: "1.5px solid #1C1F26",
                boxShadow: "inset 0 0 3px rgba(255,255,255,0.22)",
              }}
            />

            {/* Right status icons: 5G + Signal Bars + Battery */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                5G
              </span>
              {/* Signal bars */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 2.5,
                  height: 16,
                }}
              >
                {[6, 9, 13, 16].map((h, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 3.5,
                      height: h,
                      borderRadius: 1,
                      backgroundColor: "#FFFFFF",
                    }}
                  />
                ))}
              </div>
              {/* Battery icon */}
              <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                <div
                  style={{
                    width: 28,
                    height: 15,
                    borderRadius: 4,
                    border: "1.8px solid rgba(255,255,255,0.85)",
                    padding: 2,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "86%",
                      height: "100%",
                      borderRadius: 1.5,
                      backgroundColor: "#FFFFFF",
                    }}
                  />
                </div>
                <div
                  style={{
                    width: 2.5,
                    height: 7,
                    borderRadius: "0 2px 2px 0",
                    backgroundColor: "rgba(255,255,255,0.85)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* PART 1: Samsung Incoming Call Answered by Luna */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "96px 42px 84px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              background:
                "radial-gradient(circle at 50% 28%, rgba(37, 99, 235, 0.22) 0%, rgba(16, 185, 129, 0.1) 45%, #0B0E14 82%)",
              translate: `${-slideProgress * 100}% 0px`,
            }}
          >
            {/* Top Glowing Pill: Luna • AI Receptionist Answered */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                backgroundColor: isAnswered
                  ? "rgba(37, 99, 235, 0.2)"
                  : "rgba(255, 122, 0, 0.16)",
                border: isAnswered
                  ? "1px solid rgba(0, 180, 255, 0.55)"
                  : "1px solid rgba(255, 122, 0, 0.5)",
                borderRadius: 999,
                padding: "12px 24px",
                boxShadow: isAnswered
                  ? `0 0 36px rgba(0, 180, 255, 0.28), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`
                  : CARD_SHADOW,
                scale: isAnswered
                  ? `${interpolate(pickupSpring, [0, 0.5, 1], [0.9, 1.05, 1])}`
                  : "1",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  overflow: "hidden",
                  backgroundColor: COLORS.white,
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
                    scale: "0.96",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 25,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                {isAnswered
                  ? "Luna • AI Receptionist Answered"
                  : "Incoming Call • Routing to Luna"}
              </span>
            </div>

            {/* Caller Identity + Live Call Timer */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              {/* Avatar + Pulsing Call Ring */}
              <div
                style={{
                  position: "relative",
                  width: 148,
                  height: 148,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: -14,
                    borderRadius: "50%",
                    border: isAnswered
                      ? "2px solid rgba(16, 185, 129, 0.55)"
                      : "2px solid rgba(255, 122, 0, 0.5)",
                    scale: `${isAnswered ? 1.05 : 1 + ringPulse * 0.16}`,
                    opacity: isAnswered ? 0.65 : 1 - ringPulse * 0.5,
                  }}
                />
                <div
                  style={{
                    width: 148,
                    height: 148,
                    borderRadius: "50%",
                    backgroundColor: "#171D28",
                    border: "2px solid rgba(255, 255, 255, 0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: DISPLAY_FONT,
                    fontSize: 52,
                    fontWeight: 800,
                    color: COLORS.white,
                  }}
                >
                  CT
                </div>
              </div>

              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 52,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: COLORS.white,
                }}
              >
                +27 82 491 3302
              </div>

              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 28,
                  fontWeight: 500,
                  color: COLORS.textSecondary,
                }}
              >
                Cape Town, South Africa
              </div>

              {/* Status / Live Call Timer */}
              <div
                style={{
                  marginTop: 4,
                  backgroundColor: isAnswered
                    ? "rgba(16, 185, 129, 0.16)"
                    : "rgba(255, 255, 255, 0.08)",
                  border: isAnswered
                    ? "1px solid rgba(16, 185, 129, 0.5)"
                    : `1px solid ${COLORS.surfaceBorder}`,
                  borderRadius: 999,
                  padding: "10px 28px",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 28,
                    fontWeight: 700,
                    color: isAnswered ? COLORS.emerald : COLORS.amber,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isAnswered ? `CONNECTED • ${formattedTimer}` : "RINGING..."}
                </span>
              </div>
            </div>

            {/* Voice Waveform */}
            <LunaVoiceWaveform active={isAnswered} />

            {/* Live Voice Caption Card OR Ringing Buttons */}
            <div style={{ width: "100%", minHeight: 230, position: "relative" }}>
              {/* Ringing Call Controls (pre-pickup) */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-around",
                  opacity: interpolate(pickupSpring, [0, 0.4], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: "50%",
                    backgroundColor: "#EF4444",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 14px 36px rgba(239, 68, 68, 0.35)",
                  }}
                >
                  <PhoneIcon size={42} color="#FFFFFF" />
                </div>
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: "50%",
                    backgroundColor: "#10B981",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    scale: `${1 + ringPulse * 0.08}`,
                    boxShadow: "0 14px 36px rgba(16, 185, 129, 0.4)",
                  }}
                >
                  <PhoneIcon size={42} color="#FFFFFF" />
                </div>
              </div>

              {/* Luna Live Voice Caption Card (post-pickup) */}
              <div
                style={{
                  position: "relative",
                  backgroundColor: COLORS.surface,
                  border: "1px solid rgba(0, 180, 255, 0.45)",
                  borderRadius: 28,
                  padding: "28px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  boxShadow: `0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 ${COLORS.surfaceTopHighlight}`,
                  opacity: interpolate(captionSpring, [0, 0.3, 1], [0, 1, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: `0px ${interpolate(captionSpring, [0, 1], [32, 0])}px`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: COLORS.blueBright,
                      boxShadow: `0 0 10px ${COLORS.blueBright}`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 20,
                      fontWeight: 700,
                      color: COLORS.blueBright,
                      letterSpacing: "0.06em",
                    }}
                  >
                    LUNA VOICE TRANSCRIPT
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: 31,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    color: COLORS.white,
                  }}
                >
                  &ldquo;Hi! I can help with your urgent callout in Sea Point
                  today — sending your quote on WhatsApp now.&rdquo;
                </span>
              </div>
            </div>
          </div>

          {/* PART 2: Real WhatsApp Dark Mode Chat */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              paddingTop: 56, // below One UI status bar
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#0B141A",
              translate: `${(1 - slideProgress) * 100}% 0px`,
            }}
          >
            {/* Top WhatsApp Header (#202C33) */}
            <div
              style={{
                backgroundColor: "#202C33",
                padding: "16px 22px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <ArrowLeftIcon size={30} color="#E9EDEF" />
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    backgroundColor: "#2A3942",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: DISPLAY_FONT,
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#E9EDEF",
                    flexShrink: 0,
                  }}
                >
                  CT
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 29,
                      fontWeight: 700,
                      color: "#E9EDEF",
                    }}
                  >
                    +27 82 491 3302
                  </span>
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 21,
                      fontWeight: 500,
                      color: "#8696A0",
                    }}
                  >
                    online
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                <VideoCallIcon size={28} color="#AEBAC1" />
                <CallOutlineIcon size={25} color="#AEBAC1" />
                <MoreVerticalIcon size={26} color="#AEBAC1" />
              </div>
            </div>

            {/* Chat Wallpaper (#0B141A) + Doodle Pattern */}
            <div
              style={{
                flex: 1,
                position: "relative",
                backgroundColor: "#0B141A",
                backgroundImage: WHATSAPP_DOODLE_SVG,
                padding: "26px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              {/* Centered TODAY pill */}
              <div
                style={{
                  alignSelf: "center",
                  backgroundColor: "#182229",
                  borderRadius: 12,
                  padding: "8px 20px",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#8696A0",
                    letterSpacing: "0.06em",
                  }}
                >
                  TODAY
                </span>
              </div>

              {/* Outgoing Business Bubble 1 */}
              <OutgoingBubble
                text="Hi! Following up from your call with Luna — here's your Sea Point callout quote."
                time="14:22"
                startFrame={slideEnd + 2}
              />

              {/* Incoming Customer Bubble */}
              <IncomingBubble
                text="Awesome, can you lock in today at 14:00?"
                time="14:22"
                startFrame={slideEnd + Math.round(1.05 * fps)}
              />

              {/* Outgoing Business Bubble 2 */}
              <OutgoingBubble
                text="Booked! R4,200 quote confirmed for 14:00 today."
                time="14:23"
                startFrame={slideEnd + Math.round(2.1 * fps)}
              />
            </div>

            {/* Bottom WhatsApp Input Bar */}
            <div
              style={{
                backgroundColor: "#0B141A",
                backgroundImage: WHATSAPP_DOODLE_SVG,
                padding: "12px 18px 46px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 72,
                  borderRadius: 999,
                  backgroundColor: "#2A3942",
                  padding: "0 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <EmojiIcon size={30} color="#8696A0" />
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 28,
                      color: "#8696A0",
                    }}
                  >
                    Message
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <PaperclipIcon size={27} color="#8696A0" />
                  <CameraIcon size={27} color="#8696A0" />
                </div>
              </div>

              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  backgroundColor: "#00A884",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 14px rgba(0, 168, 132, 0.35)",
                }}
              >
                <MicIcon size={30} color="#FFFFFF" />
              </div>
            </div>
          </div>

          {/* Samsung One UI Bottom Gesture Swipe Bar */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              right: 0,
              zIndex: 25,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: 240,
                height: 6,
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.48)",
              }}
            />
          </div>
        </div>
      </Interactive.Div>
    </div>
  );
};

export const Scene3Solution = Interactive.create({
  Component: Scene3SolutionInner,
  layout: "absolute-fill",
});
