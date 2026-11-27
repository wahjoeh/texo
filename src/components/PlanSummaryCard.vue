<script setup>
import { computed, onMounted, ref } from 'vue'
import { buildDailyPlan, daysUntil, lessonStats, loadStudyData, readTarget, reviewQueue } from '../lib/study'

const loading = ref(true)
const data = ref({})
const target = computed(() => readTarget(data.value.user))
const queue = computed(() => reviewQueue(data.value))
const plan = computed(() => buildDailyPlan(data.value, {
  stats: lessonStats(data.value.answers, data.value.completed, data.value.pkgAnswers),
  queue: queue.value,
  target: target.value,
}))
const daysLeft = computed(() => daysUntil(target.value.examDate))
const firstTask = computed(() => plan.value[0] ?? null)

onMounted(async () => {
  data.value = await loadStudyData()
  loading.value = false
})
</script>

<template>
  <section class="plan-summary" aria-label="Rencana belajar hari ini">
    <div class="plan-summary-main">
      <span class="plan-summary-kicker">RENCANA HARI INI</span>
      <strong v-if="loading">Menyusun rencanamu…</strong>
      <strong v-else-if="firstTask">{{ firstTask.title }}</strong>
      <strong v-else>Semua beres untuk hari ini 🎉</strong>
      <p v-if="!loading">
        <template v-if="target.score">Target <b>{{ target.score }}</b><template v-if="daysLeft !== null && daysLeft >= 0"> · ujian {{ daysLeft === 0 ? 'hari ini' : `${daysLeft} hari lagi` }}</template> · </template>
        <template v-else>Belum ada target skor · </template>
        {{ queue.due.length }} soal siap diulang · {{ plan.length }} tugas
      </p>
    </div>
    <div class="plan-summary-actions">
      <RouterLink v-if="firstTask" :to="firstTask.to" class="plan-summary-btn primary">Kerjakan sekarang</RouterLink>
      <RouterLink to="/plan" class="plan-summary-btn">{{ target.score ? 'Lihat rencana' : 'Tetapkan target' }}</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.plan-summary {
  display: flex; align-items: center; gap: 20px; flex-wrap: wrap;
  padding: 18px 22px; border-radius: 22px; border: 1px solid var(--tx-line);
  background: linear-gradient(120deg, #ffffff 0%, #f4f1ff 100%);
  box-shadow: var(--tx-shadow-sm); font-family: var(--tx-sans);
}
.plan-summary-main { flex: 1; min-width: 220px; display: grid; gap: 3px; }
.plan-summary-kicker { font-size: 11px; font-weight: 800; letter-spacing: .16em; color: var(--tx-brand); }
.plan-summary-main strong { font-family: var(--tx-display); font-size: 19px; color: var(--tx-ink); }
.plan-summary-main p { margin: 0; font-size: 13.5px; color: var(--tx-muted); }
.plan-summary-main b { color: var(--tx-ink); }
.plan-summary-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.plan-summary-btn {
  padding: 10px 16px; border-radius: 12px; border: 1px solid var(--tx-line); background: #fff;
  color: var(--tx-ink); font-weight: 700; font-size: 14px; text-decoration: none;
}
.plan-summary-btn.primary { background: var(--tx-ink); border-color: transparent; color: #fff; }
.plan-summary-btn:hover { transform: translateY(-1px); }
@media (max-width: 560px) {
  .plan-summary { padding: 16px; }
  .plan-summary-actions, .plan-summary-btn { flex: 1; text-align: center; }
}
</style>
