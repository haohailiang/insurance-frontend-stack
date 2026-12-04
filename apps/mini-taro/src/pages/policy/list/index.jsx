import { useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { Input, ScrollView, Text, View } from '@tarojs/components'
import { createPolicyRows, diffSetData, filterPolicies } from '@portfolio/shared'

const all = createPolicyRows(2000)

export default function PolicyList() {
  const [keyword, setKeyword] = useState('')
  const [scrollTop, setScrollTop] = useState(0)
  const filtered = useMemo(() => filterPolicies(all, keyword), [keyword])
  const visible = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / 48) - 5)
    return filtered.slice(start, start + 30)
  }, [filtered, scrollTop])

  function onScroll(event) {
    const patch = diffSetData({ scrollTop }, { scrollTop: event.detail.scrollTop })
    if (patch.scrollTop !== undefined) setScrollTop(patch.scrollTop)
  }

  return (
    <View className="page">
      <View className="card">
        <Input className="search" placeholder="搜索保单号" onInput={(e) => setKeyword(e.detail.value)} />
        <ScrollView className="list" scrollY style={{ height: '760rpx' }} onScroll={onScroll}>
          {visible.map((row) => (
            <View
              key={row.id}
              className="row"
              onClick={() => Taro.navigateTo({ url: `/pages/policy/detail/index?policyNo=${row.policyNo}` })}
            >
              <Text>{row.policyNo}</Text>
              <Text className="muted">{row.product}</Text>
            </View>
          ))}
        </ScrollView>
        <Text className="muted">长列表回收：仅渲染可视窗口 {visible.length} 项</Text>
      </View>
    </View>
  )
}
