import type {
  Account,
  AccountKey,
  Faq,
  Preset,
  SlackMessage,
  Ticket,
} from "./types";

// Ordered so the Ops accounts strip renders deterministically. Kept as an
// explicit array rather than relying on object key order.
export const ACCOUNT_ORDER: readonly AccountKey[] = [
  "fieldstone",
  "verge",
  "halden",
];

export const ACCOUNTS: Record<AccountKey, Account> = {
  fieldstone: {
    key: "fieldstone",
    name: "Mara Chen",
    co: "Fieldstone Ops",
    initial: "M",
    health: 78,
    stage: "Expansion",
    love: "Bond catches things her team used to miss in Slack pileups — she checks it before her inbox now.",
    blocking:
      "Occasionally flags low-stakes threads as urgent, which is eroding trust in the priority signal.",
    asked: "Wants Notion pulled into the ingestion sources, not just Slack and email.",
    shipped: [
      ["Slack ingestion tuning", true],
      ["Custom urgency rules per teammate", true],
      ["Notion integration", false],
    ],
  },
  verge: {
    key: "verge",
    name: "Dana Osei",
    co: "Verge Robotics",
    initial: "D",
    health: 42,
    stage: "Retention",
    love: "The daily digest — reads it every morning before standup.",
    blocking:
      "Doesn't trust the urgency scoring yet, still manually re-checking everything Bond surfaces.",
    asked: "An explanation view — why did Bond think this mattered right now.",
    shipped: [
      ["Daily digest v1", true],
      ["Explainability view", false],
      ["Calendar ingestion", false],
    ],
  },
  halden: {
    key: "halden",
    name: "Priya Nair",
    co: "Halden Health",
    initial: "P",
    health: 91,
    stage: "Champion",
    love: "Has told two other founders to try Bond unprompted — closest thing to a reference customer.",
    blocking:
      "Nothing major — asked once about data retention and was satisfied by the answer.",
    asked: "Wants a way to share a read-only digest with her exec team.",
    shipped: [
      ["Data retention docs", true],
      ["Onboarding walkthrough", true],
      ["Shared read-only digest", true],
    ],
  },
};

export const FAQS: readonly Faq[] = [
  {
    q: "How does Bond decide what's urgent?",
    a: 'Bond scores incoming items on sender importance, deadline language, and how the thread compares to your past response patterns — not just keywords like "ASAP." You can tune sensitivity per source in Settings.',
    tags: "urgent priority scoring",
  },
  {
    q: "Is our data used to train anything?",
    a: "No. Your workspace data is used only to power your own Bond instance. Nothing is used for model training, and everything is encrypted in transit and at rest.",
    tags: "privacy security data",
  },
  {
    q: "How do I connect a new data source?",
    a: "Go to Settings → Integrations, choose the source, and authorize access. Most sources (Slack, calendar, email) sync within a few minutes; larger doc stores can take up to an hour for the first pass.",
    tags: "integration setup connect",
  },
  {
    q: "Can different teammates have different urgency thresholds?",
    a: "Yes — each seat can tune what counts as urgent for them individually, since a VP of Sales and a Head of Eng usually care about very different signals.",
    tags: "seats settings pricing team",
  },
  {
    q: "What happens if Bond flags something wrong?",
    a: "Flag it directly from the item with one click — that feedback trains your workspace's tuning immediately and also reaches our team for pattern review.",
    tags: "wrong incorrect flag feedback",
  },
];

export const PRESETS: readonly Preset[] = [
  {
    label: "Bug: wrong urgency flag",
    type: "bug",
    badge: "p0",
    title: "Bond flagged a low-stakes thread as urgent",
    desc: "A routine vendor email got tagged urgent while a real client escalation didn't. Happened twice this week.",
  },
  {
    label: "Feature: Notion source",
    type: "feature",
    badge: "sage",
    title: "Add Notion as an ingestion source",
    desc: "A lot of our decision context lives in Notion docs, not just Slack/email — Bond is missing it.",
  },
  {
    label: "Setup: connect Slack",
    type: "setup",
    badge: "p2",
    title: "Need help connecting our Slack workspace",
    desc: "Trying to authorize Slack ingestion but not sure which scopes we need to approve.",
  },
  {
    label: "Trust: why did it flag this?",
    type: "trust",
    badge: "p1",
    title: "Not sure why Bond thought this was urgent",
    desc: "Would help to see the reasoning behind a flag before I act on it.",
  },
];

// Seed ticket. Static `time` so server and client render identically.
export const INITIAL_TICKETS: readonly Ticket[] = [
  {
    id: "BND-104",
    title: "Calendar sync dropping recurring events",
    type: "bug",
    badge: "p0",
    account: "verge",
    status: "progress",
    time: "2:14 PM",
  },
];

// Seed Slack feed — the one message the reference HTML posted on load. Static
// time here (the HTML used a live `new Date()`, the hydration bug we're fixing).
export const INITIAL_FEED: readonly SlackMessage[] = [
  {
    id: "f-BND-104-seed",
    kind: "progress",
    account: "verge",
    ticketId: "BND-104",
    title: "Calendar sync dropping recurring events",
    time: "2:15 PM",
  },
];

// New ticket ids start above the seed (BND-104) to avoid collision.
export const TICKET_SEQ_START = 5;
