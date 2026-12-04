export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M32 3 L57 12 V31 C57 46 46 57 32 61 C18 57 7 46 7 31 V12 Z" fill="#10294A" stroke="#1F9A6E" strokeWidth="3" />
      <path d="M22 44 V20 L42 44 V20" fill="none" stroke="#2BB37E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
