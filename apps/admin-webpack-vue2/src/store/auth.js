import Vue from 'vue'
import { getToken, fetchMenus, fetchPermissions, login as apiLogin } from '../api'

export const auth = Vue.observable({
  token: getToken(),
  role: 'admin',
  userInfo: null,
  menus: [],
  codes: [],
  loaded: false
})

export function hasPermission(code) {
  return !code || auth.codes.includes(code)
}

export async function login(role) {
  const data = await apiLogin(role)
  auth.token = data.token
  auth.userInfo = data.userInfo
  auth.role = data.userInfo?.role || role
  auth.loaded = false
  return data
}

export async function loadPermissions() {
  if (auth.loaded) return
  const [menus, codes] = await Promise.all([fetchMenus(auth.role), fetchPermissions(auth.role)])
  auth.menus = menus
  auth.codes = codes
  auth.loaded = true
}

export function logout() {
  localStorage.removeItem('xinzhi_vue2_token')
  auth.token = ''
  auth.menus = []
  auth.codes = []
  auth.loaded = false
}
