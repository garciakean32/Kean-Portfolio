import { cn } from "@/lib/utils";

const PATHS = {
    right: "M3 8h10M9 4l4 4-4 4",
    "up-right": "M5 11l6-6M6 5h5v5",
    up: "M8 13V3M4 7l4-4 4 4",
    down: "M8 3v10M4 9l4 4 4-4",
} as const;

/* The arrow the copy points with, drawn rather than typed: the glyphs
   (→ ↗ ↓) render as emoji on some platforms and in whatever font the
   fallback picks. One em square, so it sits in the line like the glyph did. */
export function Arrow({ to, className }: { to: keyof typeof PATHS; className?: string }) {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={cn("inline-block h-[1em] w-[1em] shrink-0 align-[-0.125em]", className)}
        >
            <path d={PATHS[to]} />
        </svg>
    );
}
