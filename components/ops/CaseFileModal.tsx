"use client";

import { useCallback, useEffect, useRef } from "react";
import { ACCOUNTS } from "@/lib/data";
import type { AccountKey } from "@/lib/types";

// Focusable selector for the focus trap.
const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function CaseFileModal({
  accountKey,
  onClose,
}: {
  accountKey: AccountKey;
  onClose: () => void;
}) {
  const account = ACCOUNTS[accountKey];
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Autofocus the close button on open.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // ESC to close + trap focus within the modal while open.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const modal = modalRef.current;
      if (!modal) return;
      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => !el.hasAttribute("disabled"));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Backdrop click closes; clicks inside .modal do not bubble to close.
  const onBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  return (
    <div className="modal-backdrop" onClick={onBackdropClick}>
      <div
        className="modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Case file: ${account.name}`}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close case file"
          ref={closeRef}
        >
          ✕
        </button>
        <div className="eyebrow">Case file</div>
        <h2 style={{ fontSize: 22, marginBottom: 4 }}>{account.name}</h2>
        <div
          style={{
            fontSize: 13,
            color: "var(--color-ink-dim)",
            marginBottom: 20,
          }}
        >
          {account.co} · {account.stage} · Health {account.health}%
        </div>

        <div className="cf-row">
          <div className="cf-label">What they love</div>
          <div className="cf-text">{account.love}</div>
        </div>
        <div className="cf-row">
          <div className="cf-label">What&apos;s blocking them</div>
          <div className="cf-text">{account.blocking}</div>
        </div>
        <div className="cf-row">
          <div className="cf-label">What they&apos;ve asked for</div>
          <div className="cf-text">{account.asked}</div>
        </div>

        <div className="cf-row">
          <div className="cf-label">Have we shipped it?</div>
          {account.shipped.map(([label, done]) => (
            <div key={label} className={done ? "cf-check done" : "cf-check"}>
              <span className="box">{done ? "✓" : ""}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
