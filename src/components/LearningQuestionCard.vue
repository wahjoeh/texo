<script setup>
import { computed, ref, watch } from 'vue'
import ListeningPlayer from './ListeningPlayer.vue'
import { splitBlank, splitBold, splitUnderlined } from '../utils/richText'

const props = defineProps({
  question: { type: Object, required: true },
  stateKey: { type: String, required: true },
  questionNumber: { type: Number, required: true },
  title: { type: String, default: 'Latihan singkat' },
  attempts: { type: Number, default: 0 },
  saving: { type: Boolean, default: false },
  saveError: { type: String, default: '' },
})

const emit = defineEmits(['answer'])
const selectedOption = ref('')
const feedback = ref(null)

const format = computed(() => props.question.format ?? 'reading')
const formatLabel = computed(() => format.value === 'listening'
  ? `Listening${props.question.part ? ` · Part ${props.question.part}` : ''}`
  : ({ structure: 'Structure', written: 'Written Expression', reading: 'Reading' })[format.value] ?? props.title)
const blankParts = computed(() => format.value === 'structure' ? splitBlank(props.question.prompt) : [])
const sentenceParts = computed(() => format.value === 'written' ? splitUnderlined(props.question.sentence) : [])
const promptParts = computed(() => splitBold(props.question.prompt))
const filledOption = computed(() => selectedOption.value ? props.question.options?.[selectedOption.value] : '')

watch(() => `${props.stateKey}:${props.question.id}`, reset)

function reset() {
  selectedOption.value = ''
  feedback.value = null
}

function choose(key) {
  if (feedback.value || props.saving) return
  selectedOption.value = key
}

function checkAnswer() {
  if (!selectedOption.value || props.saving || feedback.value) return
  const isCorrect = selectedOption.value === props.question.correctOption
  feedback.value = { isCorrect, explanation: props.question.explanation }
  emit('answer', {
    questionId: props.question.id,
    selectedOption: selectedOption.value,
    isCorrect,
    stateKey: props.stateKey,
  })
}

function optionState(key) {
  if (!feedback.value) return selectedOption.value === key ? 'selected' : ''
  if (key === props.question.correctOption) return 'is-correct'
  if (key === selectedOption.value) return 'is-wrong'
  return 'is-muted'
}
</script>

<template>
  <section class="lq-card" :class="feedback ? (feedback.isCorrect ? 'lq-correct' : 'lq-wrong') : ''" :aria-label="`${title}, soal ${questionNumber}`">
    <div class="lq-head">
      <span class="lq-number">{{ String(questionNumber).padStart(2, '0') }}</span>
      <span class="lq-format">{{ formatLabel }}</span>
      <small v-if="attempts" class="lq-attempts">Dicoba {{ attempts }}×</small>
    </div>

    <!-- Structure: complete the sentence -->
    <p v-if="format === 'structure'" class="lq-prompt lq-sentence">
      <template v-for="(part, index) in blankParts" :key="index">
        <span>{{ part }}</span>
        <span v-if="index < blankParts.length - 1" class="lq-blank" :class="{ filled: filledOption }">{{ filledOption || ' ' }}</span>
      </template>
    </p>

    <!-- Written expression: find the underlined error -->
    <template v-else-if="format === 'written'">
      <p class="lq-instruction">{{ question.prompt }}</p>
      <p class="lq-prompt lq-sentence">
        <template v-for="(part, index) in sentenceParts" :key="index">
          <span v-if="!part.letter">{{ part.text }}</span>
          <span
            v-else
            class="lq-underline"
            :class="{ active: selectedOption === part.letter, correct: feedback && part.letter === question.correctOption }"
          >{{ part.text }}<sub>{{ part.letter }}</sub></span>
        </template>
      </p>
    </template>

    <!-- Listening: play the dialogue, then answer the narrator's question -->
    <template v-else-if="format === 'listening'">
      <ListeningPlayer
        v-if="question.audio?.length"
        :lines="question.audio"
        :question="question.prompt"
        label="Putar percakapan"
        :transcript-unlocked="!!feedback"
        compact
      />
      <p class="lq-prompt lq-listen-q"><span class="lq-narrator">Pertanyaan</span>{{ question.prompt }}</p>
    </template>

    <!-- Reading -->
    <p v-else class="lq-prompt">
      <template v-for="(part, index) in promptParts" :key="index"><strong v-if="part.bold">{{ part.text }}</strong><span v-else>{{ part.text }}</span></template>
    </p>

    <div class="lq-options" role="radiogroup">
      <button
        v-for="[key, option] in Object.entries(question.options ?? {})"
        :key="key"
        type="button"
        role="radio"
        :aria-checked="selectedOption === key"
        class="lq-option"
        :class="optionState(key)"
        :disabled="saving || (!!feedback && key !== selectedOption && key !== question.correctOption)"
        @click="choose(key)"
      >
        <span class="lq-letter">{{ key }}</span><span class="lq-option-text">{{ option }}</span>
        <span v-if="feedback && key === question.correctOption" class="lq-mark" aria-label="Jawaban benar">✓</span>
        <span v-else-if="feedback && key === selectedOption" class="lq-mark" aria-label="Jawabanmu">✕</span>
      </button>
    </div>

    <div class="lq-actions">
      <button v-if="!feedback" class="lq-check" type="button" :disabled="!selectedOption || saving" @click="checkAnswer">
        {{ saving ? 'Menyimpan…' : 'Periksa jawaban' }}
      </button>
      <button v-else class="lq-retry" type="button" @click="reset">↻ Coba lagi</button>
    </div>

    <div v-if="feedback" class="lq-feedback" role="status">
      <strong>{{ feedback.isCorrect ? 'Tepat! 🎉' : `Belum tepat — jawaban benar: ${question.correctOption}` }}</strong>
      <p>{{ feedback.explanation }}</p>
    </div>
    <p v-if="saveError" class="learn-error" role="alert">{{ saveError }}</p>
  </section>
</template>
