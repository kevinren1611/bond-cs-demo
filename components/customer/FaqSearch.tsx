"use client";

import { useMemo, useState } from "react";
import { FAQS } from "@/lib/data";

// Live-filtered help articles with accordion rows. Filtering matches the
// question, answer, and tag string (case-insensitive) — same behavior as the
// reference prototype.
export function FaqSearch() {
  const [query, setQuery] = useState("");
  const [openIndexes, setOpenIndexes] = useState<ReadonlySet<number>>(
    new Set(),
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS.map((faq, index) => ({ faq, index }));
    return FAQS.map((faq, index) => ({ faq, index })).filter(
      ({ faq }) =>
        faq.q.toLowerCase().includes(q) ||
        faq.a.toLowerCase().includes(q) ||
        faq.tags.includes(q),
    );
  }, [query]);

  const toggle = (index: number) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="card-light">
      <div className="search-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search help articles — try “urgent” or “privacy”"
          aria-label="Search help articles"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          No help articles match &quot;{query}&quot; — try submitting a request
          below.
        </div>
      ) : (
        <div>
          {filtered.map(({ faq, index }) => {
            const isOpen = openIndexes.has(index);
            return (
              <div
                key={faq.q}
                className={isOpen ? "faq-item open" : "faq-item"}
              >
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                >
                  {faq.q}
                  <span className="chev" aria-hidden>
                    ›
                  </span>
                </button>
                <div className="faq-a">{faq.a}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
