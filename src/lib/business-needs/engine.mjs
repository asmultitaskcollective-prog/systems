// "What does my business need?": the phased quiz, as pure functions shared by the
// island and the tests. Scoring stays in decide-core.mjs (scorePicker); this file only
// decides which questions to ask, in which order, and how to present what comes back.
//
// State: { profile: Array<number|null>, picks: { [chapterId]: { q, a } }, skipped: string[] }
//   profile  answers to the four profile questions [where, sell, team, pay]
//   picks    the answer given to the one question asked for each decision
//   skipped  ids of phases the visitor skipped
import { scorePicker } from "./decide-core.mjs";
import { SCALE } from "./questions.mjs";

/** "small-mid" to "Small to mid-size"; null for no size. */
export const sizeLabel = (key) => (key && SCALE[key] ? SCALE[key].label : null);

/** The profile's team answer (0 just me, 1 two to ten, 2 ten to fifty) against an option's size. */
export function sizeWarning(team, size) {
  if (team == null || !size) return null;
  if (size === "large" && (team === 0 || team === 1)) return "Built for larger companies: more setup and admin than a team your size usually needs.";
  if (size === "solo" && team === 2) return "Built for solo and small teams: a team your size can outgrow it quickly.";
  return null;
}

export const blankState = (quiz) => ({ profile: quiz.profile.map(() => null), picks: {}, skipped: [] });

/** What the profile answers settle: decisions to leave until later, and pre-answers. */
export function profileEffects(quiz, profile) {
  const later = {};
  const set = {};
  for (const rule of quiz.rules) {
    const fits = Object.entries(rule.when).every(([q, list]) => profile[Number(q)] != null && list.includes(profile[Number(q)]));
    if (!fits) continue;
    Object.assign(later, rule.skip ?? {});
    for (const [id, answers] of Object.entries(rule.set ?? {})) set[id] = { ...(set[id] ?? {}), ...answers };
  }
  return { later, set };
}

/**
 * Profile effects plus shared questions (quiz.shared): a question two chapters both ask is
 * asked once, in the first chapter (quiz order) that still asks it, and its answer is
 * carried to the others by the answer's words. Until it is answered there, the others
 * count it as settled (null) so they never ask it themselves.
 */
export function effectsOf(quiz, chapters, state) {
  const fx = profileEffects(quiz, state.profile);
  const order = quiz.phases.flatMap((p) => p.ids);
  const skippedPhase = (id) => {
    const pi = quiz.phases.findIndex((p) => p.ids.includes(id));
    return pi > 0 && state.skipped.includes(quiz.phases[pi].id);
  };
  for (const group of quiz.shared ?? []) {
    const members = group
      .map(([id, q]) => ({ id, q, chapter: chapters.find((c) => c.id === id) }))
      .filter((m) => m.chapter)
      .sort((x, y) => order.indexOf(x.id) - order.indexOf(y.id));
    let source = null;
    let label = null;
    for (const m of members) {
      const preset = fx.set[m.id]?.[m.q];
      if (preset != null) { source = m; label = m.chapter.play[m.q].answers[preset]?.label ?? null; break; }
      if (fx.later[m.id] || skippedPhase(m.id) || askedQuestion(m.chapter, fx) !== m.q) continue;
      source = m;
      const pick = state.picks[m.id];
      label = pick && pick.q === m.q && pick.a != null ? m.chapter.play[m.q].answers[pick.a]?.label ?? null : null;
      break;
    }
    if (!source) continue;
    for (const m of members) {
      if (m === source) continue;
      const at = label === null ? -1 : m.chapter.play[m.q].answers.findIndex((a) => a.label === label);
      fx.set[m.id] = { ...(fx.set[m.id] ?? {}), [m.q]: at === -1 ? null : at };
    }
  }
  return fx;
}

/** The question the full quiz asks for a chapter: the first of its `ask` list not already settled. */
export function askedQuestion(chapter, effects) {
  const preset = effects.set[chapter.id] ?? {};
  return chapter.ask.find((q) => preset[q] === undefined) ?? null;
}

/** A chapter's full answer list: the profile's pre-answers plus the visitor's own pick. */
export function chapterAnswers(chapter, effects, pick) {
  const answers = chapter.picker.questions.map(() => null);
  for (const [q, a] of Object.entries(effects.set[chapter.id] ?? {})) if (a != null) answers[Number(q)] = a;
  const asked = askedQuestion(chapter, effects);
  if (pick && pick.q === asked && pick.a != null && pick.a < chapter.picker.questions[asked].answers.length) answers[asked] = pick.a;
  return answers;
}

const phasesFor = (quiz, only) => (only ? quiz.phases.filter((p) => only.includes(p.id)) : quiz.phases);

/**
 * The quiz as a list of screens. Phase cards come first in each phase; the profile
 * questions sit inside the first phase, before its decisions. A skipped phase keeps its
 * card (so Back can undo the skip) and loses its questions; phase one cannot be skipped.
 */
/** @param {any} quiz @param {any[]} chapters @param {any} state @param {string[] | null} [only] */
export function buildSteps(quiz, chapters, state, only = null) {
  const effects = effectsOf(quiz, chapters, state);
  const phases = phasesFor(quiz, only);
  const steps = [];
  phases.forEach((phase, pi) => {
    const decisions = phase.ids
      .map((id) => chapters.find((c) => c.id === id))
      .filter((c) => !effects.later[c.id])
      .map((c) => ({ id: c.id, q: askedQuestion(c, effects) }))
      .filter((d) => d.q !== null);
    const profileCount = pi === 0 ? quiz.profile.length : 0;
    steps.push({ kind: "phase", phase: phase.id, pi, count: profileCount + decisions.length, skippable: pi > 0 });
    if (pi === 0) quiz.profile.forEach((_, i) => steps.push({ kind: "profile", phase: phase.id, pi, i }));
    if (pi > 0 && state.skipped.includes(phase.id)) return;
    for (const d of decisions) steps.push({ kind: "decision", phase: phase.id, pi, id: d.id, q: d.q });
  });
  return steps;
}

/** "Question 3 of 31": the question screens only. */
export function questionNumber(steps, pos) {
  const questions = steps.filter((s) => s.kind !== "phase");
  const before = steps.slice(0, pos + 1).filter((s) => s.kind !== "phase").length;
  return { n: Math.max(1, before), of: questions.length };
}

/** The winner's share of all the weight the answers gave, as a whole percentage. */
export function matchShare(result) {
  if (result.stop || result.winner === null) return null;
  const total = result.scores.reduce((sum, s) => sum + Math.max(0, s), 0);
  if (total <= 0 || result.scores[result.winner] <= 0) return null;
  return Math.round((100 * result.scores[result.winner]) / total);
}

/**
 * One decision's result as the result screens and the PDF show it.
 * status: "match" (answers chose it), "rule" (the rule of thumb stands), "stop" (keep what
 * you have, or a hold), "later" (the profile leaves it until later), "skipped" (phase skipped)
 */
/**
 * Other options worth a look, nearest first: those beside the winner, then the runner-up,
 * then the usual choice, then the rest in table order. Each carries the option it sits near.
 */
export function alternativesFor(chapter, winner = null, runnerUp = null) {
  const list = chapter.alternatives ?? [];
  const rank = (near) => [winner, runnerUp, chapter.picker?.def].indexOf(near);
  const order = (alt) => (rank(alt.near) === -1 ? 3 : rank(alt.near));
  return list
    .map((alt, i) => ({ alt, i }))
    .sort((x, y) => order(x.alt) - order(y.alt) || x.i - y.i)
    .map(({ alt }) => ({ name: alt.name, fit: alt.fit, near: chapter.names?.[alt.near] ?? null, size: alt.size ?? null, strong: alt.strong ?? null }));
}

/**
 * team: the profile's team-size answer, or null when the quiz does not know it. It only
 * adds a size warning; it never changes which option wins.
 */
export function decisionResult(chapter, answers, { later = null, skipped = false, base = "", team = null } = {}) {
  const common = {
    id: chapter.id,
    label: chapter.label,
    title: chapter.h1,
    works: chapter.worksPlain ?? chapter.works,
    // The rule-of-thumb option's short name, for lists where a whole sentence is too long.
    usual: chapter.names[chapter.picker.def] ?? null,
    verify: chapter.verify,
    href: `${base}${chapter.id}/`,
    pro: chapter.pro,
    // 1: a kind of software; 2: a decision around the tools. The plan's software list holds part 1 only.
    part: chapter.part ?? 1,
    checks: (chapter.checks ?? []).slice(0, 3).map((c) => c.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1")),
    usualSize: chapter.picker.def == null ? null : chapter.sizes?.[chapter.picker.def] ?? null,
    usualStrong: chapter.picker.def == null ? null : chapter.strong?.[chapter.picker.def] ?? null,
  };
  if (later) return { ...common, status: "later", note: later, alternatives: alternativesFor(chapter) };
  if (skipped) return { ...common, status: "skipped", alternatives: alternativesFor(chapter) };
  const result = scorePicker(chapter.picker, answers);
  const name = (i) => (i === null || i === undefined ? null : chapter.names[i]);
  if (result.stop) return { ...common, status: "stop", hold: Boolean(result.hold), why: result.why.join(" "), alternatives: alternativesFor(chapter) };
  const pct = result.answered ? matchShare(result) : null;
  const size = (i) => (i === null || i === undefined ? null : chapter.sizes?.[i] ?? null);
  const strong = (i) => (i === null || i === undefined ? null : chapter.strong?.[i] ?? null);
  return {
    ...common,
    at: result.winner,
    size: size(result.winner),
    strong: strong(result.winner),
    warn: sizeWarning(team, size(result.winner)),
    runnerSize: size(result.runnerUp),
    runnerStrong: strong(result.runnerUp),
    runnerWarn: sizeWarning(team, size(result.runnerUp)),
    status: pct === null ? "rule" : "match",
    winner: name(result.winner),
    runnerUp: name(result.runnerUp),
    pct,
    fit: result.winner === null ? null : chapter.fit[result.winner],
    runnerFit: result.runnerUp === null ? null : chapter.fit[result.runnerUp],
    fitLabel: chapter.fitLabel,
    why: result.why.join(" "),
    alternatives: alternativesFor(chapter, result.winner, result.runnerUp),
  };
}

/** Every decision of the chosen phases, grouped by phase, for the results collection. */
/** @param {any} quiz @param {any[]} chapters @param {any} state @param {{ only?: string[] | null, base?: string }} [options] */
export function collectResults(quiz, chapters, state, { only = null, base = "" } = {}) {
  const effects = effectsOf(quiz, chapters, state);
  return phasesFor(quiz, only).map((phase, pi) => ({
    id: phase.id,
    name: phase.name,
    skipped: pi > 0 && state.skipped.includes(phase.id),
    decisions: phase.ids.map((id) => {
      const chapter = chapters.find((c) => c.id === id);
      return decisionResult(chapter, chapterAnswers(chapter, effects, state.picks[id]), {
        later: effects.later[id] ?? null,
        skipped: pi > 0 && state.skipped.includes(phase.id),
        base,
        team: state.profile[2] ?? null,
      });
    }),
  }));
}
