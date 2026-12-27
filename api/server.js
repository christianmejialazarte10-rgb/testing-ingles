import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import crypto from "crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");
const QUESTIONS_PATH = path.join(DATA_DIR, "questions.json");
const HISTORY_PATH = path.join(DATA_DIR, "history.json");

const app = express();
app.use(cors());
app.use(express.json());

function readJson(file, fallback) {
  try {
    if (!fs.existsSync(file)) return fallback;
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}
function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, 2), "utf8");
}

function loadQuestions() {
  const qs = readJson(QUESTIONS_PATH, []);
  return Array.isArray(qs) ? qs : [];
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function stableShuffledOptions(question) {
  // Shuffle options but keep ids stable; use a per-question random seed-like shuffle.
  return shuffle(question.options.map(o => ({ ...o })));
}

function sanitizeQuestionForClient(q) {
  return {
    id: q.id,
    level: q.level,
    type: q.type,
    prompt: q.prompt,
    context: q.context || null,
    // Include answer fields for immediate local feedback; /submit re-validates and stores history.
    correctOptionId: q.correctOptionId,
    explanationEs: q.explanationEs,
    fullSentenceEn: q.fullSentenceEn || null,
    fullSentenceEs: q.fullSentenceEs || null,
    options: stableShuffledOptions(q).map(o => ({ id: o.id, text: o.text, translationEs: o.translationEs })),
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/questions", (req, res) => {
  const { level, type } = req.query;
  let qs = loadQuestions();
  if (level) qs = qs.filter(q => q.level === level);
  if (type) qs = qs.filter(q => q.type === type);
  res.json({
    total: qs.length,
    items: qs.map(q => ({
      id: q.id, level: q.level, type: q.type, prompt: q.prompt,
      context: q.context || null,
      options: q.options,
      correctOptionId: q.correctOptionId,
      explanationEs: q.explanationEs,
      fullSentenceEn: q.fullSentenceEn || null,
      fullSentenceEs: q.fullSentenceEs || null,
    })),
  });
});

app.post("/api/exams/generate", (req, res) => {
  const { count = 20, level, type } = req.body || {};
  let qs = loadQuestions();
  if (level) qs = qs.filter(q => q.level === level);
  if (type) qs = qs.filter(q => q.type === type);
  const pool = shuffle(qs);
  const picked = pool.slice(0, Math.min(Number(count) || 20, pool.length));
  const exam = {
    examId: crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString("hex"),
    createdAt: new Date().toISOString(),
    count: picked.length,
    questions: picked.map(sanitizeQuestionForClient),
  };
  res.json(exam);
});

function computeStreak(history) {
  // streak = consecutive recent attempts with score >= 60%
  let streak = 0;
  for (const attempt of history) {
    const pct = attempt.total ? attempt.score / attempt.total : 0;
    if (pct >= 0.6) streak++;
    else break;
  }
  return streak;
}

app.post("/api/exams/submit", (req, res) => {
  const { examId, answers } = req.body || {};
  if (!Array.isArray(answers)) {
    return res.status(400).json({ error: "answers must be an array of {questionId, selectedOptionId}" });
  }
  const questions = loadQuestions();
  const byId = new Map(questions.map(q => [q.id, q]));
  const results = [];
  let score = 0;

  for (const ans of answers) {
    const q = byId.get(ans.questionId);
    if (!q) continue;
    const selected = ans.selectedOptionId ?? null;
    const correctOption = q.options.find(o => o.id === q.correctOptionId);
    const selectedOption = q.options.find(o => o.id === selected) || null;
    const isCorrect = selected === q.correctOptionId;
    if (isCorrect) score++;
    results.push({
      questionId: q.id,
      prompt: q.prompt,
      context: q.context || null,
      type: q.type,
      level: q.level,
      selectedOptionId: selected,
      selectedText: selectedOption ? selectedOption.text : null,
      selectedTranslationEs: selectedOption ? selectedOption.translationEs : null,
      correctOptionId: q.correctOptionId,
      correctText: correctOption ? correctOption.text : null,
      correctTranslationEs: correctOption ? correctOption.translationEs : null,
      fullSentenceEn: q.fullSentenceEn || null,
      fullSentenceEs: q.fullSentenceEs || null,
      isCorrect,
      explanationEs: q.explanationEs,
      options: q.options,
    });
  }

  const total = results.length;
  const attempt = {
    id: crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString("hex"),
    examId: examId || null,
    createdAt: new Date().toISOString(),
    score,
    total,
    percent: total ? Math.round((score / total) * 100) : 0,
    results,
  };

  const history = readJson(HISTORY_PATH, []);
  history.unshift(attempt);
  // keep last 50 attempts
  writeJson(HISTORY_PATH, history.slice(0, 50));

  const streak = computeStreak(history);
  res.json({ attempt, streak });
});

app.get("/api/history", (_req, res) => {
  const history = readJson(HISTORY_PATH, []);
  const streak = computeStreak(history);

  // collect failed questions (latest failure wins, unique by questionId)
  const failedMap = new Map();
  for (const attempt of history) {
    for (const r of (attempt.results || [])) {
      if (!r.isCorrect && !failedMap.has(r.questionId)) {
        failedMap.set(r.questionId, {
          questionId: r.questionId,
          prompt: r.prompt,
          context: r.context || null,
          type: r.type,
          level: r.level,
          correctOptionId: r.correctOptionId,
          correctText: r.correctText,
          correctTranslationEs: r.correctTranslationEs,
          explanationEs: r.explanationEs,
          fullSentenceEn: r.fullSentenceEn || null,
          fullSentenceEs: r.fullSentenceEs || null,
          options: r.options,
          lastMissedAt: attempt.createdAt,
        });
      }
    }
  }

  const summary = history.map(a => ({
    id: a.id,
    examId: a.examId,
    createdAt: a.createdAt,
    score: a.score,
    total: a.total,
    percent: a.percent,
  }));

  res.json({
    streak,
    attempts: summary,
    failedQuestions: Array.from(failedMap.values()).slice(0, 100),
    totalAttempts: history.length,
  });
});

// Serve built frontend if present (optional convenience)
const webDist = path.join(__dirname, "..", "web", "dist");
if (fs.existsSync(webDist)) {
  app.use(express.static(webDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(webDist, "index.html"));
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
