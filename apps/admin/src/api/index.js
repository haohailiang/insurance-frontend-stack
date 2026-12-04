import {
  createPolicyRows,
  dashboardSummary,
  filterPolicies,
  menusForRole,
  PERMISSION_CODES
} from '@portfolio/shared'

const TOKEN_KEY = 'xinzhi_admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    method: options.method || 'GET',
    signal: options.signal,
    headers: {
      'Content-Type': 'application/json',
      Authorization: getToken() ? `Bearer ${getToken()}` : '',
      ...options.headers
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  })
  const json = await response.json()
  if (json.code !== 0) {
    const error = new Error(json.message || '请求失败')
    error.code = json.code
    throw error
  }
  return json.data
}

async function withFallback(remote, fallbackFactory) {
  try {
    return await remote
  } catch (error) {
    if (error.name === 'AbortError') throw error
    return typeof fallbackFactory === 'function' ? fallbackFactory() : fallbackFactory
  }
}

export function login(role = 'admin') {
  return withFallback(
    request('/auth/login', { method: 'POST', body: { code: role } }).then((data) => {
      setToken(data.token)
      return data
    }),
    () => {
      const token = `mock.${role}.${Date.now()}`
      setToken(token)
      return { token, userInfo: { name: role === 'admin' ? '管理员' : '普通用户', role } }
    }
  )
}

export function fetchMenus(role) {
  return withFallback(request('/auth/menus'), () => menusForRole(role))
}

export function fetchPermissions(role) {
  return withFallback(request('/auth/permissions'), () => PERMISSION_CODES[role] || PERMISSION_CODES.user)
}

export function fetchDashboard() {
  return withFallback(request('/dashboard'), () => dashboardSummary())
}

export async function fetchPolicies({ keyword = '', signal } = {}) {
  const local = () => filterPolicies(createPolicyRows(100000), keyword)
  return withFallback(
    request(`/policies?keyword=${encodeURIComponent(keyword)}`, { signal }).then((data) => data.rows),
    local
  )
}

export function healthProbe() {
  return withFallback(request('/health'), () => ({ status: 'mock' }))
}
