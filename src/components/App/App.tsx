import styles from "./App.module.css";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import type { Votes } from "@/types/votes";
import { useState } from "react";

export function App() {
  const [votes, setVotes] = useState<Votes>({ good: 0, neutral: 0, bad: 0 });

  return (
    <div className={styles.app}>
      <CafeInfo />
    </div>
  );
}
