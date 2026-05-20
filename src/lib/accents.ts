// Static accent-class map. Every class literal must appear here so Tailwind's
// content scanner keeps it (dynamic `text-${x}` strings would be purged).

export type AccentClasses = {
  text: string;
  border: string;
  borderHover: string;
  dot: string;
  tint: string;
};

export const ACCENT: Record<string, AccentClasses> = {
  ember:       { text: "text-ember",       border: "border-ember/30",       borderHover: "group-hover:border-ember/60",       dot: "bg-ember",       tint: "bg-ember/10" },
  "ember-2":   { text: "text-ember-2",     border: "border-ember-2/30",     borderHover: "group-hover:border-ember-2/60",     dot: "bg-ember-2",     tint: "bg-ember-2/10" },
  flint:       { text: "text-flint",       border: "border-flint/30",       borderHover: "group-hover:border-flint/60",       dot: "bg-flint",       tint: "bg-flint/10" },
  "flint-2":   { text: "text-flint-2",     border: "border-flint-2/30",     borderHover: "group-hover:border-flint-2/60",     dot: "bg-flint-2",     tint: "bg-flint-2/10" },
  bronze:      { text: "text-bronze",      border: "border-bronze/30",      borderHover: "group-hover:border-bronze/60",      dot: "bg-bronze",      tint: "bg-bronze/10" },
  "bronze-2":  { text: "text-bronze-2",    border: "border-bronze-2/30",    borderHover: "group-hover:border-bronze-2/60",    dot: "bg-bronze-2",    tint: "bg-bronze-2/10" },
  oxide:       { text: "text-oxide",       border: "border-oxide/30",       borderHover: "group-hover:border-oxide/60",       dot: "bg-oxide",       tint: "bg-oxide/10" },
  clay:        { text: "text-clay",        border: "border-clay/30",        borderHover: "group-hover:border-clay/60",        dot: "bg-clay",        tint: "bg-clay/10" },
  sage:        { text: "text-sage",        border: "border-sage/30",        borderHover: "group-hover:border-sage/60",        dot: "bg-sage",        tint: "bg-sage/10" },
  "aspect-cosmic":        { text: "text-aspect-cosmic",        border: "border-aspect-cosmic/30",        borderHover: "group-hover:border-aspect-cosmic/60",        dot: "bg-aspect-cosmic",        tint: "bg-aspect-cosmic/10" },
  "aspect-philosophical": { text: "text-aspect-philosophical", border: "border-aspect-philosophical/30", borderHover: "group-hover:border-aspect-philosophical/60", dot: "bg-aspect-philosophical", tint: "bg-aspect-philosophical/10" },
  "aspect-combinatorial": { text: "text-aspect-combinatorial", border: "border-aspect-combinatorial/30", borderHover: "group-hover:border-aspect-combinatorial/60", dot: "bg-aspect-combinatorial", tint: "bg-aspect-combinatorial/10" },
};

export const acc = (k: string): AccentClasses => ACCENT[k] ?? ACCENT.ember;
