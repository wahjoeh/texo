import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/texo-theme.css'
import { inject } from '@vercel/analytics'

const app = createApp(App)

app.use(router)
app.mount('#app')

inject()