import { useEffect } from 'react'
import { Navigate, useRoutes } from 'react-router-dom'
import { authStore, hasPermission, useAuth } from './auth'
import Layout from './views/Layout'
import Login from './views/Login'
import Dashboard from './views/Dashboard'
import PolicyList from './views/PolicyList'
import Claim from './views/Claim'
import SystemPage from './views/SystemPage'
import Lowcode from './views/Lowcode'
import Forbidden from './views/Forbidden'

const dynamicPages = [
  { path: 'policy/list', component: PolicyList, permission: 'policy:list' },
  { path: 'policy/claim', component: Claim, permission: 'policy:claim' },
  { path: 'system/user', component: SystemPage, permission: 'system:user' },
  { path: 'system/role', component: SystemPage, permission: 'system:role' },
  { path: 'lowcode', component: Lowcode, permission: 'lowcode:view' }
]

export default function App() {
  const auth = useAuth()

  useEffect(() => {
    if (auth.token) authStore.loadPermissions()
  }, [auth.token])

  const dynamicRoutes = dynamicPages
    .filter((page) => hasPermission(page.permission, auth))
    .map((page) => {
      const Component = page.component
      return { path: page.path, element: <Component /> }
    })

  return useRoutes([
    { path: '/login', element: <Login /> },
    { path: '/403', element: <Forbidden /> },
    {
      path: '/',
      element:
        auth.token && auth.loaded ? <Layout /> : auth.token ? <div className="loading">权限加载中…</div> : <Navigate to="/login" replace />,
      children: [
        { index: true, element: <Navigate to="/dashboard" replace /> },
        { path: 'dashboard', element: <Dashboard /> },
        ...dynamicRoutes
      ]
    },
    { path: '*', element: <Forbidden /> }
  ])
}
