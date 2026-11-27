// Study planner data: weakness analysis, spaced review ("bank kesalahan"), target & daily plan.
import { supabase } from './supabase'
import { learningPaths } from '../data/learningPaths'
import { learningQuestions } from '../data/learningQuestions'
import { packageTypes, parsePackageQuestionId } from './testReview'

const DAY = 24 * 60 * 60 * 1000
// days until the next review once a question reaches box 1..4
const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14]
export const MASTERED_BOX = 4

export const skillLabels = { listening: 'Listening', structure: 'Structure', reading: 'Reading' }

// question id -> { question, skill, path, lesson, number }
export const questionIndex = new Map()
for (const path of learningPaths) {
  for (const lesson of path.lessons) {
    (learningQuestions[path.id]?.[lesson.id] ?? []).forEach((question, index) => {
      questionIndex.set(question.id, { question, skill: path.id, path, lesson, number: index + 1 })
    })
  }
}

export async function loadStudyData() {
  if (!supabase) return { user: null }
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { user: null }

  const [answers, progress, scores, reviews] = await Promise.all([
    supabase.from('user_learning_answers').select('question_id, is_correct, attempt_count, answered_at').eq('user_id', user.id),
    supabase.from('user_learning_progress').select('skill, lesson_id').eq('user_id', user.id),
    supabase.from('user_progress').select('test_type, latest_score, best_score, last_attempt_at').eq('user_id', user.id),
    supabase.from('user_review_items').select('question_id, box, due_at, last_correct, lapses').eq('user_id', user.id),
  ])

  const completed = {}
  for (const row of progress.data ?? []) (completed[row.skill] ??= []).push(row.lesson_id)

  return {
    user,
    answers: (answers.data ?? []).filter(row => questionIndex.has(row.question_id)),
    // answers from practice packages / Full Test, tagged with a question type
    pkgAnswers: (answers.data ?? []).map(row => ({ ...row, meta: parsePackageQuestionId(row.question_id) })).filter(row => row.meta),
    answersError: answers.error,
    completed,
    scores: Object.fromEntries((scores.data ?? []).map(row => [row.test_type, row])),
    // null means the review table is not migrated yet -> fall back to "latest answer was wrong"
    reviewItems: reviews.error ? null : (reviews.data ?? []).filter(row => questionIndex.has(row.question_id)),
  }
}

// ── Weakness analysis ────────────────────────────────────────────
export function lessonStats(answers = [], completed = {}, pkgAnswers = []) {
  const byId = new Map(answers.map(row => [row.question_id, row]))
  const pkgByType = {}
  for (const row of pkgAnswers) {
    const key = `${row.meta.skill}:${row.meta.type}`
    pkgByType[key] ??= { answered: 0, correct: 0 }
    pkgByType[key].answered += 1
    if (row.is_correct) pkgByType[key].correct += 1
  }
  const finish = item => ({
    ...item,
    accuracy: item.answered + item.pkgAnswered ? (item.correct + item.pkgCorrect) / (item.answered + item.pkgAnswered) : null,
    attempted: item.answered + item.pkgAnswered,
    right: item.correct + item.pkgCorrect,
  })

  return learningPaths.map(path => {
    const lessons = path.lessons.map(lesson => {
      const questions = learningQuestions[path.id]?.[lesson.id] ?? []
      const rows = questions.map(question => byId.get(question.id)).filter(Boolean)
      const pkg = pkgByType[`${path.id}:${lesson.id}`] ?? { answered: 0, correct: 0 }
      return finish({
        skill: path.id,
        lesson,
        to: `/learn/${path.id}/${lesson.id}${rows.length ? '?mode=practice' : ''}`,
        total: questions.length,
        answered: rows.length,
        correct: rows.filter(row => row.is_correct).length,
        pkgAnswered: pkg.answered,
        pkgCorrect: pkg.correct,
        done: (completed[path.id] ?? []).includes(lesson.id),
      })
    })
    // package question types that are not a single lesson (e.g. Listening Part A)
    const extras = Object.entries(packageTypes)
      .filter(([key, type]) => type.skill === path.id && pkgByType[`${path.id}:${key}`])
      .map(([key, type]) => finish({
        skill: path.id,
        lesson: { id: key, title: type.title },
        to: type.to,
        total: 0,
        answered: 0,
        correct: 0,
        pkgAnswered: pkgByType[`${path.id}:${key}`].answered,
        pkgCorrect: pkgByType[`${path.id}:${key}`].correct,
        done: false,
        fromPackages: true,
      }))
    const all = [...lessons, ...extras]
    const attempted = all.reduce((sum, item) => sum + item.attempted, 0)
    const right = all.reduce((sum, item) => sum + item.right, 0)
    return { path, lessons, extras, attempted, accuracy: attempted ? right / attempted : null }
  })
}

export function weakLessons(stats) {
  return stats
    .flatMap(skill => [...skill.lessons, ...skill.extras])
    .filter(item => item.attempted >= 3 && item.accuracy < 0.8)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted)
}

// ── Spaced review ───────────────────────────────────────────────
export function reviewQueue(data, now = Date.now()) {
  const { answers = [], reviewItems } = data
  const wrongIds = answers.filter(row => !row.is_correct).map(row => row.question_id)

  if (reviewItems === null || reviewItems === undefined) {
    const due = wrongIds.map(id => ({ question_id: id, box: 0, due_at: null }))
    return { due, upcoming: [], mastered: 0, tracked: due.length, legacy: true }
  }

  const tracked = new Map(reviewItems.map(item => [item.question_id, item]))
  // mistakes made before the review table existed still count as due
  for (const id of wrongIds) if (!tracked.has(id)) tracked.set(id, { question_id: id, box: 0, due_at: null })

  const items = [...tracked.values()]
  const due = items.filter(item => item.box < MASTERED_BOX && (!item.due_at || new Date(item.due_at).getTime() <= now))
  const upcoming = items
    .filter(item => item.box < MASTERED_BOX && item.due_at && new Date(item.due_at).getTime() > now)
    .sort((a, b) => new Date(a.due_at) - new Date(b.due_at))
  const mastered = items.filter(item => item.box >= MASTERED_BOX).length
  due.sort((a, b) => a.box - b.box)
  return { due, upcoming, mastered, tracked: items.length, legacy: false }
}

export function nextReviewState(item, isCorrect, now = Date.now()) {
  if (!isCorrect) {
    return { box: 0, due_at: new Date(now + 10 * 60 * 1000).toISOString(), last_correct: false, lapses: (item?.lapses ?? 0) + 1 }
  }
  const box = Math.min(MASTERED_BOX, (item?.box ?? 0) + 1)
  return { box, due_at: new Date(now + BOX_INTERVAL_DAYS[box] * DAY).toISOString(), last_correct: true, lapses: item?.lapses ?? 0 }
}

// Called when a learner gets a question wrong anywhere in the learning path.
export async function addMistake(questionId) {
  if (!supabase) return
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.user) return
  await supabase.from('user_review_items').upsert({
    user_id: session.user.id,
    question_id: questionId,
    box: 0,
    due_at: new Date().toISOString(),
    last_correct: false,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,question_id' })
}

export async function saveReview(userId, questionId, state) {
  if (!supabase) return { error: null }
  return supabase.from('user_review_items').upsert({
    user_id: userId,
    question_id: questionId,
    ...state,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,question_id' })
}

export function recordAnswer({ questionId, selectedOption, isCorrect }) {
  if (!supabase) return Promise.resolve({ data: null, error: null })
  return supabase.rpc('record_learning_answer', {
    p_question_id: questionId,
    p_selected_option: selectedOption,
    p_is_correct: isCorrect,
  })
}

// ── Target, score estimate & daily plan ─────────────────────────
export const targetOptions = [400, 450, 477, 500, 525, 550, 575, 600]

export function readTarget(user) {
  const target = user?.user_metadata?.study_target ?? {}
  return { score: Number(target.score) || null, examDate: target.examDate || '', dailyMinutes: Number(target.dailyMinutes) || 30 }
}

export async function saveTarget(target) {
  const { data, error } = await supabase.auth.updateUser({ data: { study_target: target } })
  return { user: data?.user ?? null, error }
}

export function estimateScore(scores = {}) {
  const full = scores.full_test
  if (full?.latest_score) return { value: full.latest_score, source: 'Full Test terakhir' }
  const parts = ['listening', 'structure', 'reading'].map(type => scores[type]?.latest_score)
  if (parts.every(Boolean)) return { value: Math.round(parts.reduce((a, b) => a + b, 0) * 10 / 3), source: 'gabungan skor per section' }
  return null
}

export function daysUntil(dateText, now = new Date()) {
  if (!dateText) return null
  const exam = new Date(`${dateText}T00:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((exam - today) / DAY)
}

function nextLesson(skill, completed) {
  const path = learningPaths.find(item => item.id === skill)
  return path?.lessons.find(lesson => !(completed[skill] ?? []).includes(lesson.id)) ?? null
}

/**
 * A short, concrete to-do list for today, built from what the learner actually did.
 * Each task: { id, kind, title, detail, to, minutes }
 */
export function buildDailyPlan(data, { stats, queue, target }) {
  const tasks = []
  const completed = data.completed ?? {}

  if (queue.due.length) {
    const count = Math.min(queue.due.length, 10)
    tasks.push({ id: 'review', kind: 'review', title: `Ulangi ${count} soal di Bank Kesalahan`, detail: 'Soal yang pernah salah, dijadwalkan ulang agar benar-benar nempel.', to: '/plan/review', minutes: count * 1.5 })
  }

  const weak = weakLessons(stats)[0]
  if (weak) {
    tasks.push({ id: `weak-${weak.lesson.id}`, kind: 'weak', title: `Perkuat: ${weak.lesson.title}`, detail: `${skillLabels[weak.skill]} · akurasi ${Math.round(weak.accuracy * 100)}% dari ${weak.attempted} soal. Baca ulang materinya lalu kerjakan latihannya lagi.`, to: weak.to.replace('?mode=practice', ''), minutes: 10 })
  }

  // new material from the skill with the least progress (or lowest accuracy)
  const ranked = [...stats].sort((a, b) => {
    const pa = (completed[a.path.id] ?? []).length / a.path.lessons.length
    const pb = (completed[b.path.id] ?? []).length / b.path.lessons.length
    return pa - pb || (a.accuracy ?? 1) - (b.accuracy ?? 1)
  })
  for (const skill of ranked) {
    const lesson = nextLesson(skill.path.id, completed)
    if (lesson && lesson.id !== weak?.lesson.id) {
      tasks.push({ id: `new-${lesson.id}`, kind: 'new', title: `Materi baru: ${lesson.title}`, detail: `${skill.path.label} · ${lesson.duration} + ${(learningQuestions[skill.path.id]?.[lesson.id] ?? []).length} soal latihan.`, to: `/learn/${skill.path.id}/${lesson.id}`, minutes: 15 })
      break
    }
  }

  const lastFull = data.scores?.full_test?.last_attempt_at
  const daysSinceFull = lastFull ? (Date.now() - new Date(lastFull).getTime()) / DAY : Infinity
  const daysLeft = daysUntil(target?.examDate)
  const wantsFullTest = daysSinceFull > 7 && (tasks.length < 2 || (daysLeft !== null && daysLeft <= 21))
  if (wantsFullTest) {
    tasks.push({ id: 'full-test', kind: 'test', title: lastFull ? 'Ukur progres dengan Full Test' : 'Ambil Full Test pertamamu', detail: lastFull ? 'Sudah lebih dari seminggu sejak Full Test terakhir. Cek apakah skormu naik.' : 'Satu simulasi lengkap memberi skor awal dan menunjukkan section yang perlu diprioritaskan.', to: '/full-test', minutes: 115 })
  }

  return tasks
}
