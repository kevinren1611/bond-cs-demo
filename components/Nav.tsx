"use client";

import { useBond } from "./store";

// The signature control: one pill, two lenses. The reference's dead center
// "Support/Ops" text label was cut in design review — nav is now identity
// (left) + lens toggle (right), nothing competing between them.
export function Nav() {
  const { state, dispatch } = useBond();
  const { view } = state;

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden />
        <span className="brand-name">BOND</span>
      </div>

      <div className="toggle-pill" data-view={view} role="group" aria-label="Switch view">
        <span className="toggle-thumb" aria-hidden />
        <button
          type="button"
          className={view === "customer" ? "active" : ""}
          aria-pressed={view === "customer"}
          onClick={() => dispatch({ type: "SET_VIEW", view: "customer" })}
        >
          Customer
        </button>
        <button
          type="button"
          className={view === "ops" ? "active" : ""}
          aria-pressed={view === "ops"}
          onClick={() => dispatch({ type: "SET_VIEW", view: "ops" })}
        >
          Bond Ops
        </button>
      </div>
    </header>
  );
}
