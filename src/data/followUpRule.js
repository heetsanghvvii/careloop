// The follow-up flag is a plain rule, not a model, on purpose: a practitioner
// must be able to see exactly why a client was flagged.
export const LOW_ADHERENCE_PERCENT = 60;
export const INACTIVE_DAYS = 3;

const DAY_MS = 24 * 60 * 60 * 1000;

// Returns the plain-language reasons a client is flagged. Empty means not flagged.
export function getFollowUpReasons(participant, now = Date.now()) {
  if (!participant || participant.archived || participant.enrollmentStatus !== 'active') return [];
  // Day 1 clients have not had a chance to complete anything yet.
  if ((participant.currentDay || 1) <= 1) return [];

  const reasons = [];
  if (participant.completionRate < LOW_ADHERENCE_PERCENT) {
    reasons.push(`Adherence is ${participant.completionRate}%, below ${LOW_ADHERENCE_PERCENT}%`);
  }
  if (participant.lastActivityDate) {
    const days = Math.floor((now - new Date(participant.lastActivityDate).getTime()) / DAY_MS);
    if (days >= INACTIVE_DAYS) reasons.push(`No check-in for ${days} days`);
  }
  return reasons;
}
