// Scoring for the "What does my business need?" quizzes (/work/what-your-business-needs/). Pure functions, shared by the islands and the tests.
//
// A picker is { options: string[], def: number|null, questions: [{ q, answers: [{ label, stop, w, why }] }] }
// where w maps an option's index to the weight that answer adds, and def is the option
// the chapter's "What works" line names. Answers are one index per question, or null.
// An optional hold list ([{ when: { question: answer }, why }]) names answer pairs that
// end the picker with their own reason, like a stop answer does.

/**
 * @param {{options: string[], def: number|null, questions: Array<{answers: Array<{stop: boolean, w: Record<string, number>, why: string}>}>}} picker
 * @param {Array<number|null>} answers
 */
export function scorePicker(picker, answers) {
  const chosen = picker.questions
    .map((question, i) => (answers[i] == null ? null : question.answers[answers[i]] ?? null))
    .filter((answer) => answer !== null);
  const base = { answered: chosen.length, stop: false, winner: picker.def, runnerUp: null, why: [], scores: picker.options.map(() => 0) };
  if (!chosen.length) return base;

  const stopped = chosen.find((answer) => answer.stop);
  if (stopped) return { ...base, stop: true, winner: null, why: stopped.why ? [stopped.why] : [] };
  const held = (picker.hold ?? []).find(({ when }) => Object.entries(when).every(([q, a]) => answers[Number(q)] === a));
  if (held) return { ...base, stop: true, hold: true, winner: null, why: [held.why] };

  const scores = base.scores.slice();
  for (const answer of chosen) for (const [index, weight] of Object.entries(answer.w)) scores[Number(index)] += weight;
  // An answer can rule an option out (answer.out): it can then neither win nor come second.
  const out = new Set(chosen.flatMap((answer) => answer.out ?? []));
  for (const index of out) scores[index] = 0;

  // Highest score first; a tie goes to the "What works" default, then to table order.
  const order = scores
    .map((score, index) => ({ score, index }))
    .filter(({ index }) => !out.has(index))
    .sort((x, y) => y.score - x.score || Number(y.index === picker.def) - Number(x.index === picker.def) || x.index - y.index);
  const winner = order[0].score > 0 || out.has(picker.def) ? order[0].index : picker.def;
  const next = order.find((entry) => entry.index !== winner && entry.score > 0);
  const runnerUp = next ? next.index : winner !== picker.def && !out.has(picker.def) ? picker.def : null;

  // The reasons: the chapter's own outcomes for the answers that favoured the winner
  // (strongest first), then outcomes that apply whatever the choice. A "Carry on if..."
  // line only says the picker continues, so it is never given as a reason.
  const reason = (answer) => answer.why && !/^Carry on\b/.test(answer.why);
  const forWinner = chosen
    .filter((answer) => reason(answer) && winner !== null && answer.w[winner] > 0)
    .sort((x, y) => y.w[winner] - x.w[winner]);
  const general = chosen.filter((answer) => reason(answer) && Object.keys(answer.w).length === 0);
  const why = [...new Set([...forWinner, ...general].map((answer) => answer.why))].slice(0, 2);
  return { answered: chosen.length, stop: false, winner, runnerUp, why, scores };
}
