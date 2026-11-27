// Bank soal Learning Path lokal.
// Semua konten ada di src/data/learn/*.js.
import { readingQuestions } from './learn/reading.js'
import { structureQuestions } from './learn/structure.js'
import { listeningQuestions } from './learn/listening.js'

export const learningQuestions = {
  reading: readingQuestions,
  listening: listeningQuestions,
  structure: structureQuestions,
}

export function getLearningQuestions(skill, lessonId) {
  return learningQuestions[skill]?.[lessonId] ?? []
}
