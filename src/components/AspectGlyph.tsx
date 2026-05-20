/**
 * A minimal carved line-motif for each aspect, drawn in currentColor.
 * Set the text color (e.g. text-ember) on the wrapper to tint it.
 */
export default function AspectGlyph({ slug, className = "" }: { slug: string; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };
  switch (slug) {
    case "material": // struck stone + spark
      return (
        <svg {...common}>
          <path d="M10 30 L18 14 L31 18 L34 32 L20 38 Z" />
          <path d="M24 24 l6 -6 M24 24 l-5 -4 M24 24 l4 7" />
          <circle cx="24" cy="24" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "biological": // sprout / branching growth
      return (
        <svg {...common}>
          <path d="M24 40 V18" />
          <path d="M24 26 C18 24 14 19 15 13 C21 13 25 17 24 24" />
          <path d="M24 22 C30 20 34 15 33 9 C27 9 23 13 24 20" />
          <path d="M18 40 H30" />
        </svg>
      );
    case "cognitive": // radiating memory / externalization
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="3" />
          <path d="M24 24 C24 14 33 11 38 14" />
          <path d="M24 24 C14 24 11 33 14 38" />
          <path d="M24 24 C34 24 37 15 34 10" />
          <circle cx="38" cy="14" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="14" cy="38" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="34" cy="10" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mythic": // torch / stolen flame
      return (
        <svg {...common}>
          <path d="M24 10 C29 16 28 22 24 24 C20 22 19 16 24 10 Z" />
          <path d="M24 24 V34" />
          <path d="M18 38 H30 L28 34 H20 Z" />
        </svg>
      );
    case "philosophical": // eye within a triangle (revealing)
      return (
        <svg {...common}>
          <path d="M24 9 L39 36 H9 Z" />
          <path d="M16 29 C19 25 29 25 32 29 C29 33 19 33 16 29 Z" />
          <circle cx="24" cy="29" r="1.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "combinatorial": // connected nodes
      return (
        <svg {...common}>
          <circle cx="13" cy="16" r="2.4" />
          <circle cx="35" cy="13" r="2.4" />
          <circle cx="33" cy="34" r="2.4" />
          <circle cx="15" cy="35" r="2.4" />
          <path d="M15 17 L33 14 M35 15 L33 32 M31 34 L17 35 M14 33 L34 15 M15 18 L32 33" />
        </svg>
      );
    case "economic": // amphora / stored surplus
      return (
        <svg {...common}>
          <path d="M19 11 C16 11 16 15 19 15 M29 11 C32 11 32 15 29 15" />
          <path d="M19 13 H29 L31 22 C31 33 17 33 17 22 Z" />
          <path d="M21 37 H27" />
          <path d="M24 33 V37" />
        </svg>
      );
    case "cosmic": // star with orbit
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="3.2" fill="currentColor" stroke="none" />
          <ellipse cx="24" cy="24" rx="15" ry="6.5" transform="rotate(-22 24 24)" />
          <circle cx="9.8" cy="29.6" r="1.7" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="13" />
        </svg>
      );
  }
}
