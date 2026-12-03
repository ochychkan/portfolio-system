import type { SVGProps } from "react";

// Іконки етапів процесу. Розмір і товщина ліній — під пляму BlobShape, кольори з токенів.

export function ResearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 58 58" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <g className="stroke-illustration">
    <circle cx="24" cy="24" r="18"/>
    <path d="M37 37L52 52"/>
    <path d="M15 24C15 19 19 15 24 15"/>
    </g>
    </svg>
  );
}

export function PrototypeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 58 58" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <g className="stroke-illustration">
    <rect x="4" y="7" width="50" height="44" rx="8"/>
    <path d="M4 20H54"/>
    <path d="M23 20V51"/>
    <path d="M32 31H45"/>
    <path d="M32 40H40"/>
    </g>
    </svg>
  );
}

export function ScreensIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 58 58" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <g className="stroke-illustration">
    <rect x="13" y="4" width="32" height="50" rx="8"/>
    <path d="M25 45H33"/>
    <path d="M29 33L22 26C17 20 25 13 29 20C33 13 41 20 36 26L29 33Z"/>
    </g>
    </svg>
  );
}
