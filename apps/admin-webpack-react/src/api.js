import { createPolicyRows, filterPolicies, menusForRole, PERMISSION_CODES } from '@portfolio/shared'

const TOKEN_KEY = 'xinzhi_react_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

async function withFallback(remote, fallback) {
  try {
    return await remote
  } catch (error) {
    return fallback()
  }
}

function request(path, options = {}) {
  return fetch(`/api${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: getToken() ? `Bearer ${getToken()}` : ''
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  })
    .then((response) => response.json())
    .then((json) => {
      if (json.code !== 0) throw new Error(json.message)
      return json.data
    })
}

export function login(role) {
  return withFallback(
    request('/auth/login', { method: 'POST', body: { code: role } }).then((data) => {
      localStorage.setItem(TOKEN_KEY, data.token)
      return data
    }),
    () => {
      const token = `mock.react.${role}`
      localStorage.setItem(TOKEN_KEY, token)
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

export function fetchPolicies(keyword) {
  return withFallback(
    request(`/policies?keyword=${encodeURIComponent(keyword)}`).then((data) => data.rows),
    () => filterPolicies(createPolicyRows(100000), keyword)
  )
}
