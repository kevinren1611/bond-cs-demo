import { App } from "@/components/App";
import type { View } from "@/lib/types";

// T2: server-seed the initial lens from ?view= (supersedes the old mount-gate).
// searchParams is a Promise in Next 16 — await it, then validate at the
// boundary (it can be string | string[] | undefined) before trusting it.
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.view) ? params.view[0] : params.view;
  const initialView: View = raw === "ops" ? "ops" : "customer";

  return <App initialView={initialView} />;
}
