export default function LeafMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="2"
      />
      <path
        d="M46 18C30 18 18 30 18 46c16 0 28-12 28-28Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 46 37 27"
        stroke="#b57c47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M27 37c0-4.5 1-7.5 3-9.5M27 37c4.5 0 7.5-1 9.5-3"
        stroke="#b57c47"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}
