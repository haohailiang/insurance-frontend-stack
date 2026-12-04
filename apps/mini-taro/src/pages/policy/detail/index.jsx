import { useRouter } from '@tarojs/taro'
import { Text, View } from '@tarojs/components'

export default function PolicyDetail() {
  const router = useRouter()
  const policyNo = router.params.policyNo || 'P202600000001'

  return (
    <View className="page">
      <View className="card">
        <View className="title">保单详情</View>
        <View className="row"><Text>保单号</Text><Text>{policyNo}</Text></View>
        <View className="row"><Text>状态</Text><Text>生效中</Text></View>
        <View className="row"><Text>保障责任</Text><Text>重疾 / 医疗 / 意外</Text></View>
      </View>
    </View>
  )
}
