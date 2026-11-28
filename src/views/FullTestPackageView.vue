<script setup>
import logo from '../assets/logo.png'
import AccountMenu from '../components/AccountMenu.vue'
import SkillIcon from '../components/SkillIcon.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const packages = [
  {
    id: 'paket-soal-1',
    title: 'Paket Soal 1',
    description: 'Listening + Structure + Reading'
  },
  {
    id: 'paket-soal-2',
    title: 'Paket Soal 2',
    description: 'Listening + Structure + Reading'
  }
]

const openPackage = packageId => {
  sessionStorage.removeItem('fullListeningCorrect')
  sessionStorage.removeItem('fullStructureCorrect')
  sessionStorage.removeItem('fullReadingCorrect')
  sessionStorage.setItem('fullTestAttemptId', crypto.randomUUID())
  router.push(`/listening/${packageId}?fullTest=true`)
}
</script>

<template>
  <header class="cbt-header">
    <div class="header-left">
      <div class="logo-box">
        <img :src="logo" class="logo-image">
      </div>

      <div>
        <h1 class="header-title">
          Full Simulation
        </h1>

        <p class="header-subtitle">
          TEP Exercise Online
        </p>
      </div>
    </div>
    <div class="header-right"><AccountMenu /></div>
  </header>

  <div class="package-page">
    <div class="package-wrapper">
      <RouterLink to="/" class="tx-back-link">← Kembali ke Dashboard</RouterLink>

      <h2 class="page-title">
        Pilih Paket Full Test
      </h2>

      <div class="package-grid">

        <div
          v-for="pkg in packages"
          :key="pkg.id"
          class="package-card"
          @click="openPackage(pkg.id)"
        >

          <div class="package-icon"><SkillIcon name="full-test" :size="24" /></div>

          <h3>{{ pkg.title }}</h3>

          <p>{{ pkg.description }}</p>

          <button class="start-btn">
            Mulai Full Test
          </button>

        </div>

      </div>

    </div>
  </div>
</template>

<style src="../assets/reading-package.css"></style>
<style src="../assets/exam-responsive.css"></style>
<style src="../assets/home-test-theme.css"></style>
