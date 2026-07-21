"use client";

import { useBond } from "@/components/store";
import { BADGE_CLASS, STATUS_META, TYPE_LABEL } from "@/lib/maps";

// The current account's tickets, with a live status pill that reflects Ops
// board moves — reads straight from shared state, so a "Mark shipped" in Ops
// shows here the moment you flip back.
export function RequestList() {
  const { state } = useBond();
  const mine = state.tickets.filter((t) => t.account === state.currentAccount);

  return (
    <div className="card-light">
      <div className="section-title">Your requests</div>
      <div className="section-sub">
        Live status — updates as Bond&apos;s team works on them.
      </div>

      {mine.length === 0 ? (
        <div className="empty-state">
          No requests yet — submit one above and watch it move.
        </div>
      ) : (
        <div>
          {mine.map((t) => {
            const status = STATUS_META[t.status];
            return (
              <div key={t.id} className="req-card">
                <div className="req-main">
                  <div className="req-title">{t.title}</div>
                  <div className="req-meta">
                    <span className={`badge ${BADGE_CLASS[t.badge]}`}>
                      {TYPE_LABEL[t.type]}
                    </span>{" "}
                    {t.id} · {t.time}
                  </div>
                </div>
                <span className={`status-pill ${status.pillClass}`}>
                  <span className="dot" aria-hidden />
                  {status.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
