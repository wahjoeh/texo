<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { activePlayer, playScript, speechSupported, stopSpeech } from '../utils/speech'

const props = defineProps({
  lines: { type: Array, required: true },
  // narrator text spoken before / after the script
  intro: { type: String, default: '' },
  question: { type: String, default: '' },
  label: { type: String, default: 'Putar audio' },
  // whether the learner may open the transcript (e.g. after answering)
  transcriptUnlocked: { type: Boolean, default: false },
  compact: { type: Boolean, default: false },
  noTranscript: { type: Boolean, default: false },
})

const id = `lp-${Math.random().toString(36).slice(2)}`
const plays = ref(0)
const currentLine = ref(-1)
const slow = ref(false)
const transcriptOpen = ref(false)

const isPlaying = computed(() => activePlayer.value === id)
const script = computed(() => [
  ...(props.intro ? [{ speaker: 'narrator', text: props.intro }] : []),
  ...props.lines,
  ...(props.question ? [{ speaker: 'narrator', text: props.question }] : []),
])
const offset = computed(() => (props.intro ? 1 : 0))
const speakerNow = computed(() => {
  const line = script.value[currentLine.value]
  if (!line) return ''
  return { man: 'Pria berbicara', woman: 'Wanita berbicara', narrator: 'Narator' }[line.speaker] ?? ''
})
const canSeeTranscript = computed(() => props.transcriptUnlocked || !speechSupported)

watch(() => props.lines, () => {
  if (isPlaying.value) stopSpeech()
  plays.value = 0
  transcriptOpen.value = false
})
watch(canSeeTranscript, value => { if (!value) transcriptOpen.value = false })
watch(isPlaying, value => { if (!value) currentLine.value = -1 })

async function toggle() {
  if (isPlaying.value) {
    stopSpeech()
    return
  }
  plays.value += 1
  await playScript(id, script.value, {
    rate: slow.value ? 0.8 : 0.95,
    onLine: index => { currentLine.value = index },
  })
}

onBeforeUnmount(() => { if (isPlaying.value) stopSpeech() })

const speakerTag = speaker => ({ man: 'M', woman: 'W' })[speaker] ?? 'N'
</script>

<template>
  <div class="lp" :class="{ 'lp-compact': compact, 'lp-playing': isPlaying }">
    <div class="lp-controls">
      <button v-if="speechSupported" type="button" class="lp-play" :aria-label="isPlaying ? 'Hentikan audio' : label" @click="toggle">
        <span class="lp-play-icon" aria-hidden="true">
          <svg v-if="!isPlaying" viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" /></svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" /></svg>
        </span>
        <span>{{ isPlaying ? 'Stop' : plays ? 'Putar ulang' : label }}</span>
      </button>
      <div class="lp-status">
        <span v-if="isPlaying" class="lp-wave" aria-hidden="true"><i /><i /><i /><i /></span>
        <span>{{ isPlaying ? speakerNow : !speechSupported ? 'Browser ini tidak mendukung audio — baca transkripnya.' : plays ? `Sudah diputar ${plays}×` : 'Di tes asli, audio hanya diputar sekali.' }}</span>
      </div>
      <div class="lp-tools">
        <button v-if="speechSupported" type="button" class="lp-chip" :class="{ on: slow }" :aria-pressed="slow" title="Putar lebih lambat" @click="slow = !slow">0.8×</button>
        <button v-if="!noTranscript" type="button" class="lp-chip" :disabled="!canSeeTranscript" :title="canSeeTranscript ? 'Tampilkan transkrip' : 'Transkrip terbuka setelah kamu menjawab'" @click="transcriptOpen = !transcriptOpen">
          {{ transcriptOpen ? 'Tutup transkrip' : canSeeTranscript ? 'Transkrip' : '🔒 Transkrip' }}
        </button>
      </div>
    </div>

    <ol v-if="transcriptOpen && canSeeTranscript" class="lp-transcript">
      <li v-if="intro" class="lp-line lp-narrator" :class="{ current: currentLine === 0 }"><span class="lp-who">N</span><span>{{ intro }}</span></li>
      <li v-for="(line, index) in lines" :key="index" class="lp-line" :class="[`lp-${line.speaker}`, { current: currentLine === index + offset }]">
        <span class="lp-who">{{ speakerTag(line.speaker) }}</span><span>{{ line.text }}</span>
      </li>
      <li v-if="question" class="lp-line lp-narrator" :class="{ current: currentLine === lines.length + offset }"><span class="lp-who">N</span><span>{{ question }}</span></li>
    </ol>
  </div>
</template>
