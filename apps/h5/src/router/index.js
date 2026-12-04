import { createRouter, createWebHashHistory } from 'vue-router'
import { getToken } from '../api'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', name: 'Login', component: () => import('../views/Login.vue'), meta: { public: true } },
    { path: '/', name: 'Home', component: Home, meta: { title: '保单服务' } },
    { path: '/policy/list', name: 'PolicyList', component: () => import('../views/PolicyList.vue'), meta: { title: '保单查询' } },
    { path: '/policy/detail/:policyNo', name: 'PolicyDetail', component: () => import('../views/PolicyDetail.vue'), meta: { title: '保单详情' } },
    { path: '/claim/report', name: 'ClaimReport', component: () => import('../views/ClaimReport.vue'), meta: { title: '理赔报案' } }
  ]
})

router.beforeEach((to) => {
  if (to.meta.public) return true
  if (!getToken()) return { path: '/login', query: { redirect: to.fullPath } }
  document.title = `${to.meta.title || '保单服务'} · 新致`
  return true
})

export default router
