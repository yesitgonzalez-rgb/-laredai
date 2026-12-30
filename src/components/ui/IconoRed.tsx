export type Red = "instagram" | "youtube" | "facebook";

/* Símbolos de cada red en un solo color. El nombre va siempre escrito al lado. */
export function IconoRed({ red }: { red: Red }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0" fill="currentColor">
      {red === "instagram" && (
        <>
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
          </g>
          <circle cx="17" cy="7" r="1.25" />
        </>
      )}
      {red === "youtube" && (
        <path
          fillRule="evenodd"
          d="M5 5h14a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm4.75 3.6v6.8l6-3.4-6-3.4Z"
        />
      )}
      {red === "facebook" && (
        <path d="M14 22v-8.5h2.9l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8h1.6V3c-.4-.1-1.4-.2-2.5-.2-2.7 0-4.5 1.6-4.5 4.6V10h-3v3.5h3V22H14Z" />
      )}
    </svg>
  );
}
