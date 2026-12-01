import type React from "react";

type IconProps = {
  readonly size?: number;
  readonly color?: string;
};

export const DashLeadMark: React.FC<{ readonly size?: number }> = ({
  size = 88,
}) => (
  <svg width={size} height={size} viewBox="0 0 88 88" fill="none">
    <defs>
      <linearGradient id="dlBg" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    <rect width="88" height="88" rx="24" fill="url(#dlBg)" />
    <rect
      x="1.5"
      y="1.5"
      width="85"
      height="85"
      rx="22.5"
      stroke="rgba(255,255,255,0.28)"
      strokeWidth="3"
    />
    {/* Crisp lightning-bolt inside chat/lead bubble */}
    <path
      d="M47 18L26 47H42L39 70L62 40H46L47 18Z"
      fill="#0B0C0E"
      stroke="#0B0C0E"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneMissedIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#EF4444",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 3l6 6M21 3l-6 6"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const ToolboxIcon: React.FC<IconProps> = ({
  size = 38,
  color = "#F59E0B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="8"
      width="18"
      height="12"
      rx="2.5"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2m4-2v2"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const LadderIcon: React.FC<IconProps> = ({
  size = 38,
  color = "#F59E0B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const TruckIcon: React.FC<IconProps> = ({
  size = 38,
  color = "#F59E0B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="5.5" cy="18.5" r="2.5" stroke={color} strokeWidth="2.2" />
    <circle cx="18.5" cy="18.5" r="2.5" stroke={color} strokeWidth="2.2" />
  </svg>
);

export const VoicemailIcon: React.FC<IconProps> = ({
  size = 38,
  color = "#EF4444",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="6" cy="12" r="4" stroke={color} strokeWidth="2.2" />
    <circle cx="18" cy="12" r="4" stroke={color} strokeWidth="2.2" />
    <line x1="6" y1="16" x2="18" y2="16" stroke={color} strokeWidth="2.2" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({
  size = 32,
  color = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarCheckIcon: React.FC<IconProps> = ({
  size = 34,
  color = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="4"
      width="18"
      height="18"
      rx="3"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({
  size = 30,
  color = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.2" />
    <path
      d="M8.5 12.5l2.5 2.5 4.5-5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CursorPointerIcon: React.FC<{ readonly size?: number }> = ({
  size = 64,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M11 6L37 22L24 26L18 39L11 6Z"
      fill="#FFFFFF"
      stroke="#0B0C0E"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      fill={color}
    />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#E9EDEF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M19 12H5M12 19l-7-7 7-7"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const VideoCallIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#AEBAC1",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="6"
      width="14"
      height="12"
      rx="2.5"
      fill={color}
    />
    <path d="M16 10.5l6-3.5v10l-6-3.5v-3z" fill={color} />
  </svg>
);

export const CallOutlineIcon: React.FC<IconProps> = ({
  size = 25,
  color = "#AEBAC1",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MoreVerticalIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#AEBAC1",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="5" r="2" fill={color} />
    <circle cx="12" cy="12" r="2" fill={color} />
    <circle cx="12" cy="19" r="2" fill={color} />
  </svg>
);

export const DoubleTickIcon: React.FC<IconProps> = ({
  size = 24,
  color = "#53BDEB",
}) => (
  <svg width={size} height={size * 0.65} viewBox="0 0 22 14" fill="none">
    <path
      d="M1.5 7.5L5.2 11.2L12.5 2.5"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 7.5L11.2 11.2L19.5 2.5"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const EmojiIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#8696A0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.9" />
    <circle cx="9" cy="10" r="1.2" fill={color} />
    <circle cx="15" cy="10" r="1.2" fill={color} />
    <path
      d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const PaperclipIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#8696A0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CameraIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#8696A0",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="13" r="4" stroke={color} strokeWidth="2" />
  </svg>
);

export const MicIcon: React.FC<IconProps> = ({
  size = 28,
  color = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="9" y="2" width="6" height="12" rx="3" fill={color} />
    <path
      d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);
