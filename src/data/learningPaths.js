import { readingPath } from './learn/reading.js'
import { structurePath } from './learn/structure.js'
import { listeningPath } from './learn/listening.js'

export const learningPaths = [readingPath, listeningPath, structurePath]

export function getLearningPath(skillId) {
  return learningPaths.find(path => path.id === skillId) ?? null
}
