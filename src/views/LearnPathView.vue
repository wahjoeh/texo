<script setup>
import SkillIcon from '../components/SkillIcon.vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supabase } from '../lib/supabase'
import { getLearningPath } from '../data/learningPaths'
import { getLearningQuestions } from '../data/learningQuestions'
import LearningQuestionCard from '../components/LearningQuestionCard.vue'
import ListeningPlayer from '../components/ListeningPlayer.vue'
import { splitBold, toParagraphs } from '../utils/richText'
import { addMistake } from '../lib/study'
import '../assets/learn.css'
import '../assets/learning-theme.css'
import '../assets/learn-reader.css'

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const saving = ref(false)
const errorMessage = ref('')
const completedLessons = ref([])
const lessonQuestions = ref([])
const questionAttempts = ref({})
const answerSaving = ref({})
const answerErrors = ref({})
const miniTestResults = ref({})
let questionLoadToken = 0
const path = computed(() => getLearningPath(route.params.skill))
const lesson = computed(() => path.value?.lessons.find(item => item.id === route.params.lessonId) ?? null)
const lessonIds = computed(() => new Set(path.value?.lessons.map(item => item.id) ?? []))
// Ignore progress rows for lessons that no longer exist in the curriculum.
const completedInPath = computed(() => completedLessons.value.filter(id => lessonIds.value.has(id)))
const completionCount = computed(() => completedInPath.value.length)
const progressPercent = computed(() => path.value ? Math.round(completionCount.value / path.value.lessons.length * 100) : 0)
const lessonIndex = computed(() => path.value?.lessons.findIndex(item => item.id === lesson.value?.id) ?? -1)
const isComplete = computed(() => lesson.value && completedLessons.value.includes(lesson.value.id))
const lessonSections = computed(() => (lesson.value?.sections ?? []).map(section => ({ ...section, paragraphs: toParagraphs(section.body) })))
const passageParagraphs = computed(() => (lesson.value?.passage?.paragraphs ?? []).map(paragraph => splitBold(paragraph)))
const answeredCount = computed(() => lessonQuestions.value.filter(question => miniTestResults.value[question.id] !== undefined).length)
const mode = ref(route.query.mode === 'practice' ? 'practice' : 'read')
const lessonMenuOpen = ref(false)
const outlineOpen = ref(false)
const prevLesson = computed(() => lessonIndex.value > 0 ? path.value.lessons[lessonIndex.value - 1] : null)
const nextLesson = computed(() => path.value && lessonIndex.value > -1 && lessonIndex.value < path.value.lessons.length - 1 ? path.value.lessons[lessonIndex.value + 1] : null)
const totalPracticeCount = computed(() => lessonQuestions.value.length)

watch(() => route.params.lessonId, () => {
  mode.value = route.query.mode === 'practice' ? 'practice' : 'read'
  lessonMenuOpen.value = false
  outlineOpen.value = false
  window.scrollTo({ top: 0 })
})

// /learn/:skill without a lesson jumps straight to the first unfinished lesson.
watch([loading, () => route.params.lessonId, path], ([isLoading, lessonId, currentPath]) => {
  if (isLoading || lessonId || !currentPath) return
  const target = currentPath.lessons.find(item => !completedLessons.value.includes(item.id)) ?? currentPath.lessons[0]
  router.replace(`/learn/${currentPath.id}/${target.id}`)
}, { immediate: true })

function closeMenusOnOutside(event) {
  if (lessonMenuOpen.value && !event.target.closest?.('.lr-crumb-menu')) lessonMenuOpen.value = false
}
function closeMenusOnEscape(event) {
  if (event.key !== 'Escape') return
  lessonMenuOpen.value = false
  outlineOpen.value = false
}
onMounted(() => {
  document.addEventListener('pointerdown', closeMenusOnOutside)
  document.addEventListener('keydown', closeMenusOnEscape)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeMenusOnOutside)
  document.removeEventListener('keydown', closeMenusOnEscape)
})

function setMode(value) {
  mode.value = value
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const miniTestScore = computed(() => {
  if (!lessonQuestions.value.length) return null
  const results = lessonQuestions.value.map(question => miniTestResults.value[question.id])
  if (results.some(result => result === undefined)) return null
  return { correct: results.filter(Boolean).length, total: results.length }
})

watch(() => route.params.skill, async skill => {
  loading.value = true
  errorMessage.value = ''
  completedLessons.value = []
  if (!supabase || !getLearningPath(skill)) {
    loading.value = false
    return
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    errorMessage.value = 'Sesi login tidak ditemukan. Silakan masuk kembali.'
    loading.value = false
    return
  }

  const { data, error } = await supabase
    .from('user_learning_progress')
    .select('lesson_id')
    .eq('user_id', user.id)
    .eq('skill', skill)

  if (route.params.skill !== skill) return
  if (error) errorMessage.value = 'Progres belum dapat dimuat. Pastikan migrasi database belajar sudah diterapkan.'
  else completedLessons.value = (data ?? []).map(row => row.lesson_id)
  loading.value = false
}, { immediate: true })

watch(() => route.fullPath, async () => {
  const skill = route.params.skill
  const lessonId = route.params.lessonId
  const requestToken = ++questionLoadToken
  lessonQuestions.value = getLearningQuestions(skill, lessonId)
  questionAttempts.value = {}
  answerSaving.value = {}
  answerErrors.value = {}
  miniTestResults.value = {}
  if (!lessonId || !supabase || !getLearningPath(skill) || !lessonQuestions.value.length) return

  const questionIds = lessonQuestions.value.map(item => item.id)
  const { data: { session } } = await supabase.auth.getSession()
  if (requestToken !== questionLoadToken || !session?.user) return
  const { data: attempts } = await supabase
    .from('user_learning_answers')
    .select('question_id, attempt_count')
    .eq('user_id', session.user.id)
    .in('question_id', questionIds)
  if (requestToken !== questionLoadToken) return
  questionAttempts.value = Object.fromEntries((attempts ?? []).map(item => [item.question_id, item.attempt_count]))
}, { immediate: true })

async function toggleCompletion() {
  if (!lesson.value || !supabase || saving.value) return
  saving.value = true
  errorMessage.value = ''
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    errorMessage.value = 'Sesi login tidak ditemukan. Silakan masuk kembali.'
    saving.value = false
    return
  }

  let result
  if (isComplete.value) {
    result = await supabase
      .from('user_learning_progress')
      .delete()
      .eq('user_id', user.id)
      .eq('skill', path.value.id)
      .eq('lesson_id', lesson.value.id)
  } else {
    result = await supabase
      .from('user_learning_progress')
      .upsert({ user_id: user.id, skill: path.value.id, lesson_id: lesson.value.id }, { onConflict: 'user_id,skill,lesson_id' })
  }

  if (result.error) errorMessage.value = 'Progres gagal disimpan. Pastikan migrasi database belajar sudah diterapkan.'
  else if (isComplete.value) completedLessons.value = completedLessons.value.filter(id => id !== lesson.value.id)
  else completedLessons.value = [...completedLessons.value, lesson.value.id]
  saving.value = false
}

function openLesson(index) {
  const target = path.value?.lessons[index]
  if (target) router.push(`/learn/${path.value.id}/${target.id}`)
}

function answerQuestion({ questionId, selectedOption, isCorrect, stateKey }) {
  if (!supabase || answerSaving.value[stateKey]) return
  answerSaving.value = { ...answerSaving.value, [stateKey]: true }
  answerErrors.value = { ...answerErrors.value, [stateKey]: '' }
  miniTestResults.value = { ...miniTestResults.value, [questionId]: isCorrect }
  if (!isCorrect) addMistake(questionId).catch(() => {})

  supabase.rpc('record_learning_answer', {
    p_question_id: questionId,
    p_selected_option: selectedOption,
    p_is_correct: isCorrect,
  }).then(({ data, error }) => {
    if (error) {
      answerErrors.value = { ...answerErrors.value, [stateKey]: 'Jawaban sudah diperiksa, tetapi riwayatnya belum tersimpan.' }
      return
    }
    questionAttempts.value = { ...questionAttempts.value, [questionId]: Number(data) || (questionAttempts.value[questionId] ?? 0) + 1 }
  }).catch(() => {
    answerErrors.value = { ...answerErrors.value, [stateKey]: 'Jawaban sudah diperiksa, tetapi riwayatnya belum tersimpan.' }
  }).finally(() => {
    answerSaving.value = { ...answerSaving.value, [stateKey]: false }
  })
}
</script>

<template>
  <main class="lr-page">
    <div v-if="!path" class="learn-shell"><RouterLink to="/learn" class="learn-back">← Semua jalur belajar</RouterLink><section class="learn-empty"><h1>Jalur belajar tidak ditemukan</h1><p>Pilih salah satu skill yang tersedia.</p></section></div>

    <template v-else>
      <header class="lr-topbar">
        <RouterLink to="/" class="lr-brand" aria-label="Ke dashboard"><span class="lr-brand-mark">T</span><span class="lr-brand-name">TEXO</span></RouterLink>

        <nav class="lr-crumbs" aria-label="Lokasi materi">
          <RouterLink to="/learn" class="lr-crumb">Belajar</RouterLink>
          <span class="lr-crumb-sep" aria-hidden="true">›</span>
          <button type="button" class="lr-crumb lr-crumb-path" @click="outlineOpen = true">{{ path.title }}</button>
          <span class="lr-crumb-sep" aria-hidden="true">›</span>
          <div class="lr-crumb-menu">
            <button type="button" class="lr-crumb lr-crumb-current" :aria-expanded="lessonMenuOpen" aria-haspopup="menu" @click="lessonMenuOpen = !lessonMenuOpen">
              <span>{{ lesson?.title ?? 'Memuat…' }}</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" :class="{ open: lessonMenuOpen }"><path d="m5 7.5 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <div v-if="lessonMenuOpen" class="lr-dropdown" role="menu">
              <button v-for="(item, index) in path.lessons" :key="item.id" type="button" role="menuitem" :class="{ 'is-current': lesson?.id === item.id }" @click="openLesson(index)">
                <span class="lr-dot" :class="{ done: completedLessons.includes(item.id) }">{{ completedLessons.includes(item.id) ? '✓' : index + 1 }}</span>
                <span>{{ item.title }}</span>
              </button>
            </div>
          </div>
        </nav>

        <div class="lr-progress" :title="`${progressPercent}% selesai`">
          <div class="lr-progress-track"><span :style="{ width: `${loading ? 0 : progressPercent}%` }" /></div>
          <span class="lr-progress-copy"><b>{{ loading ? '…' : `${completionCount}/${path.lessons.length}` }}</b> Materi sudah diselesaikan</span>
        </div>

        <RouterLink to="/learn" class="lr-guide"><SkillIcon name="learn" :size="18" /><span>Semua Jalur</span></RouterLink>
        <button type="button" class="lr-burger" aria-label="Daftar materi" :aria-expanded="outlineOpen" @click="outlineOpen = !outlineOpen">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
        </button>
      </header>

      <div v-if="outlineOpen" class="lr-scrim" @click="outlineOpen = false" />
      <aside class="lr-drawer" :class="{ open: outlineOpen }" aria-label="Daftar materi" :inert="!outlineOpen">
        <div class="lr-drawer-head">
          <span class="learn-path-icon" :class="`learn-${path.color}`"><SkillIcon :name="path.id" :size="20" /></span>
          <div><span class="learn-eyebrow">LEARNING PATH</span><h2>{{ path.title }}</h2></div>
          <button type="button" class="lr-close" aria-label="Tutup" @click="outlineOpen = false">✕</button>
        </div>
        <p class="lr-drawer-desc">{{ path.description }}</p>
        <div class="lr-drawer-progress">
          <div class="lr-progress-track"><span :style="{ width: `${loading ? 0 : progressPercent}%` }" /></div>
          <span>{{ loading ? '…' : `${completionCount}/${path.lessons.length}` }} selesai</span>
        </div>
        <nav class="lr-drawer-list">
          <button v-for="(item, index) in path.lessons" :key="item.id" type="button" :class="{ 'is-current': lesson?.id === item.id }" @click="openLesson(index)">
            <span class="lr-dot" :class="{ done: completedLessons.includes(item.id) }">{{ completedLessons.includes(item.id) ? '✓' : index + 1 }}</span>
            <span class="lr-drawer-copy"><strong>{{ item.title }}</strong><small>{{ item.duration }}</small></span>
          </button>
        </nav>
      </aside>

      <div class="lr-sheet">
        <article v-if="lesson" :key="`${lesson.id}-${mode}`" class="lr-article" :class="{ 'lr-article-wide': mode === 'practice' && lesson.passage }">
          <template v-if="mode === 'read'">
            <span class="lr-kicker">{{ path.label }} · Materi {{ lessonIndex + 1 }} dari {{ path.lessons.length }}</span>
            <h1>{{ lesson.title }}</h1>
            <div class="lr-meta">
              <span v-if="lesson.level" class="lr-chip lr-chip-level">{{ lesson.level }}</span>
              <span class="lr-chip">⏱ {{ lesson.duration }}</span>
              <span v-if="totalPracticeCount" class="lr-chip">✎ {{ totalPracticeCount }} soal latihan</span>
            </div>
            <p v-if="lesson.intro" class="lr-subtitle">{{ lesson.intro }}</p>

            <div class="lr-objective">
              <strong>🎯 Tujuan belajar</strong>
              <p>{{ lesson.objective }}</p>
              <div v-if="lesson.questionTypes?.length" class="lr-types">
                <span>Tipe soal yang dilatih</span>
                <ul><li v-for="item in lesson.questionTypes" :key="item">{{ item }}</li></ul>
              </div>
            </div>

            <section v-for="(section, sectionIndex) in lessonSections" :key="section.heading" class="lr-section">
              <h2><span class="lr-section-num">{{ sectionIndex + 1 }}</span>{{ section.heading }}</h2>
              <p v-for="(paragraph, index) in section.paragraphs" :key="index">{{ paragraph }}</p>
              <div v-if="section.formula" class="lr-formula"><span>Pola</span><code>{{ section.formula }}</code></div>
              <ul v-if="section.points?.length" class="lr-points"><li v-for="point in section.points" :key="point">{{ point }}</li></ul>
              <div v-if="section.examples?.length" class="lr-examples">
                <div v-for="(example, index) in section.examples" :key="index" class="lr-example">
                  <p v-if="example.wrong" class="lr-ex-wrong"><span>✕</span>{{ example.wrong }}</p>
                  <p v-if="example.right" class="lr-ex-right"><span>✓</span>{{ example.right }}</p>
                  <p v-if="example.text" class="lr-ex-text">{{ example.text }}</p>
                  <div v-if="example.dialogue?.length" class="lr-ex-dialogue">
                    <p v-for="(line, lineIndex) in example.dialogue" :key="lineIndex" class="lr-ex-line"><span class="lr-who" :class="`lr-who-${line.speaker}`">{{ line.speaker === 'man' ? 'M' : 'W' }}</span>{{ line.text }}</p>
                    <p v-if="example.question" class="lr-ex-q">{{ example.question }}</p>
                    <p v-if="example.answer" class="lr-ex-right"><span>✓</span>{{ example.answer }}</p>
                    <ListeningPlayer :lines="example.dialogue" :question="example.question" label="Dengarkan" compact no-transcript />
                  </div>
                  <small v-if="example.note">{{ example.note }}</small>
                </div>
              </div>
            </section>

            <section v-if="lesson.strategy?.length" class="lr-box lr-box-strategy">
              <h2>🧭 Langkah mengerjakan</h2>
              <ol><li v-for="step in lesson.strategy" :key="step">{{ step }}</li></ol>
            </section>
            <section v-if="lesson.traps?.length" class="lr-box lr-box-traps">
              <h2>⚠️ Jebakan yang sering muncul</h2>
              <ul><li v-for="trap in lesson.traps" :key="trap">{{ trap }}</li></ul>
            </section>
            <aside v-if="lesson.check" class="lr-callout"><strong>💡 Cek cepat</strong><p>{{ lesson.check }}</p></aside>

            <div class="lr-cta-card">
              <div>
                <strong>Sudah paham materinya?</strong>
                <p>{{ totalPracticeCount ? `Uji pemahamanmu dengan ${totalPracticeCount} soal bergaya TOEFL ITP${lesson.passage ? ' berdasarkan satu passage' : lesson.talk ? ` berdasarkan satu ${lesson.talk.kind === 'talk' ? 'talk' : 'percakapan'}` : ''}.` : 'Tandai materi ini selesai untuk menyimpan progres.' }}</p>
              </div>
              <button v-if="totalPracticeCount" type="button" class="lr-btn lr-btn-primary" @click="setMode('practice')">Mulai Latihan →</button>
            </div>
          </template>

          <template v-else>
            <span class="lr-kicker">Latihan · {{ lesson.title }}</span>
            <h1>Latihan soal</h1>
            <p class="lr-subtitle">{{ lesson.passage ? 'Baca passage, lalu jawab soal. Cari bukti di teks sebelum memilih jawaban.' : lesson.talk ? 'Baca pilihan jawaban sekilas, putar audionya sekali sambil mencatat, lalu jawab. Transkrip terbuka setelah semua soal dijawab.' : path.id === 'listening' ? 'Baca pilihan jawaban dulu, lalu putar percakapannya. Usahakan cukup sekali dengar seperti di tes.' : 'Kerjakan seperti di tes: tentukan pola kalimatnya dulu, baru pilih jawaban.' }}</p>
            <div class="lr-practice-progress">
              <div class="lr-progress-track"><span :style="{ width: `${totalPracticeCount ? Math.round(answeredCount / totalPracticeCount * 100) : 0}%` }" /></div>
              <span>{{ answeredCount }}/{{ totalPracticeCount }} dijawab</span>
            </div>

            <div class="lr-practice" :class="{ 'has-passage': lesson.passage }">
              <aside v-if="lesson.passage" class="lr-passage">
                <span class="lr-passage-label">PASSAGE</span>
                <h2>{{ lesson.passage.title }}</h2>
                <p v-for="(paragraph, index) in passageParagraphs" :key="index">
                  <span class="lr-para-num">{{ index + 1 }}</span>
                  <template v-for="(part, partIndex) in paragraph" :key="partIndex"><mark v-if="part.bold">{{ part.text }}</mark><span v-else>{{ part.text }}</span></template>
                </p>
              </aside>

              <div class="lr-questions">
                <section v-if="lesson.talk" class="lr-talk">
                  <span class="lr-passage-label">{{ lesson.talk.kind === 'talk' ? 'PART C · TALK' : 'PART B · PERCAKAPAN' }}</span>
                  <h2>{{ lesson.talk.title }}</h2>
                  <p v-if="lesson.talk.intro" class="lr-talk-intro">{{ lesson.talk.intro }}</p>
                  <ListeningPlayer
                    :lines="lesson.talk.lines"
                    :intro="lesson.talk.intro"
                    :label="lesson.talk.kind === 'talk' ? 'Putar talk' : 'Putar percakapan'"
                    :transcript-unlocked="answeredCount === totalPracticeCount"
                  />
                </section>
                <LearningQuestionCard
                  v-for="(question, index) in lessonQuestions"
                  :key="question.id"
                  :question="question"
                  :state-key="`q-${question.id}`"
                  :question-number="index + 1"
                  title="Latihan"
                  :attempts="questionAttempts[question.id] ?? 0"
                  :saving="answerSaving[`q-${question.id}`] ?? false"
                  :save-error="answerErrors[`q-${question.id}`] ?? ''"
                  @answer="answerQuestion"
                />
                <div v-if="miniTestScore" class="lr-score" :class="{ perfect: miniTestScore.correct === miniTestScore.total }" role="status">
                  <span class="lr-score-ring">{{ miniTestScore.correct }}/{{ miniTestScore.total }}</span>
                  <div>
                    <strong>{{ miniTestScore.correct === miniTestScore.total ? 'Sempurna! Konsep ini sudah kamu kuasai.' : miniTestScore.correct >= miniTestScore.total - 1 ? 'Bagus! Tinggal sedikit lagi.' : 'Perlu diperkuat — baca ulang materinya.' }}</strong>
                    <p>{{ miniTestScore.correct === miniTestScore.total ? 'Tandai materi selesai dan lanjut ke materi berikutnya.' : 'Pelajari pembahasan soal yang salah, lalu klik “Coba lagi”.' }}</p>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <p v-if="errorMessage" class="learn-error" role="alert">{{ errorMessage }}</p>
          <div class="lr-complete">
            <button class="lr-btn" :class="isComplete ? 'lr-btn-done' : 'lr-btn-outline'" type="button" :disabled="loading || saving" @click="toggleCompletion">
              {{ saving ? 'Menyimpan…' : isComplete ? '✓ Materi selesai · Batalkan' : 'Tandai materi selesai' }}
            </button>
            <button v-if="nextLesson && (isComplete || miniTestScore)" type="button" class="lr-btn lr-btn-primary" @click="openLesson(lessonIndex + 1)">Materi berikutnya →</button>
          </div>
        </article>
        <div v-else class="lr-article lr-loading">Memuat materi…</div>
      </div>

      <footer v-if="lesson" class="lr-bottombar">
        <button v-if="prevLesson" type="button" class="lr-nav lr-nav-prev" @click="openLesson(lessonIndex - 1)">
          <span class="lr-nav-arrow" aria-hidden="true">‹</span><span class="lr-nav-copy"><small>Sebelumnya</small><span>{{ prevLesson.title }}</span></span>
        </button>
        <RouterLink v-else to="/learn" class="lr-nav lr-nav-prev"><span class="lr-nav-arrow" aria-hidden="true">‹</span><span class="lr-nav-copy"><small>Kembali</small><span>Semua jalur</span></span></RouterLink>

        <button v-if="mode === 'read' && totalPracticeCount" type="button" class="lr-center-btn" @click="setMode('practice')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z M14 3v5h5 M9 13h6 M9 17h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          Mulai Latihan
        </button>
        <button v-else-if="mode === 'practice'" type="button" class="lr-center-btn" @click="setMode('read')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          Baca Materi
        </button>
        <span v-else />

        <button v-if="nextLesson" type="button" class="lr-nav lr-nav-next" @click="openLesson(lessonIndex + 1)">
          <span class="lr-nav-copy"><small>Berikutnya</small><span>{{ nextLesson.title }}</span></span><span class="lr-nav-arrow" aria-hidden="true">›</span>
        </button>
        <RouterLink v-else to="/learn" class="lr-nav lr-nav-next"><span class="lr-nav-copy"><small>Selesai</small><span>Semua jalur</span></span><span class="lr-nav-arrow" aria-hidden="true">›</span></RouterLink>
      </footer>
    </template>
  </main>
</template>
