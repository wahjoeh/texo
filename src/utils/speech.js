// Browser text-to-speech for listening practice (original scripts, no audio files).
// One playback at a time across the whole app.
import { ref } from 'vue'

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

// id of the player currently speaking (null when idle)
export const activePlayer = ref(null)

const FEMALE = /(female|woman|zira|aria|jenny|michelle|ana\b|ava|emma|libby|sonia|natasha|samantha|karen|moira|tessa|fiona|victoria|allison|susan|serena|kate|hazel|catherine|nicky|joanna|salli|kendra|kimberly|ivy|google us english$|google uk english female)/i
const MALE = /(\bmale|\bman\b|david|mark|guy|ryan|davis|andrew|brian|christopher|eric|roger|steffan|thomas|daniel|alex|fred|aaron|arthur|oliver|george|rishi|matthew|justin|joey|google uk english male)/i

let voicesPromise = null

function loadVoices() {
  if (!speechSupported) return Promise.resolve([])
  if (voicesPromise) return voicesPromise
  voicesPromise = new Promise(resolve => {
    const done = () => resolve(window.speechSynthesis.getVoices())
    const voices = window.speechSynthesis.getVoices()
    if (voices.length) return resolve(voices)
    window.speechSynthesis.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 1500)
  })
  return voicesPromise
}

function quality(voice) {
  let score = 0
  if (/natural|neural|online/i.test(voice.name)) score += 4
  if (/google/i.test(voice.name)) score += 3
  if (/en[-_]US/i.test(voice.lang)) score += 2
  else if (/en[-_](GB|CA|AU)/i.test(voice.lang)) score += 1
  if (voice.localService === false) score += 1
  return score
}

let cast = null

// Pick voices once: { woman, man, narrator }, each { voice, pitch }.
export async function getCast() {
  if (cast) return cast
  const english = (await loadVoices()).filter(voice => /^en/i.test(voice.lang)).sort((a, b) => quality(b) - quality(a))
  const female = english.filter(voice => FEMALE.test(voice.name) && !MALE.test(voice.name.replace(/female/i, '')))
  const male = english.filter(voice => MALE.test(voice.name) && !/female/i.test(voice.name))
  const fallback = english[0] ?? null
  const woman = female[0] ?? fallback
  const man = male[0] ?? fallback
  const narrator = female.find(voice => voice !== woman) ?? male.find(voice => voice !== man) ?? fallback
  cast = {
    woman: { voice: woman, pitch: woman === man ? 1.25 : 1 },
    man: { voice: man, pitch: woman === man ? 0.8 : 1 },
    narrator: { voice: narrator, pitch: narrator === woman || narrator === man ? 1.05 : 1 },
  }
  return cast
}

// Chrome cuts off long utterances, so speak sentence by sentence.
function chunks(text) {
  return String(text).match(/[^.!?]+[.!?]*["’”)]*\s*/g)?.map(part => part.trim()).filter(Boolean) ?? [String(text)]
}

let session = 0

export function stopSpeech() {
  session += 1
  activePlayer.value = null
  if (speechSupported) window.speechSynthesis.cancel()
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

function speakOne(text, part, rate, mySession) {
  return new Promise(resolve => {
    if (mySession !== session) return resolve()
    const utterance = new SpeechSynthesisUtterance(text)
    if (part.voice) {
      utterance.voice = part.voice
      utterance.lang = part.voice.lang
    }
    else utterance.lang = 'en-US'
    utterance.pitch = part.pitch
    utterance.rate = rate
    utterance.onend = resolve
    utterance.onerror = resolve
    window.speechSynthesis.speak(utterance)
  })
}

/**
 * Speak a script.
 * lines: [{ speaker: 'man'|'woman'|'narrator', text }]
 * onLine(index) is called as each line starts. Resolves true if it finished, false if stopped.
 */
export async function playScript(playerId, lines, { rate = 1, onLine } = {}) {
  if (!speechSupported) return false
  stopSpeech()
  const mySession = session
  activePlayer.value = playerId
  const voices = await getCast()
  for (let index = 0; index < lines.length; index += 1) {
    if (mySession !== session) return false
    const line = lines[index]
    const previous = lines[index - 1]
    if (previous) await wait(previous.speaker === line.speaker ? 250 : 550)
    if (mySession !== session) return false
    onLine?.(index)
    const part = voices[line.speaker] ?? voices.narrator
    for (const piece of chunks(line.text)) await speakOne(piece, part, rate, mySession)
  }
  if (mySession !== session) return false
  activePlayer.value = null
  return true
}
