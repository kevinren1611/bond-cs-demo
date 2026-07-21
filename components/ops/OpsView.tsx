"use client";

import { useState } from "react";
import type { AccountKey } from "@/lib/types";
import { AccountsStrip } from "./AccountsStrip";
import { CaseFileModal } from "./CaseFileModal";
import { LinearBoard } from "./LinearBoard";
import { TranslationCard } from "./TranslationCard";
import { SlackFeed } from "./SlackFeed";

// Ops lens: accounts strip on the left, live queue on the right. Right column
// order is deliberate — board first, the pinned translation card as the
// centerpiece directly beneath it, then the Slack feed.
export function OpsView() {
  const [openAccount, setOpenAccount] = useState<AccountKey | null>(null);

  return (
    <section>
      <div className="eyebrow">Bond Ops · Customer Success</div>
      <h1 className="hero-title" style={{ marginBottom: 20 }}>
        Accounts &amp; live queue
      </h1>

      <div className="ops-grid">
        <AccountsStrip onOpen={setOpenAccount} />

        <div>
          <LinearBoard />
          <TranslationCard />
          <SlackFeed />
        </div>
      </div>

      {openAccount && (
        <CaseFileModal
          accountKey={openAccount}
          onClose={() => setOpenAccount(null)}
        />
      )}
    </section>
  );
}
