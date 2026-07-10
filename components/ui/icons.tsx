import type { SVGProps } from 'react';

/**
 * Small inline icon set — kept dependency-free since the brief doesn't call
 * for an icon library. Every icon fills its wrapper (`w-full h-full`) and
 * draws in `currentColor`, so sizing/coloring is just Tailwind on the parent.
 */

export function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Plus mark — rotates 45° in place to read as a close (×) icon on expand. */
export function IconPlus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconInstagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={1.6} />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconWhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="-2 -2 28 28"
      fill="currentColor"
      className="h-full w-full"
      {...props}
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.4 0 .04 5.36.04 12a11.9 11.9 0 0 0 1.64 6L0 24l6.2-1.63A12 12 0 0 0 12.04 24c6.64 0 12-5.36 12-12 0-3.2-1.25-6.2-3.52-8.52ZM12.04 22a10 10 0 0 1-5.2-1.44l-.36-.2-3.68.96 1-3.6-.24-.4A10 10 0 1 1 22.04 12a9.9 9.9 0 0 1-10 10Zm5.52-7.44c-.28-.14-1.64-.8-1.9-.88-.26-.1-.46-.14-.66.14-.2.28-.76.88-.94 1.06-.18.18-.34.2-.62.06-.28-.14-1.18-.44-2.24-1.4-.83-.74-1.4-1.64-1.56-1.92-.16-.28-.02-.44.12-.58.12-.12.28-.32.42-.48.14-.16.18-.28.28-.46.1-.18.06-.34 0-.48-.06-.14-.66-1.6-.9-2.2-.24-.58-.48-.5-.66-.5h-.56c-.18 0-.48.06-.74.34-.26.28-1 1-1 2.44 0 1.44 1.02 2.84 1.16 3.04.14.2 2 3.2 4.92 4.48.68.3 1.2.48 1.62.62.68.22 1.3.18 1.8.1.56-.08 1.64-.66 1.88-1.3.24-.64.24-1.18.18-1.3-.06-.12-.24-.18-.52-.32Z" />
    </svg>
  );
}

export function IconMail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2.5"
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <path
        d="M5 7l7 5.5L19 7"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** "En vivo" — radiating broadcast waves. */
export function IconLive(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path
        d="M7.5 7.5a6.4 6.4 0 000 9M16.5 7.5a6.4 6.4 0 010 9"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M4.5 4.5a10.7 10.7 0 000 15M19.5 4.5a10.7 10.7 0 010 15"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** "Grabada" — a play mark inside a soft frame, for recorded library content. */
export function IconRecorded(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="3.5"
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <path d="M10.2 9.3l4.8 2.7-4.8 2.7V9.3z" fill="currentColor" />
    </svg>
  );
}

/** "Clase 1 a 1" — single person figure. */
export function IconPersonal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full" {...props}>
      <circle cx="12" cy="8" r="2.8" stroke="currentColor" strokeWidth={1.6} />
      <path
        d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </svg>
  );
}
