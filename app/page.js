import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.center}>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
          AI Superagent
        </h1>
        <p
          style={{
            maxWidth: "36rem",
            textAlign: "center",
            lineHeight: 1.6,
            marginBottom: "2rem",
            opacity: 0.9,
          }}
        >
          Next.js + Amazon Bedrock: multi-mode chat, knowledge-base uploads, and
          agent streaming. Portfolio project by{" "}
          <a
            href="https://github.com/anthonyjohn17"
            target="_blank"
            rel="noopener noreferrer"
          >
            John Anthony
          </a>
          .
        </p>
        <div className={styles.grid}>
          <Link href="/chat" className={styles.card}>
            <h2>
              Open chat <span>-&gt;</span>
            </h2>
            <p>God mode, knowledge base, and Bedrock Agent.</p>
          </Link>
          <a
            href="https://github.com/anthonyjohn17/ai-superagent"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>
              Source <span>-&gt;</span>
            </h2>
            <p>README, setup, and repository on GitHub.</p>
          </a>
        </div>
      </div>
    </main>
  );
}
