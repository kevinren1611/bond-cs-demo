"use client";

import { useBond } from "@/components/store";
import { ACCOUNTS, ACCOUNT_ORDER } from "@/lib/data";
import type { AccountKey } from "@/lib/types";
import { FaqSearch } from "./FaqSearch";
import { SubmitRequest } from "./SubmitRequest";
import { RequestList } from "./RequestList";
import { AboutCard } from "./AboutCard";

// Customer portal lens: search an answer or send a request straight to the
// team. The account picker sets currentAccount in shared state, which the Ops
// view reads to highlight the same account after a toggle.
export function CustomerView() {
  const { state, dispatch } = useBond();
  const account = ACCOUNTS[state.currentAccount];

  return (
    <section>
      <div className="customer-header">
        <div>
          <div className="eyebrow">Support</div>
          <h1 className="hero-title">How can we help?</h1>
          <p className="hero-sub">
            Search an answer, or send it straight to the team building Bond.
          </p>
        </div>

        <label className="account-select">
          <span className="avatar">{account.initial}</span>
          <select
            aria-label="Select account"
            value={state.currentAccount}
            onChange={(e) =>
              dispatch({
                type: "SET_ACCOUNT",
                account: e.target.value as AccountKey,
              })
            }
          >
            {ACCOUNT_ORDER.map((key) => (
              <option key={key} value={key}>
                {ACCOUNTS[key].name} — {ACCOUNTS[key].co}
              </option>
            ))}
          </select>
        </label>
      </div>

      <FaqSearch />
      <SubmitRequest />
      <RequestList />
      <AboutCard />
    </section>
  );
}
