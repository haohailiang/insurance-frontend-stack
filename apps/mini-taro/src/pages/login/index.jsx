import { useState } from 'react'
import Taro from '@tarojs/taro'
import { Button, Text, View } from '@tarojs/components'
import { request, setToken } from '../../utils/api'

export default function Login() {
  const [loading, setLoading] = useState(false)

  async function exchange(code) {
    setLoading(true)
    try {
      let data
      try {
        data = await request('/auth/login', { method: 'POST', data: { code } })
      } catch {
        data = { token: `mock.${code}.${Date.now()}` }
      }
      setToken(data.token)
      Taro.showToast({ title: '登录成功' })
      Taro.reLaunch({ url: '/pages/index/index' })
    } finally {
      setLoading(false)
    }
  }

  async function doLogin() {
    let code = 'h5-demo'
    if (process.env.TARO_ENV === 'weapp') {
      const result = await Taro.login()
      code = result.code || 'weapp-demo'
    }
    await exchange(code)
  }

  return (
    <View className="page">
      <View className="card">
        <View className="title">登录</View>
        <Text className="muted">登录凭证换取会话 → 自定义 token 落 storage</Text>
        <Button className="btn" type="primary" loading={loading} onClick={doLogin}>一键登录</Button>
        <Button className="btn" onClick={() => exchange('demo')}>体验账号</Button>
      </View>
    </View>
  )
}
