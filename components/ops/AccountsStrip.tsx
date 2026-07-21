"use client";

import { useBond } from "@/components/store";
import { ACCOUNTS, ACCOUNT_ORDER } from "@/lib/data";
import type { AccountKey } from "@/lib/types";

// The accounts column. Clicking a card opens its case file AND sets the current
// account, so the "You're here" highlight follows the same account you were
// looking at in the Customer view (the toggle carries context across lenses).
export function AccountsStrip({
  onOpen,
}: {
  onOpen: (key: AccountKey) => void;
}) {
  const { state, dispatch } = useBond();

  return (
    <div>
      {ACCOUNT_ORDER.map((key) => {
        const account = ACCOUNTS[key];
        const isCurrent = key === state.currentAccount;
        return (
          <button
            key={key}
            type="button"
            className={isCurrent ? "acct-card current" : "acct-card"}
            onClick={() => {
              dispatch({ type: "SET_ACCOUNT", account: key });
              onOpen(key);
            }}
          >
            <div className="acct-top">
              <span className="acct-name">{account.name}</span>
              {isCurrent && <span className="acct-here">You&apos;re here</span>}
            </div>
            <div className="acct-co">
              {account.co} · {account.stage}
            </div>
            <div className="health-track">
              <div
                className="health-fill"
                style={{ width: `${account.health}%` }}
              />
            </div>
            <div className="health-label">
              <span>Health</span>
              <span>{account.health}%</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
