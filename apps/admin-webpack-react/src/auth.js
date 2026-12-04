import { useSyncExternalStore } from 'react'
import { getToken, fetchMenus, fetchPermissions, login as apiLogin } from './api'

let state = {
  token: getToken(),
  role: 'admin',
  userInfo: null,
  menus: [],
  codes: [],
  loaded: false
}
const listeners = new Set()
const emit = () => listeners.forEach((listener) => listener())

export const authStore = {
  subscribe(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot() {
    return state
  },
  async login(role) {
    const data = await apiLogin(role)
    state = { ...state, token: data.token, userInfo: data.userInfo, role: data.userInfo?.role || role, loaded: false }
    emit()
    return data
  },
  async loadPermissions() {
    if (state.loaded) return
    const [menus, codes] = await Promise.all([fetchMenus(state.role), fetchPermissions(state.role)])
    state = { ...state, menus, codes, loaded: true }
    emit()
  },
  logout() {
    localStorage.removeItem('xinzhi_react_token')
    state = { ...state, token: '', menus: [], codes: [], loaded: false, userInfo: null }
    emit()
  }
}

export function useAuth() {
  return useSyncExternalStore(authStore.subscribe, authStore.getSnapshot)
}

export function hasPermission(code, auth) {
  return !code || auth.codes.includes(code)
}
