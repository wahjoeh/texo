// Per-question results for practice packages and the Full Test:
// 1) kept in sessionStorage for the "Pembahasan" page,
// 2) saved to user_learning_answers (tagged with a question type) for the weakness analysis.
import { supabase } from './supabase'

const LETTERS = ['A', 'B', 'C', 'D']

// Question types that are not a single learning-path lesson.
export const packageTypes = {
  'part-a': { skill: 'listening', title: 'Part A · percakapan pendek', to: '/learn/listening/format-strategy' },
  'structure-blank': { skill: 'structure', title: 'Structure · melengkapi kalimat', to: '/learn/structure/sentence-patterns' },
}

/** Map a package question to a learning-path lesson id (or a packageTypes key). */
export function classifyQuestion(section, question) {
  if (section === 'listening') {
    const number = Number(question.id)
    if (number <= 30) return 'part-a'
    if (number <= 38) return 'part-b-conversations'
    return 'part-c-talks'
  }
  if (section === 'structure') return question.type === 'written' ? 'error-identification' : 'structure-blank'

  const text = String(question.question ?? '')
  if (/closest in meaning/i.test(text)) return 'vocabulary-context'
  if (/refers? to/i.test(text)) return 'reference'
  if (/\bNOT\b|\bEXCEPT\b/.test(text)) return 'not-except'
  if (/mainly (discuss|about|concerned)|main (point|idea|topic|purpose of the passage)|best title|primarily concerned/i.test(text)) return 'main-idea'
  if (/infer|impl(y|ied)|most likely|probably|suggests? that/i.test(text)) return 'inference'
  if (/why does the author|author.?s (purpose|attitude)|purpose of|organi[sz]ed|in order to|paragraph (following|preceding)|tone/i.test(text)) return 'author-purpose'
  return 'scanning-details'
}

// id format: pkg~<skill>~<packageId>~<questionId>~<type>
export function packageQuestionId(section, packageId, questionId, type) {
  return ['pkg', section, packageId, questionId, type].join('~')
}

export function parsePackageQuestionId(id) {
  const [prefix, skill, packageId, questionId, type] = String(id).split('~')
  if (prefix !== 'pkg' || !type) return null
  return { skill, packageId, questionId, type }
}

const storageKey = section => `texoReview:${section}`

export function loadSectionReview(section) {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey(section)) ?? 'null')
  }
  catch {
    return null
  }
}

/**
 * Call when a section is submitted.
 * items: [{ id, type?, question?, html?, options, answer, chosen, sectionId? }]
 */
export function finishSection(section, packageId, items, passages = []) {
  const tagged = items.map(item => ({ ...item, qtype: classifyQuestion(section, item) }))
  try {
    sessionStorage.setItem(storageKey(section), JSON.stringify({ section, packageId: String(packageId ?? ''), items: tagged, passages, savedAt: Date.now() }))
  }
  catch (error) {
    console.error('Unable to keep the answer review.', error)
  }
  recordPackageAnswers(section, packageId, tagged).catch(error => console.error('Unable to save package answers.', error))
}

async function recordPackageAnswers(section, packageId, items) {
  if (!supabase) return
  const rows = items
    .map(item => {
      const index = item.options?.indexOf(item.chosen)
      if (item.chosen === null || item.chosen === undefined || index < 0 || index > 3) return null
      return {
        p_question_id: packageQuestionId(section, packageId ?? '0', item.id, item.qtype),
        p_selected_option: LETTERS[index],
        p_is_correct: item.chosen === item.answer,
      }
    })
    .filter(Boolean)

  // a few requests at a time so a 140-question Full Test does not flood the API
  for (let start = 0; start < rows.length; start += 8) {
    await Promise.all(rows.slice(start, start + 8).map(args => supabase.rpc('record_learning_answer', args)))
  }
}
