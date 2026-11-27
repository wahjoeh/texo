<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabase'

const router = useRouter()
const user = ref(null)
const menuOpen = ref(false)
let authSubscription

const username = computed(() => user.value?.user_metadata?.username || user.value?.email?.split('@')[0] || 'Pengguna')
const displayName = computed(() => user.value?.user_metadata?.full_name || username.value)
const initials = computed(() => displayName.value.slice(0, 1).toUpperCase())

onMounted(async () => {
  if (!supabase) return
  const { data } = await supabase.auth.getSession()
  user.value = data.session?.user ?? null
  const { data: authData } = supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null
  })
  authSubscription = authData.subscription
})

onUnmounted(() => authSubscription?.unsubscribe())

async function signOut() {
  await supabase.auth.signOut()
  menuOpen.value = false
  await router.replace('/login')
}
</script>

<template>
  <header v-if="user" class="app-header">
    <RouterLink to="/" class="brand" aria-label="Ke dashboard">
      <span class="brand-mark">T</span>
      <span class="brand-name">TEXO <span>TEP Exercise Online</span></span>
    </RouterLink>

    <nav class="app-nav" aria-label="Navigasi utama">
      <RouterLink to="/" class="app-nav-link" exact-active-class="is-active">Dashboard</RouterLink>
      <RouterLink to="/plan" class="app-nav-link" active-class="is-active">Rencanaku</RouterLink>
      <RouterLink to="/learn" class="app-nav-link" active-class="is-active">Belajar</RouterLink>
      <RouterLink to="/full-test" class="app-nav-link" active-class="is-active">Full Test</RouterLink>
    </nav>

    <div class="account-area">
      <button
        class="account-trigger"
        type="button"
        :aria-expanded="menuOpen"
        aria-haspopup="menu"
        @click="menuOpen = !menuOpen"
      >
        <span class="account-avatar">{{ initials }}</span>
        <span class="account-copy">
          <strong>{{ displayName }}</strong>
          <small>Akun saya</small>
        </span>
        <svg class="chevron" :class="{ 'chevron-open': menuOpen }" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <div v-if="menuOpen" class="account-menu" role="menu">
        <div class="menu-identity">
          <strong>{{ displayName }}</strong>
          <span>@{{ username }} · {{ user.email }}</span>
        </div>
        <RouterLink to="/" role="menuitem" @click="menuOpen = false">Dashboard</RouterLink>
        <RouterLink to="/plan" role="menuitem" @click="menuOpen = false">Rencanaku</RouterLink>
        <RouterLink to="/learn" role="menuitem" @click="menuOpen = false">Belajar</RouterLink>
        <RouterLink to="/profile" role="menuitem" @click="menuOpen = false">Atur Profil</RouterLink>
        <button type="button" role="menuitem" @click="signOut">Keluar</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header{height:72px;position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:24px;padding:0 clamp(16px,5vw,72px);background:color-mix(in srgb,#fff 78%,transparent);backdrop-filter:saturate(1.6) blur(16px);-webkit-backdrop-filter:saturate(1.6) blur(16px);border-bottom:1px solid var(--tx-line)}
.brand{display:inline-flex;align-items:center;gap:11px;color:var(--tx-ink);text-decoration:none}
.brand-mark{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:var(--tx-grad);color:#fff;font-family:var(--tx-display);font-size:20px;font-weight:800;box-shadow:0 6px 16px -4px #5b4bff80,inset 0 1px #ffffff40;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.brand:hover .brand-mark{transform:rotate(-8deg) scale(1.06)}
.brand-name{display:grid;font-family:var(--tx-display);font-size:18px;font-weight:800;letter-spacing:-.02em;line-height:1.05}
.brand-name span{color:var(--tx-muted);font-family:var(--tx-sans);font-size:10px;font-weight:600;letter-spacing:.02em}
.app-nav{display:flex;gap:4px;margin:0 auto;padding:4px;border:1px solid var(--tx-line);border-radius:999px;background:#ffffffb0}
.app-nav-link{padding:8px 16px;border-radius:999px;color:var(--tx-muted);font-size:13px;font-weight:600;text-decoration:none;transition:color .2s,background .2s}
.app-nav-link:hover{color:var(--tx-ink);background:var(--tx-soft)}
.app-nav-link.is-active{background:var(--tx-ink);color:#fff;box-shadow:0 4px 12px -4px #0c123080}
.account-area{position:relative}
.account-trigger{display:flex;align-items:center;gap:10px;padding:5px 10px 5px 5px;border:1px solid var(--tx-line);border-radius:999px;background:#fff;color:var(--tx-ink);text-align:left;cursor:pointer;transition:border-color .2s,box-shadow .2s}
.account-trigger:hover,.account-trigger[aria-expanded=true]{border-color:#c9c3ff;box-shadow:0 6px 18px -6px #5b4bff40}
.account-avatar{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--tx-grad);color:#fff;font-size:14px;font-weight:800}
.account-copy{display:grid;gap:1px;min-width:90px}
.account-copy strong{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.account-copy small{color:var(--tx-muted);font-size:11px}
.chevron{width:17px;height:17px;color:var(--tx-muted);transition:transform .2s}
.chevron-open{transform:rotate(180deg)}
.account-menu{position:absolute;top:calc(100% + 10px);right:0;width:250px;padding:8px;background:#fff;border:1px solid var(--tx-line);border-radius:18px;box-shadow:0 24px 48px -12px #0c123033;animation:tx-pop .18s ease-out}
.menu-identity{display:grid;gap:4px;padding:12px 12px 14px;border-bottom:1px solid var(--tx-line)}
.menu-identity strong{font-size:13px;color:var(--tx-ink)}
.menu-identity span{overflow:hidden;text-overflow:ellipsis;color:var(--tx-muted);font-size:12px;white-space:nowrap}
.account-menu a,.account-menu button{width:100%;display:block;padding:10px 12px;border:0;border-radius:10px;background:transparent;color:var(--tx-ink-2);text-align:left;text-decoration:none;font:inherit;font-size:13px;font-weight:500;cursor:pointer}
.account-menu a:hover,.account-menu button:hover{background:var(--tx-soft)}
.account-menu button{color:#d63c4f}
@media(max-width:760px){.app-nav{display:none}.app-header{justify-content:space-between}}
@media(max-width:540px){.app-header{height:64px}.account-copy{min-width:0}.account-copy strong{max-width:90px}.account-copy small{display:none}.brand-name span{display:none}}
</style>
