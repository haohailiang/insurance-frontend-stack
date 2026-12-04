import { reactive } from 'vue'
import { fetchMenus, fetchPermissions, getToken, login as apiLogin, removeToken } from '../api'

export const auth = reactive({
  token: getToken(),
  userInfo: null,
  role: 'admin',
  menus: [],
  codes: [],
  loaded: false
})

export async function login(role) {
  const data = await apiLogin(role)
  auth.token = data.token
  auth.userInfo = data.userInfo
  auth.role = data.userInfo?.role || role
  auth.loaded = false
  return data
}

export function hasPermission(code) {
  if (!code) return true
  return auth.codes.includes(code)
}

export async function loadPermissions() {
  if (auth.loaded) return
  const [menus, codes] = await Promise.all([
    fetchMenus(auth.role),
    fetchPermissions(auth.role)
  ])
  auth.menus = menus
  auth.codes = codes
  auth.loaded = true
}

export function logout() {
  removeToken()
  auth.token = ''
  auth.userInfo = null
  auth.menus = []
  auth.codes = []
  auth.loaded = false
}
