const TOKEN_KEY = 'xinzhi_h5_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: getToken() ? `Bearer ${getToken()}` : ''
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  })
  const json = await response.json()
  if (json.code !== 0) throw new Error(json.message || '请求失败')
  return json.data
}
