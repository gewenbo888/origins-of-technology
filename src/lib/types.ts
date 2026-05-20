// Bilingual string — every piece of human-readable copy is EN + 中文.
export type Bi = { en: string; zh: string };

/** One of the eight simultaneous origins of technology. */
export interface Aspect {
  slug: string;
  index: number;          // 1..8
  accent: string;         // tailwind color key, e.g. "ember"
  glyph: string;          // single carved symbol for the card
  name: Bi;               // "The Material Aspect"
  short: Bi;              // one-word essence, e.g. "Matter"
  era: Bi;                // span this lens reaches across
  question: Bi;           // the question this aspect answers
  thesis: Bi;             // 2–3 sentence claim
  sections: { heading: Bi; body: Bi }[];
  pull: Bi;               // pull-quote
  takeaways: Bi[];        // 3–4 crisp points
  figures: string[];      // related thinker slugs
  thresholds: string[];   // related threshold slugs
}

/** A foundational invention-event — a door that, once opened, did not close. */
export interface Threshold {
  slug: string;
  index: number;
  accent: string;
  glyph: string;
  name: Bi;               // "The Control of Fire"
  when: Bi;               // display date
  yearsBP: number;        // approx years before present, for sorting
  place: Bi;              // where the earliest evidence sits
  what: Bi;               // one-line definition
  body: Bi[];             // paragraphs
  consequence: Bi;        // what it unlocked
  evidence: Bi;           // the archaeological / historical anchor
  aspects: string[];      // related aspect slugs
}

/** A thinker who tried to explain where technology comes from. */
export interface Thinker {
  slug: string;
  name: string;           // proper name (Latin script)
  zhName: string;         // 中文 rendering
  life: string;           // "384–322 BCE"
  role: Bi;
  aspect: string;         // primary aspect slug
  work: Bi;               // key text
  idea: Bi;               // their contribution to the origin question
  quote: Bi;              // representative line (translated / paraphrased)
  body: Bi[];
}

/** A point on deep time, from the first struck stone to the present. */
export interface TimelineEvent {
  yearsBP: number;        // approx years before present (for sort)
  when: Bi;               // display label
  title: Bi;
  blurb: Bi;
  accent: string;         // color key
  threshold?: string;     // optional link to a threshold slug
}
