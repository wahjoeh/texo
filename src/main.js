import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// Page styles share class names (exam layout, options, headers) and were written
// to load together, so keep them global in their original order even though the
// page components themselves are lazy-loaded.
import './assets/home.css'
import './assets/home-test-theme.css'
import './assets/reading-package.css'
import './assets/exam-responsive.css'
import './assets/reading.css'
import './assets/listening.css'
import './assets/structure.css'
import './assets/full-test.css'
import './assets/result.css'
import './assets/full-result.css'
import './assets/learn.css'
import './assets/learning-theme.css'
import './assets/texo-theme.css'
import { inject } from '@vercel/analytics'

const app = createApp(App)

app.use(router)
app.mount('#app')

inject()