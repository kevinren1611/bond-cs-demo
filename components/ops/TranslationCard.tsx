// The pinned centerpiece: a raw customer quote translated into a clean,
// prioritized engineering ticket. Static content — the single strongest proof
// point, so it sits directly under the board, above the Slack feed.
export function TranslationCard() {
  return (
    <div className="card-dark hexed">
      <div className="eyebrow on-dark">Pinned · feedback → engineering</div>
      <div className="translate-row">
        <div className="tr-box">
          <div className="tr-label">Raw customer quote</div>
          <div className="tr-quote">
            &quot;I keep missing the follow-up window because Bond doesn&apos;t
            tell me when a thread&apos;s gone cold, just that it exists.&quot;
          </div>
        </div>
        <div className="tr-arrow" aria-hidden>
          →
        </div>
        <div className="tr-box">
          <div className="tr-ticket-title">
            Add staleness threshold alert for open threads
          </div>
          <div className="tr-ticket-meta">
            <span
              className="badge badge-p1"
              style={{ marginBottom: 6, display: "inline-block" }}
            >
              P1
            </span>
            <br />
            Customer has the data, not the trigger.
            <br />
            Fix: configurable &quot;cold after N days&quot; flag in the daily
            digest.
          </div>
        </div>
      </div>
    </div>
  );
}
