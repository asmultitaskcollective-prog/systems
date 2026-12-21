import { QUIZ, CHAPTERS } from "./questions.mjs";
import { blankState, buildSteps, collectResults, questionNumber } from "./engine.mjs";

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
  function heading(value, context = "") {
    const group = text("div", "", "quiz-question");
    const title = text("h2", value);
    title.tabIndex = -1;
    if (context) {
      const contextLabel = text("p", context, "quiz-context");
      contextLabel.id = "quiz-question-context";
      title.setAttribute("aria-describedby", contextLabel.id);
      group.append(contextLabel);
    }
    group.append(title);
    root.append(group);
    if (scrollOnTransition) title.focus();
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
    root.append(text("p", "Match the questions to how your business works today. Get a recommendation and the reason behind it in each area. You can skip sections that aren't relevant and print or save the plan as a PDF."));
    root.append(text("p", "No sign-up. Your selections are saved in this browser for next time and are not sent to ASMC.", "quiz-small"));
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
    root.append(text("p", "Part " + (step.pi + 1) + " of " + QUIZ.phases.length + (step.kind === "phase" ? "" : " · " + phase.name), "quiz-meta"));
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
    const count = questionNumber(all, position);
    root.append(text("p", "Question " + count.n + " of " + count.of, "quiz-meta"));
    heading(item.q, profile ? "Your business at a glance" : chapter.label);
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
      if (i === previous) {
        button.setAttribute("data-selected", "");
        button.prepend(text("span", "Your previous answer: ", "quiz-selected"));
      }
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
    root.append(text("p", "Start where work stalls. Use these recommendations as a shortlist, not a reason to replace tools that already work. Check requirements and costs before choosing a product."));
    actions(action("Print or save as PDF", printResults, "btn btn-primary"), action("Back to last question", back), action("Clear saved progress", confirmClear));
    for (const group of collectResults(QUIZ, CHAPTERS, state)) {
      const section = text("section", "", "quiz-result");
      const title = text("h3", group.name + (group.skipped ? " · skipped" : ""));
      section.append(title, ...group.decisions.map(resultCard));
      root.append(section);
    }
    root.append(text("p", "If one handoff keeps getting stuck, tell ASMC where it happens and what you've already tried. Your quiz answers do not accompany that message.", "quiz-print-hide"));
    actions(link("Talk to ASMC (optional)", "/contact/"));
  }
  function render() {
    root.replaceChildren();
    root.classList.toggle("quiz-results", mode === "results");
    if (mode === "intro") intro();
    else if (mode === "play") play();
    else if (mode === "confirm") {
      heading("Clear your saved plan?");
      root.append(text("p", "This removes the answers stored in this browser. Nothing was sent or stored by ASMC."));
      actions(action("Clear this plan", clearSaved, "btn btn-primary"), action("Keep my plan", () => { mode = "results"; render(); }));
    } else results();
  }
  scrollOnTransition = false;
  render();
  scrollOnTransition = true;
}

const root = document.querySelector("[data-needs-quiz]");
if (root) mount(root);
