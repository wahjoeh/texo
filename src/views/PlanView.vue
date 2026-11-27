<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SkillIcon from '../components/SkillIcon.vue'
import {
  buildDailyPlan, daysUntil, estimateScore, lessonStats, loadStudyData, readTarget,
  reviewQueue, saveTarget, skillLabels, targetOptions, weakLessons,
} from '../lib/study'
import '../assets/plan.css'

const router = useRouter()
const loading = ref(true)
const data = ref({})
const editing = ref(false)
const saving = ref(false)
const saveError = ref('')
const form = ref({ score: 500, examDate: '', dailyMinutes: 30 })

const target = computed(() => readTarget(data.value.user))
const hasTarget = computed(() => !!target.value.score)
const stats = computed(() => lessonStats(data.value.answers, data.value.completed, data.value.pkgAnswers))
const queue = computed(() => reviewQueue(data.value))
const weak = computed(() => weakLessons(stats.value).slice(0, 4))
const plan = computed(() => buildDailyPlan(data.value, { stats: stats.value, queue: queue.value, target: target.value }))
const planMinutes = computed(() => Math.round(plan.value.filter(task => task.kind !== 'test').reduce((sum, task) => sum + task.minutes, 0)))
const estimate = computed(() => estimateScore(data.value.scores))
const daysLeft = computed(() => daysUntil(target.value.examDate))
const totalAnswered = computed(() => (data.value.answers ?? []).length + (data.value.pkgAnswers ?? []).length)
const today = new Date().toISOString().slice(0, 10)

// ITP scale 310–677 → percentage for the gauge
const scalePercent = value => Math.max(0, Math.min(100, ((value - 310) / (677 - 310)) * 100))
const gap = computed(() => (estimate.value && target.value.score ? target.value.score - estimate.value.value : null))
const nextReview = computed(() => queue.value.upcoming[0]?.due_at)

onMounted(async () => {
  data.value = await loadStudyData()
  form.value = { ...form.value, ...Object.fromEntries(Object.entries(target.value).filter(([, value]) => value)) }
  editing.value = !hasTarget.value
  loading.value = false
})

async function submitTarget() {
  saving.value = true
  saveError.value = ''
  const { user, error } = await saveTarget({ score: Number(form.value.score), examDate: form.value.examDate, dailyMinutes: Number(form.value.dailyMinutes) })
  saving.value = false
  if (error) {
    saveError.value = 'Target belum tersimpan. Coba lagi sebentar lagi.'
    return
  }
  if (user) data.value = { ...data.value, user }
  editing.value = false
}

const percent = value => (value === null || value === undefined ? '—' : `${Math.round(value * 100)}%`)
const accuracyTone = value => (value === null ? 'none' : value >= 0.8 ? 'good' : value >= 0.6 ? 'mid' : 'low')
const formatDate = value => new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(value))
const taskIcon = { review: '↻', weak: '⚑', new: '✦', test: '⏱' }
</script>

<template>
  <main class="plan-page">
    <div class="plan-shell">
      <section class="plan-hero">
        <div class="plan-hero-copy">
          <span class="plan-eyebrow">RENCANAKU</span>
          <h1>Belajar terarah menuju skor targetmu.</h1>
          <p>Rencana harian disusun otomatis dari jawabanmu: soal yang salah diulang terjadwal, materi terlemah diprioritaskan.</p>
        </div>

        <div class="plan-target" :class="{ editing }">
          <template v-if="loading"><div class="plan-skeleton" /></template>

          <form v-else-if="editing" class="plan-target-form" @submit.prevent="submitTarget">
            <strong>{{ hasTarget ? 'Ubah target' : 'Tetapkan targetmu dulu' }}</strong>
            <label>
              <span>Skor target TOEFL ITP</span>
              <select v-model.number="form.score">
                <option v-for="option in targetOptions" :key="option" :value="option">{{ option }}</option>
              </select>
            </label>
            <label>
              <span>Tanggal ujian <small>(opsional)</small></span>
              <input v-model="form.examDate" type="date" :min="today">
            </label>
            <label>
              <span>Waktu belajar per hari</span>
              <select v-model.number="form.dailyMinutes">
                <option :value="15">15 menit</option>
                <option :value="30">30 menit</option>
                <option :value="60">1 jam</option>
                <option :value="90">1,5 jam</option>
              </select>
            </label>
            <p v-if="saveError" class="plan-error" role="alert">{{ saveError }}</p>
            <div class="plan-form-actions">
              <button type="submit" class="plan-btn plan-btn-primary" :disabled="saving">{{ saving ? 'Menyimpan…' : 'Simpan target' }}</button>
              <button v-if="hasTarget" type="button" class="plan-btn" @click="editing = false">Batal</button>
            </div>
          </form>

          <template v-else>
            <div class="plan-target-top">
              <div>
                <span class="plan-label">Target</span>
                <strong class="plan-target-score">{{ target.score }}</strong>
              </div>
              <div v-if="daysLeft !== null" class="plan-countdown" :class="{ soon: daysLeft <= 14 }">
                <strong>{{ daysLeft > 0 ? daysLeft : daysLeft === 0 ? 'Hari ini' : 'Lewat' }}</strong>
                <span>{{ daysLeft > 0 ? 'hari lagi' : daysLeft === 0 ? 'ujianmu' : 'perbarui tanggal' }}</span>
              </div>
              <button type="button" class="plan-link" @click="editing = true">Ubah</button>
            </div>
            <div class="plan-gauge" aria-hidden="true">
              <span class="plan-gauge-fill" :style="{ width: `${estimate ? scalePercent(estimate.value) : 0}%` }" />
              <span class="plan-gauge-target" :style="{ left: `${scalePercent(target.score)}%` }" />
            </div>
            <div class="plan-gauge-scale"><span>310</span><span>677</span></div>
            <p v-if="estimate" class="plan-estimate">
              Estimasi skormu <strong>{{ estimate.value }}</strong> <small>({{ estimate.source }})</small> —
              <template v-if="gap > 0">kurang <strong>{{ gap }} poin</strong> lagi.</template>
              <template v-else>sudah mencapai target! Pertahankan dan coba naikkan targetmu.</template>
            </p>
            <p v-else class="plan-estimate">Belum ada skor. <RouterLink to="/full-test">Ambil Full Test</RouterLink> untuk mengetahui posisimu.</p>
          </template>
        </div>
      </section>

      <section class="plan-block">
        <div class="plan-heading">
          <div><span class="plan-eyebrow">HARI INI</span><h2>Rencana belajar</h2></div>
          <span v-if="!loading && plan.length" class="plan-pill">± {{ planMinutes }} menit{{ hasTarget ? ` · target ${target.dailyMinutes} menit/hari` : '' }}</span>
        </div>
        <div v-if="loading" class="plan-tasks"><div v-for="n in 3" :key="n" class="plan-skeleton plan-skeleton-task" /></div>
        <ol v-else class="plan-tasks">
          <li v-for="(task, index) in plan" :key="task.id" class="plan-task" :class="`plan-task-${task.kind}`">
            <span class="plan-task-num">{{ index + 1 }}</span>
            <span class="plan-task-icon" aria-hidden="true">{{ taskIcon[task.kind] }}</span>
            <div class="plan-task-copy">
              <strong>{{ task.title }}</strong>
              <p>{{ task.detail }}</p>
            </div>
            <button type="button" class="plan-btn plan-btn-primary" @click="router.push(task.to)">Mulai</button>
          </li>
          <li v-if="!plan.length" class="plan-empty">Semua materi selesai dan tidak ada soal yang perlu diulang. Luar biasa! Coba Full Test untuk mengukur skormu.</li>
        </ol>
      </section>

      <div class="plan-grid">
        <section class="plan-block plan-review">
          <div class="plan-heading">
            <div><span class="plan-eyebrow">PENGULANGAN BERJARAK</span><h2>Bank kesalahan</h2></div>
          </div>
          <div class="plan-review-stats">
            <div class="plan-stat plan-stat-due"><strong>{{ loading ? '…' : queue.due.length }}</strong><span>siap diulang</span></div>
            <div class="plan-stat"><strong>{{ loading ? '…' : queue.upcoming.length }}</strong><span>terjadwal</span></div>
            <div class="plan-stat plan-stat-good"><strong>{{ loading ? '…' : queue.mastered }}</strong><span>dikuasai</span></div>
          </div>
          <p class="plan-muted">
            Setiap soal yang salah masuk ke sini dan muncul lagi setelah 1, 3, 7, lalu 14 hari. Jawab benar 4 kali berturut-turut dan soal dianggap dikuasai.
            <template v-if="nextReview && !queue.due.length"> Ulangan berikutnya: <strong>{{ formatDate(nextReview) }}</strong>.</template>
          </p>
          <button type="button" class="plan-btn plan-btn-primary plan-btn-wide" :disabled="loading || !queue.due.length" @click="router.push('/plan/review')">
            {{ queue.due.length ? `Mulai sesi ulang (${Math.min(queue.due.length, 10)} soal)` : 'Belum ada soal untuk diulang' }}
          </button>
        </section>

        <section class="plan-block">
          <div class="plan-heading">
            <div><span class="plan-eyebrow">PRIORITAS</span><h2>Materi paling lemah</h2></div>
          </div>
          <ul v-if="weak.length" class="plan-weak">
            <li v-for="item in weak" :key="item.lesson.id">
              <span class="plan-weak-icon"><SkillIcon :name="item.skill" :size="16" /></span>
              <div>
                <strong>{{ item.lesson.title }}</strong>
                <small>{{ skillLabels[item.skill] }} · {{ item.right }}/{{ item.attempted }} benar</small>
              </div>
              <span class="plan-acc" :class="`tone-${accuracyTone(item.accuracy)}`">{{ percent(item.accuracy) }}</span>
              <RouterLink :to="item.to" class="plan-link">Latih</RouterLink>
            </li>
          </ul>
          <p v-else class="plan-muted">{{ totalAnswered ? 'Tidak ada materi di bawah 80%. Mantap!' : 'Kerjakan latihan di learning path dulu — analisis muncul setelah kamu menjawab beberapa soal.' }}</p>
        </section>
      </div>

      <section class="plan-block">
        <div class="plan-heading">
          <div><span class="plan-eyebrow">ANALISIS</span><h2>Akurasi per materi</h2></div>
          <span class="plan-pill">{{ totalAnswered }} soal dijawab</span>
        </div>
        <div class="plan-skills">
          <article v-for="skill in stats" :key="skill.path.id" class="plan-skill" :class="`plan-skill-${skill.path.id}`">
            <header>
              <span class="plan-skill-icon"><SkillIcon :name="skill.path.id" :size="18" /></span>
              <h3>{{ skill.path.label }}</h3>
              <span class="plan-acc" :class="`tone-${accuracyTone(skill.accuracy)}`">{{ percent(skill.accuracy) }}</span>
            </header>
            <ul>
              <li v-for="item in [...skill.lessons, ...skill.extras]" :key="item.lesson.id">
                <RouterLink :to="item.to" class="plan-row" :class="{ 'plan-row-pkg': item.fromPackages }">
                  <span class="plan-row-title">
                    <i v-if="item.done" class="plan-done" title="Materi selesai">✓</i>{{ item.lesson.title }}
                  </span>
                  <span class="plan-bar"><span :class="`tone-${accuracyTone(item.accuracy)}`" :style="{ width: `${item.accuracy === null ? 0 : Math.max(4, item.accuracy * 100)}%` }" /></span>
                  <span class="plan-row-meta" :title="item.pkgAnswered ? `${item.answered} soal materi + ${item.pkgAnswered} soal paket/Full Test` : ''">{{ item.attempted ? percent(item.accuracy) : 'belum' }}</span>
                </RouterLink>
              </li>
            </ul>
          </article>
        </div>
        <p class="plan-muted plan-legend"><span class="dot tone-good" /> ≥ 80% kuat <span class="dot tone-mid" /> 60–79% cukup <span class="dot tone-low" /> &lt; 60% perlu latihan. Akurasi menggabungkan jawaban terakhirmu di soal materi, paket latihan, dan Full Test (dikelompokkan per tipe soal).</p>
      </section>
    </div>
  </main>
</template>
