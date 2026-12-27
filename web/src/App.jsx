import { useCallback, useEffect, useMemo, useState } from 'react'
import { BookOpen, History, RotateCcw, CheckCircle2, XCircle, ChevronRight, BarChart3, RefreshCw } from 'lucide-react'
import './App.css'
import localQuestions from './data/questions.json'

const LETTERS = ['A', 'B', 'C', 'D']
const HISTORY_KEY = 'english_practice_history_v1'

function pct(n, d) {
  if (!d) return 0
  return Math.round((n / d) * 100)
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return iso
  }
}

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function loadLocalHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 50)))
  } catch {
    // ignore storage errors
  }
}

function computeStreak(history) {
  let streak = 0
  for (const attempt of history) {
    const p = attempt.total ? attempt.score / attempt.total : 0
    if (p >= 0.6) streak++
    else break
  }
  return streak
}

function sanitizeQuestionForClient(q) {
  return {
    id: q.id,
    level: q.level,
    type: q.type,
    prompt: q.prompt,
    context: q.context || null,
    correctOptionId: q.correctOptionId,
    explanationEs: q.explanationEs,
    fullSentenceEn: q.fullSentenceEn || null,
    fullSentenceEs: q.fullSentenceEs || null,
    options: shuffle((q.options || []).map(o => ({ id: o.id, text: o.text, translationEs: o.translationEs }))),
  }
}

function buildHistoryPayload(historyList) {
  const history = Array.isArray(historyList) ? historyList : []
  const streak = computeStreak(history)
  const failedMap = new Map()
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
        })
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
  }))
  return {
    streak,
    attempts: summary,
    failedQuestions: Array.from(failedMap.values()).slice(0, 100),
    totalAttempts: history.length,
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { ...options, signal: controller.signal })
    return res
  } finally {
    clearTimeout(timer)
  }
}

function generateLocalExam(count = 20) {
  const pool = shuffle(Array.isArray(localQuestions) ? localQuestions : [])
  const picked = pool.slice(0, Math.min(Number(count) || 20, pool.length))
  return {
    examId: uid(),
    createdAt: new Date().toISOString(),
    count: picked.length,
    questions: picked.map(sanitizeQuestionForClient),
  }
}

function submitLocalExam({ examId, answers, questionBank }) {
  const byId = new Map((questionBank || []).map(q => [q.id, q]))
  const results = []
  let score = 0
  for (const ans of (answers || [])) {
    const q = byId.get(ans.questionId)
    if (!q) continue
    const selected = ans.selectedOptionId ?? null
    const correctOption = (q.options || []).find(o => o.id === q.correctOptionId)
    const selectedOption = (q.options || []).find(o => o.id === selected) || null
    const isCorrect = selected === q.correctOptionId
    if (isCorrect) score++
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
    })
  }
  const total = results.length
  const attempt = {
    id: uid(),
    examId: examId || null,
    createdAt: new Date().toISOString(),
    score,
    total,
    percent: total ? Math.round((score / total) * 100) : 0,
    results,
  }
  const history = loadLocalHistory()
  history.unshift(attempt)
  saveLocalHistory(history)
  return { attempt, streak: computeStreak(history), history: buildHistoryPayload(history) }
}

async function apiGetHistory() {
  try {
    const res = await fetchWithTimeout('/api/history', {}, 2000)
    if (!res.ok) throw new Error('bad status')
    return await res.json()
  } catch {
    return buildHistoryPayload(loadLocalHistory())
  }
}

async function apiGenerateExam(count = 20) {
  try {
    const res = await fetchWithTimeout('/api/exams/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count }),
    }, 2500)
    if (!res.ok) throw new Error('bad status')
    return await res.json()
  } catch {
    return generateLocalExam(count)
  }
}

async function apiSubmitExam(payload, questionBank) {
  try {
    const res = await fetchWithTimeout('/api/exams/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }, 2500)
    if (!res.ok) throw new Error('bad status')
    return await res.json()
  } catch {
    return submitLocalExam({ ...payload, questionBank })
  }
}

export default function App() {
  const [view, setView] = useState('exam') // exam | history
  const [exam, setExam] = useState(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({}) // questionId -> selectedOptionId
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState({ attempts: [], failedQuestions: [], streak: 0, totalAttempts: 0 })
  const [submitting, setSubmitting] = useState(false)
  const [submittedAttempt, setSubmittedAttempt] = useState(null)
  const [reviewMode, setReviewMode] = useState(false)

  const questions = exam?.questions || []
  const total = questions.length
  const current = questions[index] || null
  const selected = current ? answers[current.id] : null
  const answeredCount = useMemo(() => questions.filter(q => answers[q.id]).length, [questions, answers])
  const allAnswered = total > 0 && answeredCount === total

  const loadHistory = useCallback(async () => {
    const data = await apiGetHistory()
    setHistory(data)
  }, [])

  const startExam = useCallback(async (opts = {}) => {
    setLoading(true)
    setError('')
    setSubmittedAttempt(null)
    setReviewMode(!!opts.review)
    try {
      if (opts.review) {
        const h = await apiGetHistory()
        setHistory(h)
        const failed = (h.failedQuestions || []).slice(0, 20)
        if (failed.length === 0) {
          setError('No hay fallos para repasar. ¡Buen trabajo!')
          setExam(null)
          setAnswers({})
          setIndex(0)
          setLoading(false)
          return
        }
        const reviewExam = {
          examId: 'review-' + Date.now(),
          createdAt: new Date().toISOString(),
          count: failed.length,
          questions: failed.map(fq => ({
            id: fq.questionId,
            level: fq.level,
            type: fq.type,
            prompt: fq.prompt,
            context: fq.context || null,
            correctOptionId: fq.correctOptionId,
            explanationEs: fq.explanationEs,
            fullSentenceEn: fq.fullSentenceEn || null,
            fullSentenceEs: fq.fullSentenceEs || null,
            options: (fq.options || []).map(o => ({ id: o.id, text: o.text, translationEs: o.translationEs })),
          })),
        }
        setExam(reviewExam)
        setAnswers({})
        setIndex(0)
        setView('exam')
      } else {
        const data = await apiGenerateExam(20)
        setExam(data)
        setAnswers({})
        setIndex(0)
        setView('exam')
      }
    } catch (e) {
      setError(e.message || 'Error cargando el examen')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    startExam()
    loadHistory()
  }, [startExam, loadHistory])

  const handleSelect = useCallback((question, optionId) => {
    if (!question) return
    if (answers[question.id]) return // already answered
    setAnswers(prev => ({ ...prev, [question.id]: optionId }))
  }, [answers])

  const goNext = useCallback(() => {
    setIndex(i => Math.min(i + 1, total - 1))
  }, [total])

  const goPrev = useCallback(() => {
    setIndex(i => Math.max(i - 1, 0))
  }, [])

  const submitExam = useCallback(async () => {
    if (!exam || submitting || submittedAttempt) return
    setSubmitting(true)
    try {
      const payload = {
        examId: exam.examId,
        answers: questions.map(q => ({ questionId: q.id, selectedOptionId: answers[q.id] || null })),
      }
      const data = await apiSubmitExam(payload, localQuestions)
      setSubmittedAttempt(data.attempt)
      if (typeof data.streak === 'number') {
        setHistory(h => ({ ...h, streak: data.streak }))
      }
      await loadHistory()
    } catch (e) {
      setError('No se pudo guardar el intento. ' + (e.message || ''))
    } finally {
      setSubmitting(false)
    }
  }, [exam, submitting, submittedAttempt, questions, answers, loadHistory])

  // Auto-submit when all answered (only once) in normal mode
  useEffect(() => {
    if (allAnswered && !submittedAttempt && !submitting && !reviewMode && exam) {
      submitExam()
    }
  }, [allAnswered, submittedAttempt, submitting, reviewMode, exam, submitExam])

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target.tagName || '').toLowerCase()
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return
      if (view !== 'exam' || !current) return
      const key = e.key.toLowerCase()
      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 }
      if (map[key] !== undefined) {
        const opt = current.options[map[key]]
        if (opt) {
          e.preventDefault()
          handleSelect(current, opt.id)
        }
      } else if (key === 'enter' || key === 'arrowright') {
        e.preventDefault()
        if (index < total - 1) goNext()
      } else if (key === 'arrowleft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, current, handleSelect, index, total, goNext, goPrev])

  const score = useMemo(() => {
    let s = 0
    for (const q of questions) {
      if (answers[q.id] && answers[q.id] === q.correctOptionId) s++
    }
    return s
  }, [questions, answers])

  const currentCorrect = selected && current ? selected === current.correctOptionId : null
  const correctOption = current ? current.options.find(o => o.id === current.correctOptionId) : null
  const selectedOption = current ? current.options.find(o => o.id === selected) : null

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon"><BookOpen size={22} /></div>
          <div>
            <h1 className="brand-title">English Practice</h1>
            <p className="brand-sub">Práctica · {reviewMode ? 'Repaso de fallos' : 'Examen de 20 preguntas'}</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="streak" title="Racha de intentos con 60%+">
            <BarChart3 size={16} />
            <span>Racha: <strong>{history.streak || 0}</strong></span>
          </div>
          <button className="btn btn-primary" onClick={() => startExam()} disabled={loading}>
            <RotateCcw size={16} />
            <span>Nuevo examen</span>
          </button>
        </div>
      </header>

      <nav className="tabs">
        <button className={`tab ${view === 'exam' ? 'active' : ''}`} onClick={() => setView('exam')}>
          <BookOpen size={16} /> <span>Práctica</span>
        </button>
        <button className={`tab ${view === 'history' ? 'active' : ''}`} onClick={() => { setView('history'); loadHistory(); }}>
          <History size={16} /> <span>Historial</span>
        </button>
      </nav>

      <main className="main">
        {error && <div className="banner banner-error">{error}</div>}

        {view === 'exam' && (
          <div className="card exam-card">
            <div className="exam-top">
              <div className="progress-meta">
                <span className="progress-label">Pregunta {total ? index + 1 : 0} de {total || 20}</span>
                <span className="progress-score">Aciertos: {score}/{answeredCount}</span>
              </div>
              <div className="progress-bar" aria-label="Progreso">
                <div className="progress-fill" style={{ width: `${total ? ((index + (selected ? 1 : 0)) / total) * 100 : 0}%` }} />
              </div>
            </div>

            {loading && <div className="muted center-pad">Cargando preguntas...</div>}

            {!loading && !current && (
              <div className="empty">
                <p>No hay preguntas cargadas.</p>
                <button className="btn btn-primary" onClick={() => startExam()}><RefreshCw size={16} /> Generar examen</button>
              </div>
            )}

            {!loading && current && (
              <>
                <div className="question-meta">
                  <span className={`pill pill-${current.type}`}>{current.type === 'reading' ? 'Lectura' : 'Gramática'}</span>
                  <span className="pill pill-level">{current.level}</span>
                </div>

                {current.context && (
                  <div className="context-box">
                    <p className="context-label">Lee el texto</p>
                    <p className="context-text">{current.context}</p>
                  </div>
                )}

                <h2 className="prompt">{current.prompt}</h2>

                <div className="options">
                  {current.options.map((opt, i) => {
                    const isSelected = selected === opt.id
                    const isCorrectOpt = opt.id === current.correctOptionId
                    const showState = !!selected
                    let cls = 'option'
                    if (showState && isCorrectOpt) cls += ' correct'
                    if (showState && isSelected && !isCorrectOpt) cls += ' incorrect'
                    if (showState && !isSelected && !isCorrectOpt) cls += ' dim'
                    return (
                      <button
                        key={opt.id}
                        className={cls}
                        onClick={() => handleSelect(current, opt.id)}
                        disabled={!!selected}
                        aria-pressed={isSelected}
                      >
                        <span className="option-letter">{LETTERS[i]}</span>
                        <span className="option-text">{opt.text}</span>
                        {showState && isCorrectOpt && <CheckCircle2 size={18} className="opt-icon ok" />}
                        {showState && isSelected && !isCorrectOpt && <XCircle size={18} className="opt-icon bad" />}
                      </button>
                    )
                  })}
                </div>

                {selected && (
                  <div className={`feedback ${currentCorrect ? 'feedback-ok' : 'feedback-bad'}`}>
                    {currentCorrect ? (
                      <p className="feedback-title"><CheckCircle2 size={18} /> ¡Correcto!</p>
                    ) : (
                      <p className="feedback-title"><XCircle size={18} /> Incorrecto</p>
                    )}

                    {selectedOption && (
                      <p className="feedback-line">
                        <span className="muted">Tu respuesta:</span> <strong>{selectedOption.text}</strong>
                        <span className="translation"> — {selectedOption.translationEs}</span>
                      </p>
                    )}

                    {!currentCorrect && correctOption && (
                      <p className="feedback-line correct-answer">
                        <strong>Respuesta correcta:</strong> {correctOption.text} <span className="translation">— {correctOption.translationEs}</span>
                      </p>
                    )}

                    {(current.fullSentenceEn || current.fullSentenceEs) && (
                      <div className="sentence-block">
                        {current.fullSentenceEn && (
                          <p className="sentence-line">
                            <span className="sentence-label">Oración completa:</span>
                            <span className="sentence-en">{current.fullSentenceEn}</span>
                          </p>
                        )}
                        {current.fullSentenceEs && (
                          <p className="sentence-line">
                            <span className="sentence-label">Traducción al español:</span>
                            <span className="sentence-es">{current.fullSentenceEs}</span>
                          </p>
                        )}
                      </div>
                    )}

                    {current.explanationEs && <p className="explanation"><span className="explanation-label">Explicación:</span> {current.explanationEs}</p>}
                  </div>
                )}

                <div className="nav-row">
                  <button className="btn btn-ghost" onClick={goPrev} disabled={index === 0}>Anterior</button>
                  <div className="nav-right">
                    {index < total - 1 ? (
                      <button className="btn btn-primary" onClick={goNext}>
                        Siguiente <ChevronRight size={16} />
                      </button>
                    ) : (
                      <button className="btn btn-primary" onClick={() => { if (!submittedAttempt && !reviewMode) submitExam(); else setView('history'); }} disabled={submitting}>
                        {reviewMode ? 'Ver historial' : (submittedAttempt ? 'Ver historial' : (submitting ? 'Guardando...' : 'Finalizar'))}
                      </button>
                    )}
                  </div>
                </div>

                {allAnswered && (
                  <div className="result-summary">
                    <p className="result-title">Resultado: {score} / {total} ({pct(score, total)}%)</p>
                    <p className="muted">
                      {reviewMode
                        ? 'Repaso completado. Puedes generar un nuevo examen o seguir repasando fallos.'
                        : (submittedAttempt ? 'Intento guardado en el historial local.' : 'Guardando intento...')}
                    </p>
                    <div className="result-actions">
                      <button className="btn btn-primary" onClick={() => startExam()}><RotateCcw size={16} /> Nuevo examen</button>
                      <button className="btn btn-ghost" onClick={() => { setView('history'); loadHistory(); }}><History size={16} /> Ver historial</button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {view === 'history' && (
          <div className="card history-card">
            <div className="history-head">
              <div>
                <h2 className="section-title">Historial local</h2>
                <p className="muted">Intentos guardados en este navegador. Racha (intentos seguidos con 60%+): <strong>{history.streak || 0}</strong></p>
              </div>
              <button className="btn btn-primary" onClick={() => startExam({ review: true })}>
                <RefreshCw size={16} /> Repasar fallos
              </button>
            </div>

            <div className="history-stats">
              <div className="stat"><span className="stat-num">{history.totalAttempts || 0}</span><span className="stat-label">Intentos</span></div>
              <div className="stat"><span className="stat-num">{history.streak || 0}</span><span className="stat-label">Racha</span></div>
              <div className="stat"><span className="stat-num">{(history.failedQuestions || []).length}</span><span className="stat-label">Fallos para repasar</span></div>
            </div>

            <h3 className="sub-title">Intentos recientes</h3>
            {(!history.attempts || history.attempts.length === 0) ? (
              <p className="muted">Aún no hay intentos. Completa un examen para ver tu progreso.</p>
            ) : (
              <ul className="attempt-list">
                {history.attempts.slice(0, 10).map(a => (
                  <li key={a.id} className="attempt-item">
                    <div>
                      <p className="attempt-date">{formatDate(a.createdAt)}</p>
                      <p className="muted small">{a.examId === null || (a.examId || '').startsWith('review') ? 'Repaso' : 'Examen'}</p>
                    </div>
                    <div className={`attempt-score ${a.percent >= 60 ? 'good' : 'bad'}`}>
                      {a.score}/{a.total} <span className="attempt-pct">({a.percent}%)</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="sub-title">Preguntas falladas (para repasar)</h3>
            {(!history.failedQuestions || history.failedQuestions.length === 0) ? (
              <p className="muted">No tienes preguntas falladas pendientes. ¡Bien!</p>
            ) : (
              <ul className="failed-list">
                {history.failedQuestions.slice(0, 8).map(f => (
                  <li key={f.questionId} className="failed-item">
                    <p className="failed-prompt">{f.prompt}</p>
                    <p className="failed-answer"><span className="ok-label">Correcta:</span> {f.correctText} <span className="translation">— {f.correctTranslationEs}</span></p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>

      <footer className="footer" />
    </div>
  )
}