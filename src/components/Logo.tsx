// The firm's "rka" logo. It takes the text colour, so it works in light and dark mode.
const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 1984 640" fill="currentColor" aria-hidden="true" className={className}>
    <path
      fillRule="evenodd"
      d="M0 640L0 128L640 128L640 256L128 256L128 640ZM672 640L672 0L800 0L800 128L1312 128L1312 256L800 256L1312 512L1312 640L800 384L800 640ZM1856 512L1856 352L1536 512ZM1344 640L1344 480L1760 272L1760 256L1344 256L1344 128L1984 128L1984 640Z"
    />
  </svg>
);

export default Logo;
