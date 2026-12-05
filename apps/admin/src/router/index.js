import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import { auth, loadPermissions } from '../store/auth'
import { getToken } from '../api'
import Layout from '../views/Layout.vue'

const routeComponents = {
  '/dashboard': () => import('../views/Dashboard.vue'),
  '/policy': () => import('../views/PlaceholderGroup.vue'),
  '/policy/list': () => import('../views/PolicyList.vue'),
  '/policy/claim': () => import('../views/Claim.vue'),
  '/system': () => import('../views/PlaceholderGroup.vue'),
  '/system/user': () => import('../views/SystemPage.vue'),
  '/system/role': () => import('../views/SystemPage.vue'),
  '/lowcode': () => import('../views/Lowcode.vue')
}

export const constantRoutes = [
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue'), meta: { public: true } },
  { path: '/403', name: 'Forbidden', component: () => import('../views/Forbidden.vue'), meta: { public: true } },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('../views/NotFound.vue'), meta: { public: true } },
  {
    path: '/',
    name: 'Layout',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: routeComponents['/dashboard'],
        meta: { title: '工作台', permission: 'dashboard:view' }
      }
    ]
  }
]

const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === '1'
const router = createRouter({
  history: isGitHubPages
    ? createWebHashHistory(import.meta.env.BASE_URL)
    : createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes
})

function menuToRoutes(menus) {
  const result = []
  for (const menu of menus) {
    if (routeComponents[menu.path] && menu.path !== '/dashboard') {
      result.push({
        path: menu.path.replace(/^\//, ''),
        name: `Dynamic${menu.id}`,
        component: routeComponents[menu.path],
        meta: { title: menu.title, permission: menu.permission }
      })
    }
    if (menu.children) result.push(...menuToRoutes(menu.children))
  }
  return result
}

export async function registerDynamicRoutes() {
  await loadPermissions()
  for (const route of menuToRoutes(auth.menus)) {
    if (!router.hasRoute(route.name)) router.addRoute('Layout', route)
  }
}

router.beforeEach(async (to) => {
  const token = getToken()
  auth.token = token
  if (to.meta.public) return true
  if (!token) return { path: '/login', query: { redirect: to.fullPath } }

  if (!auth.loaded) {
    await registerDynamicRoutes()
    return { ...to, replace: true }
  }

  if (to.meta.permission && !auth.codes.includes(to.meta.permission)) {
    return '/403'
  }
  return true
})

export default router
