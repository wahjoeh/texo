<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import SkillIcon from '../components/SkillIcon.vue'
import { loadSectionReview, packageTypes } from '../lib/testReview'
import { getLearningPath } from '../data/learningPaths'
import '../assets/plan.css'
import '../assets/test-review.css'

const route = useRoute()
const order = ['listening', 'structure', 'reading']
const labels = { listening: 'Listening', structure: 'Structure & Written Expression', reading: 'Reading' }
const requested = String(route.query.sections || order.join(',')).split(',').filter(section => order.includes(section))
const reviews = requested.map(section => loadSectionReview(section)).filter(Boolean)

const filter = ref('wrong')
const activeSection = ref(reviews[0]?.section ?? '')
const openPassage = ref(null)

const statusOf = item => (item.chosen === null || item.chosen === undefined ? 'empty' : item.chosen === item.answer ? 'right' : 'wrong')
const current = computed(() => reviews.find(review => review.section === activeSection.value) ?? null)
const counts = computed(() => {
  const items = current.value?.items ?? []
  return {
    all: items.length,
    right: items.filter(item => statusOf(item) === 'right').length,
    wrong: items.filter(item => statusOf(item) === 'wrong').length,
    empty: items.filter(item => statusOf(item) === 'empty').length,
  }
})
const visible = computed(() => (current.value?.items ?? []).filter(item => filter.value === 'all' || statusOf(item) === filter.value || (filter.value === 'wrong' && statusOf(item) === 'empty')))
const passageFor = item => current.value?.passages?.find(passage => passage.id === item.sectionId)?.passage ?? ''

// weakest question types in this section → direct links to the matching lesson
const weakTypes = computed(() => {
  const groups = {}
  for (const item of current.value?.items ?? []) {
    groups[item.qtype] ??= { total: 0, right: 0 }
    groups[item.qtype].total += 1
    if (statusOf(item) === 'right') groups[item.qtype].right += 1
  }
  return Object.entries(groups)
    .map(([type, group]) => ({ type, ...group, accuracy: group.right / group.total, ...lessonFor(type) }))
    .filter(group => group.total >= 2)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3)
})

function lessonFor(type) {
  if (packageTypes[type]) return { title: packageTypes[type].title, to: packageTypes[type].to }
  const section = current.value?.section
  const lesson = getLearningPath(section)?.lessons.find(item => item.id === type)
  return lesson ? { title: lesson.title, to: `/learn/${section}/${lesson.id}` } : { title: type, to: `/learn/${section}` }
}

const letter = (item, option) => 'ABCD'[item.options.indexOf(option)] ?? ''
const optionState = (item, option) => (option === item.answer ? 'is-correct' : option === item.chosen ? 'is-wrong' : '')
</script>

<template>
  <main class="plan-page">
    <div class="plan-shell plan-shell-narrow">
      <RouterLink to="/" class="plan-back">← Dashboard</RouterLink>

      <section v-if="!reviews.length" class="plan-block plan-center">
        <span class="plan-big-icon">🗂️</span>
        <h1>Pembahasan tidak ditemukan</h1>
        <p class="plan-muted">Pembahasan hanya tersedia di perangkat dan tab yang sama setelah kamu menyelesaikan tes.</p>
        <RouterLink to="/" class="plan-btn plan-btn-primary">Kembali ke dashboard</RouterLink>
      </section>

      <template v-else>
        <header class="tr-head">
          <span class="plan-eyebrow">PEMBAHASAN TES</span>
          <h1>Pelajari setiap jawabanmu</h1>
          <p class="plan-muted">Fokus pada soal yang salah: lihat jawaban yang benar, lalu buka materi untuk tipe soal yang paling sering keliru.</p>
        </header>

        <nav v-if="reviews.length > 1" class="tr-tabs" aria-label="Pilih section">
          <button v-for="review in reviews" :key="review.section" type="button" :class="{ active: activeSection === review.section }" @click="activeSection = review.section">
            <SkillIcon :name="review.section" :size="16" /> {{ labels[review.section] }}
          </button>
        </nav>

        <section class="plan-block tr-summary">
          <div class="tr-stats">
            <div class="plan-stat plan-stat-good"><strong>{{ counts.right }}</strong><span>benar</span></div>
            <div class="plan-stat plan-stat-due"><strong>{{ counts.wrong }}</strong><span>salah</span></div>
            <div class="plan-stat"><strong>{{ counts.empty }}</strong><span>tidak dijawab</span></div>
          </div>
          <div v-if="weakTypes.length" class="tr-weak">
            <strong>Tipe soal yang perlu diperkuat</strong>
            <ul>
              <li v-for="group in weakTypes" :key="group.type">
                <span>{{ group.title }}</span>
                <span class="plan-acc" :class="group.accuracy >= 0.8 ? 'tone-good' : group.accuracy >= 0.6 ? 'tone-mid' : 'tone-low'">{{ group.right }}/{{ group.total }}</span>
                <RouterLink :to="group.to" class="plan-link">Pelajari →</RouterLink>
              </li>
            </ul>
          </div>
        </section>

        <div class="tr-filters" role="tablist">
          <button type="button" :class="{ active: filter === 'wrong' }" @click="filter = 'wrong'">Salah & kosong ({{ counts.wrong + counts.empty }})</button>
          <button type="button" :class="{ active: filter === 'right' }" @click="filter = 'right'">Benar ({{ counts.right }})</button>
          <button type="button" :class="{ active: filter === 'all' }" @click="filter = 'all'">Semua ({{ counts.all }})</button>
        </div>

        <article v-for="item in visible" :key="`${activeSection}-${item.id}`" class="tr-item" :class="`tr-${statusOf(item)}`">
          <div class="tr-item-head">
            <span class="tr-num">{{ item.id }}</span>
            <span class="tr-status">{{ statusOf(item) === 'right' ? '✓ Benar' : statusOf(item) === 'wrong' ? '✕ Salah' : '— Tidak dijawab' }}</span>
            <RouterLink :to="lessonFor(item.qtype).to" class="tr-type">{{ lessonFor(item.qtype).title }}</RouterLink>
          </div>

          <template v-if="activeSection === 'reading' && passageFor(item)">
            <button type="button" class="plan-context-toggle" @click="openPassage = openPassage === `${item.id}` ? null : `${item.id}`">
              {{ openPassage === `${item.id}` ? '▾ Sembunyikan passage' : '▸ Lihat passage' }}
            </button>
            <!-- passage HTML comes from the site's own data files -->
            <div v-if="openPassage === `${item.id}`" class="tr-passage" v-html="passageFor(item)" />
          </template>

          <div v-if="item.html" class="tr-question tr-written" v-html="item.html" />
          <p v-else class="tr-question">{{ item.question }}</p>

          <ul v-if="!item.html" class="tr-options">
            <li v-for="option in item.options" :key="option" :class="optionState(item, option)">
              <span class="tr-letter">{{ letter(item, option) }}</span>
              <span>{{ option }}</span>
              <small v-if="option === item.answer">Jawaban benar</small>
              <small v-else-if="option === item.chosen">Jawabanmu</small>
            </li>
          </ul>
          <p v-else class="tr-written-answer">
            Bagian yang salah: <strong>{{ item.answer }}</strong>
            <template v-if="item.chosen && item.chosen !== item.answer"> · jawabanmu: <span class="tr-wrong-text">{{ item.chosen }}</span></template>
          </p>
        </article>

        <p v-if="!visible.length" class="plan-muted tr-none">Tidak ada soal di kategori ini.</p>
      </template>
    </div>
  </main>
</template>
