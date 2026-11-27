<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 22 },
})

const key = computed(() => {
  const n = props.name.toLowerCase().replace('_', '-')
  if (n.startsWith('listen')) return 'listening'
  if (n.startsWith('struct') || n.startsWith('written')) return 'structure'
  if (n.startsWith('read')) return 'reading'
  if (n.startsWith('full')) return 'full-test'
  if (n.startsWith('learn')) return 'learn'
  if (n.startsWith('user') || n.startsWith('profile')) return 'user'
  if (n.startsWith('lock') || n.startsWith('pass')) return 'lock'
  return 'spark'
})
</script>

<template>
  <svg
    class="skill-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.9"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="key === 'listening'">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="5" height="7" rx="2" />
      <rect x="16" y="14" width="5" height="7" rx="2" />
    </template>
    <template v-else-if="key === 'structure'">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </template>
    <template v-else-if="key === 'reading'">
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z" />
    </template>
    <template v-else-if="key === 'full-test'">
      <path d="M8 21h8M12 17v4" />
      <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
      <path d="M17 6h3v1a3 3 0 0 1-3 3M7 6H4v1a3 3 0 0 0 3 3" />
    </template>
    <template v-else-if="key === 'learn'">
      <path d="m2 9 10-5 10 5-10 5Z" />
      <path d="M6 11v5c3 2.5 9 2.5 12 0v-5" />
    </template>
    <template v-else-if="key === 'user'">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </template>
    <template v-else-if="key === 'lock'">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </template>
    <template v-else>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </template>
  </svg>
</template>
