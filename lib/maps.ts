import type { BadgeColor, SlackKind, Status, TicketType } from "./types";

// T12: single home for every label / class lookup. Views import these instead
// of re-deriving strings inline, so a label or color changes in exactly one
// place. Badge is a color slot (BadgeColor) kept separate from the type label
// (TicketType) — the two are never conflated.

export const TYPE_LABEL: Record<TicketType, string> = {
  bug: "Bug",
  feature: "Feature",
  setup: "Setup",
  trust: "Trust",
  general: "General",
};

export const BADGE_CLASS: Record<BadgeColor, string> = {
  p0: "badge-p0",
  p1: "badge-p1",
  p2: "badge-p2",
  sage: "badge-sage",
};

export const STATUS_META: Record<Status, { label: string; pillClass: string }> = {
  triaging: { label: "Triaging", pillClass: "status-pill-triaging" },
  progress: { label: "In Progress", pillClass: "status-pill-progress" },
  shipped: { label: "Shipped", pillClass: "status-pill-shipped" },
};

// Column render order for the Ops board.
export const STATUS_ORDER: readonly Status[] = [
  "triaging",
  "progress",
  "shipped",
];

export const SLACK_ICON: Record<SlackKind, string> = {
  new: "🔔",
  progress: "🛠️",
  shipped: "✅",
};
