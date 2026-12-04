const TOKEN_KEY = 'xinzhi_mini_token'

export function getToken() {
  return uni.getStorageSync(TOKEN_KEY) || ''
}

export function setToken(token) {
  uni.setStorageSync(TOKEN_KEY, token)
}

export async function request(path, options = {}) {
  const response = await uni.request({
    url: `/api${path}`,
    method: options.method || 'GET',
    data: options.data,
    header: { Authorization: getToken() ? `Bearer ${getToken()}` : '', 'Content-Type': 'application/json' }
  })
  const body = response[1]?.data || {}
  if (body.code !== 0) throw new Error(body.message || '请求失败')
  return body.data
}
