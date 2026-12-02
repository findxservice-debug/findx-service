export function FindXLogo({ size = 'md', theme = 'dark' }) {
  const height = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const primaryColor = theme === 'light' ? '#0A0A0A' : '#FFFFFF';
  const secondaryColor = theme === 'light' ? '#525252' : '#A3A3A3';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        lineHeight: 1,
      }}
    >
      <svg
        height={height}
        viewBox="0 0 104 40"
        fill="none"
        role="img"
        aria-label="FindX"
      >
        <text
          x="1"
          y="30"
          fill={primaryColor}
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
          fontSize="30"
          letterSpacing="-1.2"
        >
          Find
        </text>
        <path
          d="M66 31L91 6"
          stroke={primaryColor}
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M79 5H92.5V18.5"
          stroke={primaryColor}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M66.5 11L87.5 31"
          stroke={secondaryColor}
          strokeWidth="4.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
