import Taro from '@tarojs/taro'

const TOKEN_KEY = 'xinzhi_taro_token'

export function getToken() {
  return Taro.getStorageSync(TOKEN_KEY) || ''
}

export function setToken(token) {
  Taro.setStorageSync(TOKEN_KEY, token)
}

export async function request(path, options = {}) {
  const response = await Taro.request({
    url: `/api${path}`,
    method: options.method || 'GET',
    data: options.data,
    header: { Authorization: getToken() ? `Bearer ${getToken()}` : '', 'Content-Type': 'application/json' }
  })
  const body = response.data || {}
  if (body.code !== 0) throw new Error(body.message || '请求失败')
  return body.data
}
