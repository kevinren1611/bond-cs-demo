"use client";

import { BondProvider, useBond } from "./store";
import { Nav } from "./Nav";
import { CustomerView } from "./customer/CustomerView";
import { OpsView } from "./ops/OpsView";
import type { View } from "@/lib/types";

// Keyed on the active view so switching replays the .view-fade animation —
// the content transitions instead of hard-swapping under the sliding thumb.
function Views() {
  const { state } = useBond();
  return (
    <div className="view-fade" key={state.view}>
      {state.view === "customer" ? <CustomerView /> : <OpsView />}
    </div>
  );
}

export function App({ initialView }: { initialView: View }) {
  return (
    <BondProvider initialView={initialView}>
      <div className="app">
        <Nav />
        <Views />
      </div>
    </BondProvider>
  );
}
