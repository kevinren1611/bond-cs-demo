"use client";

import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  bondReducer,
  initBondState,
  type Action,
  type BondState,
} from "@/lib/reducer";
import type { View } from "@/lib/types";

interface BondStore {
  state: BondState;
  dispatch: Dispatch<Action>;
}

const BondContext = createContext<BondStore | null>(null);

export function BondProvider({
  initialView,
  children,
}: {
  initialView: View;
  children: ReactNode;
}) {
  // Lazy init keyed off the server-seeded view (T2) — first client render
  // matches the server render exactly.
  const [state, dispatch] = useReducer(bondReducer, initialView, initBondState);
  return (
    <BondContext.Provider value={{ state, dispatch }}>
      {children}
    </BondContext.Provider>
  );
}

export function useBond(): BondStore {
  const ctx = useContext(BondContext);
  if (!ctx) {
    throw new Error("useBond must be used within a <BondProvider>");
  }
  return ctx;
}
