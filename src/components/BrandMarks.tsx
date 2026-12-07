import type { SVGProps } from "react";

export function ApnaGharLogo({ className = "h-10 w-10", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M6 27L32 6L58 27"
        stroke="#F5F5F5"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 30L32 14.5L51 30"
        stroke="#F5B923"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 15V9.5H49.5V19.5"
        stroke="#F5F5F5"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="26" y="29" width="5" height="5" rx="0.8" fill="#F5F5F5" />
      <rect x="33" y="29" width="5" height="5" rx="0.8" fill="#F5F5F5" />
      <rect x="26" y="36" width="5" height="5" rx="0.8" fill="#F5B923" />
      <rect x="33" y="36" width="5" height="5" rx="0.8" fill="#F5F5F5" />
    </svg>
  );
}

export function SkylineMotif({ className = "h-14 w-64", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 360 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10 86V60H20V46L26 38L32 46V60H42V50H54V36L60 24L66 36V50H76V64H88V44H96V34C96 29 104 29 104 34V44H112V64H126V40H138V26L144 18L150 26V40H162V62H176V36C176 28 190 28 190 36V62H204V44H218V22L226 12L234 22V44H248V64H262V38H274V30C274 25 284 25 284 30V38H296V60H310V48H322V34L328 24L334 34V48H346V86H10Z"
        fill="url(#skyline-gold-blue)"
        fillOpacity="0.22"
        stroke="#F5B923"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="141" y="48" width="6" height="12" rx="3" fill="#080F1C" />
      <rect x="180" y="46" width="6" height="14" rx="3" fill="#080F1C" />
      <rect x="223" y="46" width="6" height="14" rx="3" fill="#080F1C" />
      <rect x="276" y="48" width="6" height="12" rx="3" fill="#080F1C" />
      <line x1="0" y1="86" x2="360" y2="86" stroke="#398BFF" strokeOpacity="0.5" strokeWidth="1.5" />
      <defs>
        <linearGradient id="skyline-gold-blue" x1="180" y1="12" x2="180" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5B923" />
          <stop offset="1" stopColor="#398BFF" stopOpacity="0.18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SkillMark({ id, className = "h-7 w-7" }: { id: string; className?: string }) {
  switch (id) {
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#F5B923" />
          <path
            d="M18.6 23.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-2.9-1.7-2.9-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l2-1.3zm-8.8.2c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.7v-8.4h2.6v8.5c0 2.7-1.6 3.9-3.9 3.9-2.1 0-3.3-1.1-3.9-2.4l2.1-1.2z"
            fill="#080F1C"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#398BFF" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#398BFF" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#398BFF"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#398BFF"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#080F1C" stroke="#F5F5F5" strokeWidth="1.6" />
          <path d="M11.5 21.5V10.5L22.5 24" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
          <path d="M20.5 10.5V17.5" stroke="#F5B923" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z"
            fill="#14321E"
            stroke="#5FA04E"
            strokeWidth="1.7"
          />
          <path
            d="M12.5 19.5V12.5L19.5 19.5V12.5"
            stroke="#83CD29"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nestjs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 22C7 14 12.5 7 21.5 7C20 11 23 13 25 16.5C22.5 16.5 20.5 18 20.5 20.5C20.5 23 22 25 16.5 25C11.5 25 7 23.8 7 22Z"
            fill="#E0234E"
            fillOpacity="0.22"
            stroke="#E0234E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="15.5" r="2" fill="#E0234E" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4C16 4 22.5 10.2 22.5 17.3C22.5 21.6 19.4 25.1 16 27.5C12.6 25.1 9.5 21.6 9.5 17.3C9.5 10.2 16 4 16 4Z"
            fill="#47A248"
            fillOpacity="0.22"
            stroke="#47A248"
            strokeWidth="1.7"
          />
          <path d="M16 9V28.5" stroke="#47A248" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="16"
            y="3.5"
            width="17.7"
            height="17.7"
            rx="3"
            transform="rotate(45 16 3.5)"
            fill="#F05032"
            fillOpacity="0.18"
            stroke="#F05032"
            strokeWidth="1.6"
          />
          <circle cx="16" cy="12" r="2" fill="#F05032" />
          <circle cx="16" cy="20.5" r="2" fill="#F05032" />
          <circle cx="20.5" cy="16" r="2" fill="#F05032" />
          <path d="M16 14V18.5M17.5 13.5L19.5 15" stroke="#F05032" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#FF6C37" fillOpacity="0.18" stroke="#FF6C37" strokeWidth="1.7" />
          <path
            d="M11.5 19.5L21 11.5L17.5 21L15 17.5L11.5 19.5Z"
            fill="#FF6C37"
            stroke="#FF6C37"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="7"
            fill="#F5B923"
            fillOpacity="0.16"
            stroke="#F5B923"
            strokeWidth="1.6"
          />
          <path
            d="M16 9L17.7 14.3L23 16L17.7 17.7L16 23L14.3 17.7L9 16L14.3 14.3L16 9Z"
            fill="#F5B923"
          />
        </svg>
      );
  }
}
