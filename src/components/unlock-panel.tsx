import Link from "next/link";
import { PLANS, naira } from "@/data/plans";

// Shown to a learner without a plan, next to the free week of each subject.
export default function UnlockPanel({ learnerId }: { learnerId: string }) {
  return (
    <section className="panel unlock-panel" aria-labelledby="unlock-title">
      <div>
        <h2 id="unlock-title">The first week of every subject is free.</h2>
        <p>To open the other weeks, ask your parent to choose a plan. Plans start from {naira(PLANS[0].price)} for 105 days.</p>
      </div>
      <Link href={`/billing?learner=${learnerId}`} className="pill-outline small">See plans</Link>
    </section>
  );
}
