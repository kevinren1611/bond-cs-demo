"use client";

import { useBond } from "@/components/store";
import { ACCOUNTS } from "@/lib/data";
import { BADGE_CLASS, STATUS_META, STATUS_ORDER, TYPE_LABEL } from "@/lib/maps";
import type { Status, Ticket } from "@/lib/types";

// Timestamp is generated here (post-mount, in the click handler) and passed
// into MOVE_TICKET — the reducer stays pure and SSR never calls new Date().
function nowLabel(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function TicketActions({ ticket }: { ticket: Ticket }) {
  const { dispatch } = useBond();

  if (ticket.status === "triaging") {
    return (
      <div className="lin-actions">
        <button
          type="button"
          className="lin-btn"
          onClick={() =>
            dispatch({
              type: "MOVE_TICKET",
              id: ticket.id,
              to: "progress",
              time: nowLabel(),
            })
          }
        >
          Start work
        </button>
      </div>
    );
  }

  if (ticket.status === "progress") {
    return (
      <div className="lin-actions">
        <button
          type="button"
          className="lin-btn ship"
          onClick={() =>
            dispatch({
              type: "MOVE_TICKET",
              id: ticket.id,
              to: "shipped",
              time: nowLabel(),
            })
          }
        >
          Mark shipped
        </button>
      </div>
    );
  }

  return (
    <div className="lin-actions">
      <span className="lin-done">✓ Done</span>
    </div>
  );
}

function TicketCard({ ticket }: { ticket: Ticket }) {
  const account = ACCOUNTS[ticket.account];
  return (
    <div className="lin-card">
      <span
        className={`badge ${BADGE_CLASS[ticket.badge]}`}
        style={{ marginBottom: 9, display: "inline-block" }}
      >
        {TYPE_LABEL[ticket.type]}
      </span>
      <div className="lin-title">{ticket.title}</div>
      <div className="lin-acct">
        {account.name} — {account.co}
      </div>
      <TicketActions ticket={ticket} />
    </div>
  );
}

function BoardColumn({ status }: { status: Status }) {
  const { state } = useBond();
  const tickets = state.tickets.filter((t) => t.status === status);

  return (
    <div>
      <div className="col-head">
        <span>{STATUS_META[status].label}</span>
        <span className="col-count">{tickets.length}</span>
      </div>
      <div className="lin-col">
        {tickets.length === 0 ? (
          <div className="lin-empty">Nothing here yet.</div>
        ) : (
          tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))
        )}
      </div>
    </div>
  );
}

export function LinearBoard() {
  return (
    <div className="card-dark hexed">
      <div className="ops-cols">
        {STATUS_ORDER.map((status) => (
          <BoardColumn key={status} status={status} />
        ))}
      </div>
    </div>
  );
}
