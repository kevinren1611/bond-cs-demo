// Domain types for the Bond CS demo. Everything is client-simulated — no
// backend — so these describe the shape of the in-memory reducer state.

export type View = "customer" | "ops";
export type AccountKey = "fieldstone" | "verge" | "halden";
export type Status = "triaging" | "progress" | "shipped";
export type TicketType = "bug" | "feature" | "setup" | "trust" | "general";

// Priority color slot, decoupled from ticket type (T12: badge is a color slot,
// not a synonym for the type label). p0/p1/p2 = priority, sage = positive.
export type BadgeColor = "p0" | "p1" | "p2" | "sage";

export interface Account {
  key: AccountKey;
  name: string;
  co: string;
  initial: string;
  health: number;
  stage: string;
  love: string;
  blocking: string;
  asked: string;
  // [label, shipped?] — kept as a readonly tuple list; lived-in, not lorem.
  shipped: ReadonlyArray<readonly [string, boolean]>;
}

export interface Faq {
  q: string;
  a: string;
  tags: string;
}

export interface Preset {
  label: string;
  type: TicketType;
  badge: BadgeColor;
  title: string;
  desc: string;
}

export interface Ticket {
  id: string;
  title: string;
  desc?: string;
  type: TicketType;
  badge: BadgeColor;
  account: AccountKey;
  status: Status;
  // Static string, never a live `new Date()` at render — see rebuild-notes
  // hydration gotcha. Times are generated in client handlers and passed in.
  time: string;
}

export type SlackKind = "new" | "progress" | "shipped";

export interface SlackMessage {
  id: string;
  kind: SlackKind;
  account: AccountKey;
  ticketId: string;
  title: string;
  time: string;
}
