import styles from "./CafeInfo.module.css";

export function CafeInfo() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Sip Happens Café</h1>
      <p className={styles.description}>
        Please rate our service by selecting one of the options below.
      </p>
    </div>
  );
}

//  <button type="button" onClick={() => addVote("good")}>
//         Good:{votes.good}
//       </button>
//       <button type="button" onClick={() => addVote("neutral")}>
//         Neutral:{votes.neutral}
//       </button>
//       <button type="button" onClick={() => addVote("bad")}>
//         Bad:{votes.bad}
//       </button>
//       <button type="button" onClick={resetVotes} disabled={totalVotes === 0}>
//         Reset Votes
//       </button>
