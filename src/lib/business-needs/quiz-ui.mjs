import { QUIZ, CHAPTERS } from "./questions.mjs";
import { blankState, buildSteps, collectResults } from "./engine.mjs";

import { SITE } from "../../data/site.ts";

const compact = (value, limit) => Array.from(String(value ?? "").replace(/\s+/g, " ").trim()).slice(0, limit).join("");

/** Use recommendation labels only, never answers, profile selections, or notes. */
export function consultationDraft(groups) {
  const subject = "Business systems consultation";
  const priorities = [];
  for (const group of groups) {
    if (group.skipped) continue;
    const decision = group.decisions.find((item) => item.status === "match" && item.winner);
    if (!decision) continue;
    priorities.push("- " + compact(decision.label, 55) + ": " + compact(decision.winner, 85));
    if (priorities.length === 3) break;
  }
  const url = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=";
  function bodyText() {
    return [
      "Hello ASMC,",
      "",
      "I'd like to discuss a business systems consultation.",
      ...(priorities.length ? ["", "My quiz shortlist:", ...priorities] : []),
      "",
      "The part of my workflow I'd like to improve:",
    ].join("\r\n");
  }
  while (priorities.length && (url + encodeURIComponent(bodyText())).length > 1250) priorities.pop();
  const body = bodyText();
  return { body, subject, href: url + encodeURIComponent(body), hasRecommendations: priorities.length > 0 };
}


/** Derive progress from the same conditional step list used to render the quiz. */
export function quizProgress(quiz, all, position, skipped, mode) {
  const step = mode === "play" ? all[position] : null;
  const currentPhase = step?.pi ?? null;
  const parts = quiz.phases.map((phase, i) => ({
    name: phase.name,
    current: currentPhase === i,
    skipped: skipped.includes(phase.id),
    done: mode === "results" || (currentPhase !== null && i < currentPhase),
  }));
  let question = null;
  if (step && step.kind !== "phase") {
    // The profile answers can change subsequent decisions. Show their fixed count
    // while they are being answered, then count only the questions in this section.
    const relevant = (candidate) => candidate.pi === step.pi &&
      (step.kind === "profile" ? candidate.kind === "profile" : candidate.kind !== "phase");
    const n = all.slice(0, position + 1).filter(relevant).length;
    const of = all.filter(relevant).length;
    question = { n, of, setup: step.kind === "profile" };
  }
  return { parts, question };
}

const storageKey = "asmc:business-needs:v1";
const safeLocal = {
  read() { try { return JSON.parse(localStorage.getItem(storageKey) ?? "null"); } catch { return null; } },
  write(record) { try { localStorage.setItem(storageKey, JSON.stringify(record)); } catch { /* still works in memory */ } },
  clear() { try { localStorage.removeItem(storageKey); } catch { /* still works in memory */ } },
};

function mount(root) {
  let state = blankState(QUIZ);
  let position = 0;
  let mode = "intro";
  let saved = safeLocal.read();
  let scrollOnTransition = true;

  function steps() { return buildSteps(QUIZ, CHAPTERS, state); }
  function keep() {
    saved = { state: structuredClone(state), position, done: mode === "results" };
    safeLocal.write(saved);
  }
  function text(tag, value, css = "") {
    const node = document.createElement(tag);
    if (css) node.className = css;
    node.textContent = value;
    return node;
  }
  function action(label, fn, css = "btn btn-outline") {
    const button = text("button", label, css);
    button.type = "button";
    button.addEventListener("click", fn);
    return button;
  }
  function link(label, url) {
    const anchor = text("a", label, "btn btn-outline");
    anchor.href = url;
    return anchor;
  }
  function actions(...children) {
    const row = text("div", "", "quiz-actions");
    row.append(...children);
    root.append(row);
  }
  function heading(value, context = "", progress = "") {
    const group = text("div", "", progress ? "quiz-question quiz-question-focus" : "quiz-question");
    const title = text("h2", value);
    title.tabIndex = -1;
    if (context) {
      const contextLabel = text("p", context, "quiz-context");
      contextLabel.id = "quiz-question-context";
      title.setAttribute("aria-describedby", contextLabel.id);
      group.append(contextLabel);
    }
    if (progress) {
      const meta = text("p", progress, "quiz-meta");
      meta.id = "quiz-question-progress";
      title.setAttribute("aria-describedby", context ? "quiz-question-context quiz-question-progress" : meta.id);
      if (context) {
        const lead = text("div", "", "quiz-question-lead");
        lead.append(group.firstChild, meta);
        group.append(lead);
      } else {
        group.append(meta);
      }
    }
    group.append(title);
    root.append(group);
    if (scrollOnTransition) title.focus();
  }
  function progressMap(parts, overview = false) {
    const region = text("div", "", "quiz-route quiz-print-hide");
    region.append(text("p", overview ? "Your six-part plan" : "Quiz progress", "quiz-route-label"));
    const list = text("ol", "", "quiz-route-list");
    list.setAttribute("role", "list");
    list.setAttribute("aria-label", "Six parts of the business systems quiz");
    parts.forEach((part, i) => {
      const item = text("li", "", "quiz-route-part");
      const status = part.current ? "current" : part.skipped ? "skipped" : part.done ? "complete" : "upcoming";
      const marker = text("span", status === "complete" ? "✓" : status === "skipped" ? "–" : String(i + 1), "quiz-route-marker");
      marker.setAttribute("aria-hidden", "true");
      item.dataset.progress = status;
      if (part.current) item.setAttribute("aria-current", "step");
      const statusText = { current: part.skipped ? "Current · skipped" : "Current", skipped: "Skipped", complete: "Complete", upcoming: "Upcoming" }[status];
      const label = text("span", "", "quiz-route-copy");
      label.append(text("span", part.name, "quiz-route-name"));
      if (!overview) label.append(text("span", statusText, "quiz-route-status"));
      item.append(marker, label);
      list.append(item);
    });
    region.append(list);
    root.append(region);
  }
  function start() {
    state = blankState(QUIZ);
    position = 0;
    mode = "play";
    keep();
    render();
  }
  function restore() {
    if (!Array.isArray(saved?.state?.profile) || saved.state.profile.length !== QUIZ.profile.length) { start(); return; }
    const record = saved;
    state = blankState(QUIZ);
    state.profile = record.state.profile.map((answer, i) => Number.isInteger(answer) && answer >= 0 && answer < QUIZ.profile[i].answers.length ? answer : null);
    state.skipped = (Array.isArray(record.state.skipped) ? record.state.skipped : []).filter((id) => QUIZ.phases.slice(1).some((phase) => phase.id === id));
    for (const chapter of CHAPTERS) {
      const pick = record.state.picks?.[chapter.id];
      if (Number.isInteger(pick?.q) && Number.isInteger(pick?.a) && chapter.play[pick.q]?.answers[pick.a]) state.picks[chapter.id] = pick;
    }
    position = Math.max(0, Math.min(Number.isInteger(record.position) ? record.position : 0, steps().length - 1));
    mode = record.done ? "results" : "play";
    render();
  }
  function intro() {
    heading("Build your systems plan");
    root.append(text("p", "Answer one question at a time. Skip what doesn't apply, then save your recommendations as a plan."));
    progressMap(quizProgress(QUIZ, [], 0, [], "intro").parts, true);
    root.append(text("p", "No sign-up. Your selections are saved in this browser. The quiz does not send them to ASMC.", "quiz-small"));
    if (saved) {
      actions(action(saved.done ? "View saved plan" : "Resume quiz", restore, "btn btn-primary"), action("Clear saved progress", clearSaved));
    } else {
      actions(action("Start quiz", start, "btn btn-primary"));
    }
  }
  function next() {
    if (position + 1 >= steps().length) mode = "results";
    else position += 1;
    keep();
    render();
  }
  function back() {
    if (mode === "results") mode = "play";
    else if (position === 0) { mode = "intro"; render(); return; }
    else position -= 1;
    keep();
    render();
  }
  function clearSaved() {
    safeLocal.clear();
    saved = null;
    state = blankState(QUIZ);
    position = 0;
    mode = "intro";
    render();
  }
  function confirmClear() {
    mode = "confirm";
    render();
  }
  function play() {
    const all = steps();
    const step = all[position];
    const phase = QUIZ.phases[step.pi];
    const progress = quizProgress(QUIZ, all, position, state.skipped, mode);
    progressMap(progress.parts);
    if (step.kind === "phase") {
      heading(phase.name);
      root.append(text("p", phase.blurb));
      const go = action("Continue", () => {
        state.skipped = state.skipped.filter((id) => id !== phase.id);
        next();
      }, "btn btn-primary");
      const controls = [go, action("Back", back)];
      if (step.skippable) controls.push(action("Skip this section", () => {
        if (!state.skipped.includes(phase.id)) state.skipped.push(phase.id);
        next();
      }));
      actions(...controls);
      return;
    }
    const profile = step.kind === "profile";
    const chapter = profile ? undefined : CHAPTERS.find((c) => c.id === step.id);
    const item = profile ? QUIZ.profile[step.i] : chapter.play[step.q];
    const previous = profile ? state.profile[step.i] : (state.picks[step.id]?.q === step.q ? state.picks[step.id]?.a : null);
    const count = progress.question;
    const positionLabel = count
      ? (count.setup ? "Setup question " : "Question ") + count.n + " of " + count.of + " in " + phase.name
      : "";
    heading(item.q, profile ? "Your business at a glance" : chapter.label, positionLabel);
    const list = text("ul", "", "quiz-answers");
    item.answers.forEach((option, i) => {
      const li = text("li", "");
      const button = action(option.label, () => {
        if (profile) {
          if (state.profile[step.i] !== null && state.profile[step.i] !== i) {
            state.picks = {};
            state.skipped = [];
          }
          state.profile[step.i] = i;
        } else {
          state.picks[step.id] = { q: step.q, a: i };
        }
        next();
      }, "quiz-answer");
      const marker = text("span", String.fromCharCode(65 + i), "quiz-choice-mark");
      marker.setAttribute("aria-hidden", "true");
      const copy = text("span", option.label, "quiz-choice-copy");
      if (i === previous) {
        button.setAttribute("data-selected", "");
        copy.prepend(text("span", "Previous answer: ", "quiz-selected"));
      }
      button.replaceChildren(marker, copy);
      li.append(button);
      list.append(li);
    });
    root.append(list);
    actions(action("Back", back));
  }
  function resultCard(decision) {
    const detail = text("details", "");
    const label = decision.status === "skipped" ? "Not assessed" :
      decision.status === "later" ? "Revisit later" : decision.status === "stop" ? (decision.hold ? "Wait before choosing" : "Keep or check what you have") : decision.winner ?? decision.usual ?? "Use the starting point";
    const summary = text("summary", "");
    summary.append(text("b", decision.label), document.createTextNode(" — " + label));
    detail.append(summary);
    if (decision.status === "skipped") {
      detail.append(text("p", "You skipped this section. This starting point is general advice, not a recommendation based on your answers."));
    }
    if (decision.status === "match" || decision.status === "stop") detail.open = true;
    if (decision.note) detail.append(text("p", decision.note));
    if (decision.why || decision.fit) detail.append(text("p", "Why: " + (decision.why || decision.fit)));
    if (decision.works && decision.works !== decision.why) detail.append(text("p", "Starting point: " + decision.works));
    if (decision.warn) detail.append(text("p", decision.warn));
    if (decision.verify && !["skipped", "later"].includes(decision.status)) detail.append(text("p", "Before you commit: " + decision.verify));
    return detail;
  }
  function printResults() {
    const collapsed = [...root.querySelectorAll("details:not([open])")];
    collapsed.forEach((d) => { d.open = true; });
    window.addEventListener("afterprint", () => collapsed.forEach((d) => { d.open = false; }), { once: true });
    window.print();
  }
  function results() {
    heading("Your ASMC business systems plan");
    progressMap(quizProgress(QUIZ, [], 0, state.skipped, mode).parts);
    root.append(text("p", "Start where work stalls. Use these recommendations as a shortlist, not a reason to replace tools that already work. Check requirements and costs before choosing a product."));
    actions(action("Print or save as PDF", printResults, "btn btn-primary"), link("Discuss your plan", "#quiz-consultation"), action("Back to last question", back), action("Clear saved progress", confirmClear));
    const groups = collectResults(QUIZ, CHAPTERS, state);
    for (const group of groups) {
      const section = text("section", "", "quiz-result");
      const title = text("h3", group.name + (group.skipped ? " · skipped" : ""));
      section.append(title, ...group.decisions.map(resultCard));
      root.append(section);
    }
    const draft = consultationDraft(groups);
    const panel = text("section", "", "quiz-result quiz-print-hide");
    panel.id = "quiz-consultation";
    const preview = text("textarea", "");
    preview.id = "quiz-email-preview";
    preview.readOnly = true;
    preview.rows = 8;
    preview.value = draft.body.replace(/\r\n/g, "\n");
    const label = text("label", "Email body preview");
    label.htmlFor = preview.id;
    const controls = text("div", "", "quiz-actions");
    const status = text("p", "", "quiz-small");
    status.setAttribute("role", "status");
    controls.append(
      link("Open email draft", draft.href),
      action("Copy email text", async () => {
        try {
          await navigator.clipboard.writeText(draft.body);
          status.textContent = "Email text copied.";
        } catch {
          preview.select();
          status.textContent = "Email text selected. Use your copy shortcut.";
        }
      }),
      action("Save full plan as PDF", printResults),
      link("Go to the contact page", "/contact/")
    );
    panel.append(
      text("h3", "Discuss your plan with ASMC"),
      text("p", draft.hasRecommendations
        ? "The draft includes the shortlist shown below, not your individual answers or profile details. Review or edit it in your email app before you send."
        : "There are no scored recommendations to share. Review or edit the consultation request in your email app before you send."),
      text("p", "Subject: " + draft.subject, "quiz-small"),
      label, preview, controls,
      text("p", "To share the full plan, save it as a PDF and attach it to your email.", "quiz-small"),
      status,
    );
    root.append(panel);
  }
  function render() {
    root.replaceChildren();
    root.classList.toggle("quiz-results", mode === "results");
    if (mode === "intro") intro();
    else if (mode === "play") play();
    else if (mode === "confirm") {
      heading("Clear your saved plan?");
      root.append(text("p", "This removes the answers stored in this browser. It does not affect any email you chose to send."));
      actions(action("Clear this plan", clearSaved, "btn btn-primary"), action("Keep my plan", () => { mode = "results"; render(); }));
    } else results();
  }
  scrollOnTransition = false;
  render();
  scrollOnTransition = true;
}

const root = typeof document === "undefined" ? null : document.querySelector("[data-needs-quiz]");
if (root) mount(root);
