// ============================================
// orgGame.js
// RESPONSIBILITY: The "Get to know MicroPure" game (navigation/game.md). Loads facts the backend
// scraped from micropuregenomics.com (GET /api/micropure/game/facts), turns them into multiple-choice
// questions, plays them one at a time, then scores the game and lists what the player learned.
// Written with help from Claude (AI).
// ============================================
import { micropureAccountURI } from '../../api/config.js';
import { createElement, showStatus } from './mpDom.js';

export const QUESTION_COUNT = 8;

/** A copy of the list in random order. */
export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * One multiple-choice question: the right answer plus up to three different wrong ones taken from
 * the other facts of the same kind. null when there is no wrong answer to offer.
 */
function makeQuestion(prompt, answer, otherAnswers, fact, random) {
  const wrong = shuffle([...new Set(otherAnswers)].filter((value) => value !== answer), random).slice(0, 3);
  if (!wrong.length) return null;
  return { prompt, answer, options: shuffle([answer, ...wrong], random), fact };
}

/**
 * Questions about the team, the funding awards and the research papers. The three kinds take
 * turns, so one long list (the team) doesn't fill the whole game, then the order is shuffled.
 */
export function makeQuestions(facts, count = QUESTION_COUNT, random = Math.random) {
  const people = facts.people || [];
  const awards = facts.awards || [];
  const papers = facts.papers || [];
  const kinds = [
    people.map((person) => makeQuestion(
      `What is ${person.name}'s role at MicroPure?`, person.role, people.map((p) => p.role),
      `${person.name}'s role at MicroPure: ${person.role}.`, random)),
    awards.map((award) => makeQuestion(
      `How much was MicroPure's ${award.name} award (${award.year})?`, award.amount, awards.map((a) => a.amount),
      `In ${award.year}, MicroPure won the ${award.name} award: ${award.amount}.`, random)),
    papers.map((paper) => makeQuestion(
      `Which journal published "${paper.title}" (${paper.year})?`, paper.journal, papers.map((p) => p.journal),
      `"${paper.title}" was published in ${paper.journal} in ${paper.year}.`, random)),
  ].map((questions) => shuffle(questions.filter(Boolean), random));
  const picked = [];
  for (let turn = 0; picked.length < count && kinds.some((questions) => turn < questions.length); turn += 1) {
    kinds.forEach((questions) => {
      if (turn < questions.length && picked.length < count) picked.push(questions[turn]);
    });
  }
  return shuffle(picked, random);
}

/** The score, and the fact behind every question answered wrong, so the results can teach it. */
export function scoreGame(questions, picks) {
  let score = 0;
  const missed = [];
  for (let i = 0; i < questions.length; i += 1) {
    if (picks[i] === questions[i].answer) {
      score += 1;
    } else {
      missed.push(questions[i].fact);
    }
  }
  return { score, missed };
}

// ---------- The page (guarded so Node tests can import the functions above) ----------
const root = typeof document === 'undefined' ? null : document.querySelector('.mp-game');

if (root) {
  const status = document.getElementById('mp-game-status');
  const round = document.getElementById('mp-game-round');
  const progress = document.getElementById('mp-game-progress');
  const scoreLine = document.getElementById('mp-game-score');
  const question = document.getElementById('mp-game-question');
  const options = document.getElementById('mp-game-options');
  const feedback = document.getElementById('mp-game-feedback');
  const next = document.getElementById('mp-game-next');
  const results = document.getElementById('mp-game-results');
  const final = document.getElementById('mp-game-final');
  const learned = document.getElementById('mp-game-learned');
  const start = document.getElementById('mp-game-start');
  const source = document.getElementById('mp-game-source');

  let facts = null;
  let questions = [];
  let picks = [];

  const showQuestion = () => {
    const current = questions[picks.length];
    progress.textContent = `Question ${picks.length + 1} of ${questions.length}`;
    scoreLine.textContent = `Score: ${scoreGame(questions.slice(0, picks.length), picks).score}`;
    question.textContent = current.prompt;
    feedback.textContent = '';
    feedback.className = 'ocs__text';
    next.hidden = true;
    options.replaceChildren(...current.options.map((option) => {
      const button = createElement('button', 'ocs__btn mp-game__option', option);
      button.type = 'button';
      button.addEventListener('click', () => answer(option));
      return button;
    }));
    options.querySelector('button').focus({ preventScroll: true });
  };

  const answer = (option) => {
    const current = questions[picks.length];
    picks.push(option);
    options.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
      if (button.textContent === current.answer) button.classList.add('accent', 'fill');
      else if (button.textContent === option) button.dataset.state = 'wrong';
    });
    const right = option === current.answer;
    showStatus(feedback, `${right ? 'Correct!' : 'Not quite.'} ${current.fact}`, right ? 'success' : 'error');
    scoreLine.textContent = `Score: ${scoreGame(questions.slice(0, picks.length), picks).score}`;
    next.textContent = picks.length < questions.length ? 'Next question' : 'See my score';
    next.hidden = false;
    next.focus({ preventScroll: true });
  };

  const showResults = () => {
    const { score, missed } = scoreGame(questions, picks);
    round.hidden = true;
    results.hidden = false;
    final.textContent = `You got ${score} of ${questions.length} right.`;
    const lessons = missed.length ? missed : ['You knew everything. Play again for new questions.'];
    learned.replaceChildren(...lessons.map((fact) => createElement('li', '', fact)));
    start.hidden = false;
    start.focus({ preventScroll: true });
  };

  const play = () => {
    questions = makeQuestions(facts);
    picks = [];
    results.hidden = true;
    start.hidden = true;
    round.hidden = false;
    showQuestion();
  };

  next.addEventListener('click', () => (picks.length < questions.length ? showQuestion() : showResults()));
  start.addEventListener('click', play);

  const load = async () => {
    if (!micropureAccountURI) {
      showStatus(status, 'The game is coming soon.', 'pending');
      return;
    }
    try {
      const response = await fetch(`${micropureAccountURI}/api/micropure/game/facts`);
      const data = await response.json().catch(() => null);
      if (!response.ok || !data) throw new Error(data?.message || `Request failed (${response.status}).`);
      facts = data;
      if (makeQuestions(facts).length < 2) throw new Error('Not enough MicroPure facts were found to make a game.');
      const when = new Date(facts.scraped_at).toLocaleString();
      source.textContent = facts.stale
        ? `MicroPure's site could not be reached just now, so these questions use the copy read on ${when}.`
        : `Last read from micropuregenomics.com on ${when}.`;
      status.hidden = true;
      play();
    } catch (error) {
      showStatus(status, `Could not load the game: ${error.message} Please try again later.`, 'error');
    }
  };

  load();
}
