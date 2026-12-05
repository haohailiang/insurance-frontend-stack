import Vue from 'vue';
import Router from 'vue-router';
import { auth, loadPermissions } from '../store/auth';
import { getToken } from '../api';
import Layout from '../views/Layout.vue';

Vue.use(Router);

const components = {
  '/policy/list': () => import('../views/PolicyList.vue'),
  '/policy/claim': () => import('../views/Claim.vue'),
  '/system/user': () => import('../views/SystemPage.vue'),
  '/system/role': () => import('../views/SystemPage.vue'),
  '/lowcode': () => import('../views/Lowcode.vue')
};

const router = new Router({
  mode: 'history',
  routes: [
    { path: '/login', component: () => import('../views/Login.vue'), meta: { public: true } },
    { path: '/403', component: () => import('../views/Forbidden.vue'), meta: { public: true } },
    {
      path: '/',
      name: 'Layout',
      component: Layout,
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          component: () => import('../views/Dashboard.vue'),
          meta: { title: '工作台', permission: 'dashboard:view' }
        }
      ]
    }
  ]
});

function menuToRoutes(menus) {
  return menus.flatMap((menu) => {
    const own = components[menu.path]
      ? [
          {
            path: menu.path.replace(/^\//, ''),
            name: `Dynamic${menu.id}`,
            component: components[menu.path],
            meta: { title: menu.title, permission: menu.permission }
          }
        ]
      : [];
    return [...own, ...(menu.children ? menuToRoutes(menu.children) : [])];
  });
}

function addDynamicRoute(route) {
  if (router.getRoutes().some((item) => item.name === route.name)) return false;
  router.matcher.addRoute('Layout', route);
  return true;
}

router.beforeEach(async (to, from, next) => {
  auth.token = getToken();
  if (to.meta.public) return next();
  if (!auth.token) return next({ path: '/login', query: { redirect: to.fullPath } });
  if (!auth.loaded) {
    await loadPermissions();
    let addedRoute = false;
    for (const route of menuToRoutes(auth.menus)) {
      if (addDynamicRoute(route)) addedRoute = true;
    }
    if (addedRoute && to.matched.length === 0) return next({ ...to, replace: true });
    return next();
  }
  if (to.meta.permission && !auth.codes.includes(to.meta.permission)) return next('/403');
  next();
});

export default router;
