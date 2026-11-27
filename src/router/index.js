import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
const ReadingPackageView = () => import('../views/ReadingPackageView.vue')
const ReadingView = () => import('../views/ReadingView.vue')
const ListeningPackageView = () => import('../views/ListeningPackageView.vue')
const ListeningView = () => import('../views/ListeningView.vue')
const StructurePackageView = () => import('../views/StructurePackageView.vue')
const StructureView = () => import('../views/StructureView.vue')
const FullTestPackageView = () => import('../views/FullTestPackageView.vue')
const FullTestView = () => import('../views/FullTestView.vue')
const ResultView = () => import('../views/ResultView.vue')
const FullResultView = () => import('../views/FullResultView.vue')
import LoginView from '../views/LoginView.vue'
const ProfileView = () => import('../views/ProfileView.vue')
const LearnView = () => import('../views/LearnView.vue')
const LearnPathView = () => import('../views/LearnPathView.vue')
const PlanView = () => import('../views/PlanView.vue')
const ReviewView = () => import('../views/ReviewView.vue')
const TestReviewView = () => import('../views/TestReviewView.vue')
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: '/login', component: LoginView },
    { path: '/profile', component: ProfileView, meta: { requiresAuth: true } },
    { path: '/plan', component: PlanView, meta: { requiresAuth: true } },
    { path: '/plan/review', component: ReviewView, meta: { requiresAuth: true } },
    { path: '/pembahasan', component: TestReviewView, meta: { requiresAuth: true } },
    { path: '/learn', component: LearnView, meta: { requiresAuth: true } },
    { path: '/learn/:skill', component: LearnPathView, meta: { requiresAuth: true, hasPageHeader: true } },
    { path: '/learn/:skill/:lessonId', component: LearnPathView, meta: { requiresAuth: true, hasPageHeader: true } },
    {
      path: '/',
      component: HomeView, meta: { requiresAuth: true }
    },

    {
      path: '/listening',
      component: ListeningPackageView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/reading',
      component: ReadingPackageView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/reading/:packageId',
      component: ReadingView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/listening/:packageId',
      component: ListeningView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/structure',
      component: StructurePackageView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/structure/:packageId',
      component: StructureView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/result',
      component: ResultView, meta: { requiresAuth: true }
    },

    {
      path: '/full-test',
      component: FullTestPackageView, meta: { requiresAuth: true, hasPageHeader: true }
    },

    {
      path: '/full-result',
      component: FullResultView, meta: { requiresAuth: true }
    },
    
    {
      path: '/full-test/:packageId',
      component: FullTestView, meta: { requiresAuth: true, hasPageHeader: true }
    }

  ]
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return true
  if (!isSupabaseConfigured) return { path: '/login', query: { redirect: to.fullPath } }
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return { path: '/login', query: { redirect: to.fullPath } }
  return true
})

export default router
