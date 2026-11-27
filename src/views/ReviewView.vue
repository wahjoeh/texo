<script setup>
import { computed, onMounted, ref } from 'vue'
import LearningQuestionCard from '../components/LearningQuestionCard.vue'
import ListeningPlayer from '../components/ListeningPlayer.vue'
import SkillIcon from '../components/SkillIcon.vue'
import { loadStudyData, nextReviewState, questionIndex, recordAnswer, reviewQueue, saveReview, skillLabels } from '../lib/study'
import { splitBold } from '../utils/richText'
import '../assets/learn-reader.css'
import '../assets/plan.css'

const SESSION_SIZE = 10
const loading = ref(true)
const userId = ref(null)
const legacy = ref(false)
const items = ref([])
const position = ref(0)
const results = ref({})
const saveError = ref('')
const showContext = ref(true)

const current = computed(() => items.value[position.value] ?? null)
const entry = computed(() => (current.value ? questionIndex.get(current.value.question_id) : null))
const answered = computed(() => current.value && results.value[current.value.question_id] !== undefined)
const finished = computed(() => !loading.value && items.value.length > 0 && position.value >= items.value.length)
const correctCount = computed(() => Object.values(results.value).filter(Boolean).length)
const passageParagraphs = computed(() => (entry.value?.lesson.passage?.paragraphs ?? []).map(paragraph => splitBold(paragraph)))

onMounted(async () => {
  const data = await loadStudyData()
  userId.value = data.user?.id ?? null
  const queue = reviewQueue(data)
  legacy.value = queue.legacy
  // mix skills a little so the session does not feel repetitive
  items.value = queue.due.slice(0, SESSION_SIZE)
  loading.value = false
})

async function onAnswer(payload) {
  const item = current.value
  if (!item || results.value[item.question_id] !== undefined) return // retries don't change the schedule
  results.value = { ...results.value, [item.question_id]: payload.isCorrect }
  saveError.value = ''
  const [answer, review] = await Promise.all([
    recordAnswer(payload),
    legacy.value ? Promise.resolve({ error: null }) : saveReview(userId.value, item.question_id, nextReviewState(item, payload.isCorrect)),
  ])
  if (answer.error || review.error) saveError.value = 'Jawaban sudah diperiksa, tetapi jadwal ulangnya belum tersimpan.'
}

function next() {
  position.value += 1
  showContext.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <main class="plan-page">
    <div class="plan-shell plan-shell-narrow">
      <RouterLink to="/plan" class="plan-back">← Rencanaku</RouterLink>

      <section v-if="loading" class="plan-block"><div class="plan-skeleton" /></section>

      <section v-else-if="!items.length" class="plan-block plan-center">
        <span class="plan-big-icon">🎉</span>
        <h1>Tidak ada soal yang perlu diulang</h1>
        <p class="plan-muted">Soal yang kamu jawab salah di learning path akan muncul di sini sesuai jadwal.</p>
        <RouterLink to="/learn" class="plan-btn plan-btn-primary">Lanjut belajar</RouterLink>
      </section>

      <section v-else-if="finished" class="plan-block plan-center">
        <span class="plan-score-ring" :class="{ perfect: correctCount === items.length }">{{ correctCount }}/{{ items.length }}</span>
        <h1>{{ correctCount === items.length ? 'Semua benar!' : 'Sesi ulang selesai' }}</h1>
        <p class="plan-muted">
          Soal yang benar dijadwalkan muncul lagi beberapa hari lagi; yang masih salah akan kembali sebentar lagi.
          <template v-if="correctCount < items.length"> Baca ulang materinya dulu supaya polanya lebih jelas.</template>
        </p>
        <div class="plan-form-actions">
          <RouterLink to="/plan" class="plan-btn plan-btn-primary">Kembali ke Rencanaku</RouterLink>
        </div>
      </section>

      <template v-else-if="entry">
        <div class="plan-review-head">
          <div>
            <span class="plan-eyebrow">SESI ULANG · SOAL {{ position + 1 }} DARI {{ items.length }}</span>
            <h1 class="plan-review-title"><SkillIcon :name="entry.skill" :size="20" /> {{ entry.lesson.title }}</h1>
            <small class="plan-muted">{{ skillLabels[entry.skill] }} · kotak {{ (current.box ?? 0) + 1 }} dari 4</small>
          </div>
          <RouterLink :to="`/learn/${entry.skill}/${entry.lesson.id}`" class="plan-link">Buka materi</RouterLink>
        </div>
        <div class="lr-progress-track plan-review-progress"><span :style="{ width: `${(position / items.length) * 100}%` }" /></div>

        <section v-if="entry.lesson.passage" class="plan-context">
          <button type="button" class="plan-context-toggle" @click="showContext = !showContext">{{ showContext ? '▾' : '▸' }} Passage: {{ entry.lesson.passage.title }}</button>
          <div v-if="showContext" class="lr-passage plan-passage">
            <p v-for="(paragraph, index) in passageParagraphs" :key="index">
              <span class="lr-para-num">{{ index + 1 }}</span>
              <template v-for="(part, partIndex) in paragraph" :key="partIndex"><mark v-if="part.bold">{{ part.text }}</mark><span v-else>{{ part.text }}</span></template>
            </p>
          </div>
        </section>
        <section v-else-if="entry.lesson.talk && !entry.question.audio" class="lr-talk plan-context">
          <span class="lr-passage-label">{{ entry.lesson.talk.kind === 'talk' ? 'PART C · TALK' : 'PART B · PERCAKAPAN' }}</span>
          <h2>{{ entry.lesson.talk.title }}</h2>
          <ListeningPlayer :key="entry.lesson.id" :lines="entry.lesson.talk.lines" :intro="entry.lesson.talk.intro" :transcript-unlocked="answered" />
        </section>

        <LearningQuestionCard
          :key="current.question_id"
          :question="entry.question"
          :state-key="`review-${current.question_id}`"
          :question-number="position + 1"
          title="Sesi ulang"
          @answer="onAnswer"
        />
        <p v-if="saveError" class="plan-error" role="alert">{{ saveError }}</p>
        <div class="plan-form-actions plan-next">
          <button type="button" class="plan-btn plan-btn-primary" :disabled="!answered" @click="next">
            {{ position + 1 < items.length ? 'Soal berikutnya →' : 'Lihat hasil' }}
          </button>
        </div>
      </template>
    </div>
  </main>
</template>
