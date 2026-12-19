"use client";

import { useRef, useState } from "react";
import PreviewBoard, { type PreviewModel } from "./PreviewBoard";
import styles from "./page.module.css";

// The home's two rails as tabs, open weights first and selected by default
// (decided 2026-12-17/19, lib/openWeights.ts). Only the selected tab's board
// is mounted: one rail on screen at a time, at the row's own scale, as
// before the split.

export interface BoardGroup {
  id: string;
  label: string;
  models: PreviewModel[];
}

export default function BoardTabs({ groups }: { groups: BoardGroup[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // arrow keys move between tabs and select (WAI-ARIA tabs, automatic activation)
  const go = (i: number) => {
    const n = (i + groups.length) % groups.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const g = groups[active];
  return (
    <div className={styles.tabsBlock}>
      <div role="tablist" className={styles.tabs}>
        {groups.map((grp, i) => (
          <button
            key={grp.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${grp.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${grp.id}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(i + 1);
              else if (e.key === "ArrowLeft") go(i - 1);
              else if (e.key === "Home") go(0);
              else if (e.key === "End") go(groups.length - 1);
              else return;
              e.preventDefault();
            }}
          >
            {grp.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${g.id}`} aria-labelledby={`tab-${g.id}`}>
        <PreviewBoard key={g.id} models={g.models} />
      </div>
    </div>
  );
}
