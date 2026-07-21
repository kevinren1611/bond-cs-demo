"use client";

import { Fragment } from "react";
import { useBond } from "@/components/store";
import { ACCOUNTS } from "@/lib/data";
import { SLACK_ICON } from "@/lib/maps";
import type { SlackMessage } from "@/lib/types";

// Renders the message body per kind. Account name is bolded to match the
// reference copy. Returns a fragment so <b> stays inline in .slack-text.
function MessageText({ msg }: { msg: SlackMessage }) {
  const account = ACCOUNTS[msg.account];

  if (msg.kind === "new") {
    return (
      <Fragment>
        New request from <b>{account.name}</b> ({account.co}): &quot;{msg.title}
        &quot; — routed to Linear as {msg.ticketId}.
      </Fragment>
    );
  }

  if (msg.kind === "progress") {
    return (
      <Fragment>
        {msg.ticketId} moved to <b>In Progress</b> — {account.name} will see this
        update live.
      </Fragment>
    );
  }

  return (
    <Fragment>
      {msg.ticketId} shipped for <b>{account.name}</b> — case file updated.
    </Fragment>
  );
}

export function SlackFeed() {
  const { state } = useBond();

  return (
    <div className="card-dark hexed slack-panel">
      <div className="slack-head">
        <span className="slack-hash">#</span>
        <span className="slack-channel">customer-success</span>
      </div>
      <div className="slack-feed">
        {state.feed.map((msg) => (
          <div key={msg.id} className="slack-msg">
            <div className="slack-avatar" aria-hidden>
              {SLACK_ICON[msg.kind]}
            </div>
            <div className="slack-body">
              <span className="slack-name">Bond Bot</span>
              <span className="slack-time">{msg.time}</span>
              <div className="slack-text">
                <MessageText msg={msg} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
