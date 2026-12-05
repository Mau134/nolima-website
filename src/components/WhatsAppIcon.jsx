import { siWhatsapp } from 'simple-icons';

// The official WhatsApp logo, drawn from the shape in the simple-icons package.
// It uses `currentColor`, so it takes the colour of the text around it (white on the green button).
export default function WhatsAppIcon({ size = 24, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={siWhatsapp.path} />
    </svg>
  );
}
