import { useState } from 'react'
import Taro from '@tarojs/taro'
import { Button, Input, Text, View } from '@tarojs/components'
import { chooseAndUpload } from '../../../utils/upload'

export default function ClaimReport() {
  const [policyNo, setPolicyNo] = useState('')
  const [progress, setProgress] = useState({ done: 0, total: 0 })
  const [loading, setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    try {
      await chooseAndUpload((done, total) => setProgress({ done, total }))
      Taro.showToast({ title: '报案材料上传完成' })
    } catch (error) {
      Taro.showToast({ title: error.message || '上传失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <View className="page">
      <View className="card">
        <View className="title">理赔报案</View>
        <Input className="search" placeholder="保单号" value={policyNo} onInput={(e) => setPolicyNo(e.detail.value)} />
        <Button className="btn" type="primary" loading={loading} onClick={submit}>选择图片并上传</Button>
        <Text className="muted">分片进度：{progress.done} / {progress.total}</Text>
      </View>
    </View>
  )
}
