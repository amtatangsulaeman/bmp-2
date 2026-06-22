import type { CSSProperties } from "react";

/**
 * Organic flowing-line motif for PT Bintang Meranti Persada (Pattern1).
 *
 * The source art (public/patterns/Pattern1.svg) is a single decorative panel,
 * NOT a seamless tile — repeating it shows visible seams. So by default this
 * renders it as ONE large panel (no-repeat, cover) anchored in a corner and
 * masked to fade at the edges, which keeps the original shapes intact and
 * never reveals a seam.
 *
 * Three brand tints (the grey #d3d3d3 source swapped to brand colours) so the
 * motif can be mixed per section:
 *   - cream (#f3ece0) → over ink / brand-blue blocks
 *   - blue  (#215eb8) → over off-white sections
 *   - ink   (#16202a) → over light / tinted sections
 *
 * Decorative only — aria-hidden + pointer-events-none. Transparent background,
 * so it layers over any fill/gradient beneath it.
 */

type Variant = "cream" | "blue" | "ink";

const SRC: Record<Variant, string> = {
  cream: "/patterns/flow-cream.svg",
  blue: "/patterns/flow-blue.svg",
  ink: "/patterns/flow-ink.svg",
};

type FlowPatternProps = {
  className?: string;
  variant?: Variant;
  /** Layer opacity (the "intensity" of the motif). */
  opacity?: number;
  /** Repeat the tile (only for genuinely seamless art). Default: single panel. */
  repeat?: boolean;
  /** Tile size in px when repeat is true. */
  size?: number;
  /** background-position for the single panel (e.g. "top right"). */
  position?: string;
  /** background-size for the single panel. Default "cover". */
  cover?: string;
  style?: CSSProperties;
};

export function FlowPattern({
  className = "",
  variant = "cream",
  opacity = 1,
  repeat = false,
  size = 600,
  position = "top right",
  cover = "cover",
  style,
}: FlowPatternProps) {
  const repeatStyle: CSSProperties = repeat
    ? {
        backgroundSize: `${size}px ${size}px`,
        backgroundRepeat: "repeat",
      }
    : {
        backgroundSize: cover,
        backgroundRepeat: "no-repeat",
        backgroundPosition: position,
      };

  return (
    <div
      aria-hidden
      className={`pointer-events-none select-none ${className}`}
      style={{
        backgroundImage: `url(${SRC[variant]})`,
        ...repeatStyle,
        opacity,
        ...style,
      }}
    />
  );
}
