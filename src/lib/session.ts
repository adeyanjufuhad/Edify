// Study pages and the progress API ask for the current learner from here.
import { redirect } from "next/navigation";
import { requireLearner as requireProfile } from "@/lib/account";
import { hasPlan } from "@/lib/access";
export { getLearner, type Learner } from "@/lib/account";

// Any learner, with or without a plan. Pages that use this must check canOpenLesson() or hasPlan() themselves before
// showing anything that is paid for.
export const requireAnyLearner = requireProfile;

// A learner with a plan; anyone else goes to the plans page.
export async function requireLearner() {
  const learner = await requireProfile();
  if (!hasPlan(learner, "bronze")) redirect(`/billing?learner=${learner.id}`);
  return learner;
}
