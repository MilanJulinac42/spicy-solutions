"use client";

import { useEffect, useState } from "react";
import { FornoDemo, START_EVENT } from "./FornoDemo";
import { VoiceDemo } from "./VoiceDemo";

const TABS = [
  { id: "forno", label: "Poručite picu" },
  { id: "solvera", label: "Pitajte za cene" },
] as const;

/** Two live agents in one card. Switching unmounts the other one, which also ends its call. */
export function VoiceDemos() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("forno");

  // The hero button always means the ordering demo, whichever tab is open.
  useEffect(() => {
    if (tab === "forno") return;
    const back = () => {
      setTab("forno");
      setTimeout(() => window.dispatchEvent(new Event(START_EVENT)), 50);
    };
    window.addEventListener(START_EVENT, back);
    return () => window.removeEventListener(START_EVENT, back);
  }, [tab]);

  return (
    <div className="card-matte overflow-hidden rounded-3xl">
      <div role="tablist" aria-label="Izaberite demo" className="grid grid-cols-2 border-b border-border-default">
        {TABS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={`px-4 py-4 text-sm font-semibold transition-colors ${tab === x.id ? "bg-surface-tertiary text-foreground" : "text-foreground-muted hover:text-foreground"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      {tab === "forno" ? <FornoDemo /> : <VoiceDemo />}
    </div>
  );
}
