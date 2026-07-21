import {
  INITIAL_FEED,
  INITIAL_TICKETS,
  TICKET_SEQ_START,
} from "./data";
import type {
  AccountKey,
  BadgeColor,
  SlackMessage,
  Status,
  Ticket,
  TicketType,
  View,
} from "./types";

// Single source of truth for everything both lenses share: the current view,
// which account you're looking at, the ticket list, and the Slack feed. The
// live sync between Customer and Ops is just both views reading this one store.
export interface BondState {
  view: View;
  currentAccount: AccountKey;
  tickets: readonly Ticket[];
  feed: readonly SlackMessage[];
  seq: number;
}

export type Action =
  | { type: "SET_VIEW"; view: View }
  | { type: "SET_ACCOUNT"; account: AccountKey }
  | {
      type: "SUBMIT_TICKET";
      // `time` is generated in the client handler (post-mount) and passed in so
      // the reducer stays pure and SSR never touches `new Date()`.
      payload: {
        title: string;
        desc: string;
        ticketType: TicketType;
        badge: BadgeColor;
        time: string;
      };
    }
  | { type: "MOVE_TICKET"; id: string; to: Status; time: string };

// Lazy-init from the server-seeded view (T2). Server and client both start
// from the same searchParams-derived value, so there's no mount-gate flash.
export function initBondState(initialView: View): BondState {
  return {
    view: initialView,
    currentAccount: "fieldstone",
    tickets: INITIAL_TICKETS,
    feed: INITIAL_FEED,
    seq: TICKET_SEQ_START,
  };
}

export function bondReducer(state: BondState, action: Action): BondState {
  switch (action.type) {
    case "SET_VIEW": {
      if (state.view === action.view) return state;
      return { ...state, view: action.view };
    }

    case "SET_ACCOUNT": {
      if (state.currentAccount === action.account) return state;
      return { ...state, currentAccount: action.account };
    }

    case "SUBMIT_TICKET": {
      const { title, desc, ticketType, badge, time } = action.payload;
      const id = `BND-${100 + state.seq}`;
      const ticket: Ticket = {
        id,
        title,
        desc,
        type: ticketType,
        badge,
        account: state.currentAccount,
        status: "triaging",
        time,
      };
      const msg: SlackMessage = {
        id: `f-${id}-new`,
        kind: "new",
        account: state.currentAccount,
        ticketId: id,
        title,
        time,
      };
      return {
        ...state,
        tickets: [ticket, ...state.tickets],
        feed: [msg, ...state.feed],
        seq: state.seq + 1,
      };
    }

    case "MOVE_TICKET": {
      const target = state.tickets.find((t) => t.id === action.id);
      if (!target || target.status === action.to) return state;
      const kind = action.to === "shipped" ? "shipped" : "progress";
      const msg: SlackMessage = {
        id: `f-${action.id}-${action.to}`,
        kind,
        account: target.account,
        ticketId: action.id,
        title: target.title,
        time: action.time,
      };
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.id ? { ...t, status: action.to } : t,
        ),
        feed: [msg, ...state.feed],
      };
    }

    default:
      return state;
  }
}
