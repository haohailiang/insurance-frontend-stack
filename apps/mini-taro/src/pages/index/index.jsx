import Taro from '@tarojs/taro'
import { Button, Image, Text, View } from '@tarojs/components'
import { cdnImage } from '@portfolio/shared'
import { getToken } from '../../utils/api'

const go = (url) => Taro.navigateTo({ url })

export default function Index() {
  return (
    <View className="page">
      <View className="card">
        <Image
          className="banner"
          src={cdnImage('https://cdn.example.com/banner-policy.png', 750)}
          mode="widthFix"
        />
        <View className="title">保单查询与理赔报案</View>
        <Text className="muted">{getToken() ? '已登录' : '未登录'} · 编译目标：{process.env.TARO_ENV}</Text>
        <Button className="btn" type="primary" onClick={() => go('/pages/login/index')}>登录</Button>
        <Button className="btn" onClick={() => go('/pages/policy/list/index')}>保单查询（分包）</Button>
        <Button className="btn" onClick={() => go('/pages/claim/report/index')}>理赔报案（分包）</Button>
      </View>
      <View className="card muted">Taro 用条件编译区分微信/H5，运行时由 @tarojs/runtime 适配。</View>
    </View>
  )
}
