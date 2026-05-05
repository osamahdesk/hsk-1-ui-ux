import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function shuffle(arr, seed = Date.now()) {
  const a = [...arr];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PROGRESS_KEY = "hsk-v1.progress";

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : { lessons: {}, learnedVocab: [], examScores: [] };
  } catch (_) {
    return { lessons: {}, learnedVocab: [], examScores: [] };
  }
}

export function saveProgress(p) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch (_) { /* ignore */ }
}

export function markLessonProgress(lessonId, status) {
  const p = loadProgress();
  p.lessons[lessonId] = { ...(p.lessons[lessonId] || {}), status, updatedAt: Date.now() };
  saveProgress(p);
  return p;
}

export function markVocabLearned(id) {
  const p = loadProgress();
  if (!p.learnedVocab.includes(id)) {
    p.learnedVocab.push(id);
    saveProgress(p);
  }
  return p;
}

export function unmarkVocabLearned(id) {
  const p = loadProgress();
  p.learnedVocab = p.learnedVocab.filter((v) => v !== id);
  saveProgress(p);
  return p;
}

export function pushExamScore(score) {
  const p = loadProgress();
  p.examScores.push({ score, at: Date.now() });
  saveProgress(p);
  return p;
}

export function resetProgress() {
  try { localStorage.removeItem(PROGRESS_KEY); } catch (_) { /* ignore */ }
}
