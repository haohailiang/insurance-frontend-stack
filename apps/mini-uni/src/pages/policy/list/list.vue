<template>
  <view class="page">
    <view class="card">
      <input v-model="keyword" class="search" placeholder="搜索保单号" @confirm="refresh" />
      <scroll-view scroll-y class="list" :style="{ height: '760rpx' }" @scroll="onScroll">
        <view v-for="item in visibleItems" :key="item.id" class="row" @click="detail(item.policyNo)">
          <text>{{ item.policyNo }}</text>
          <text class="muted">{{ item.product }}</text>
        </view>
      </scroll-view>
      <view class="muted">长列表只渲染可视窗口 {{ visibleItems.length }} 项；setData 仅传 diff 字段</view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { createPolicyRows, diffSetData, filterPolicies } from '@portfolio/shared'

const all = createPolicyRows(2000)
const state = reactive({ scrollTop: 0, keyword: '' })
const keyword = computed({
  get: () => state.keyword,
  set: (value) => Object.assign(state, diffSetData(state, { keyword: value }))
})
const filtered = computed(() => filterPolicies(all, state.keyword))
const visibleItems = computed(() => {
  const start = Math.max(0, Math.floor(state.scrollTop / 48) - 5)
  return filtered.value.slice(start, start + 30)
})

function onScroll(event) {
  const patch = diffSetData(state, { scrollTop: event.detail.scrollTop })
  Object.assign(state, patch)
}

function refresh() {}

function detail(policyNo) {
  uni.navigateTo({ url: `/pages/policy/detail/detail?policyNo=${policyNo}` })
}
</script>

<style scoped>
.search { height: 72rpx; background: #f1f5f9; border-radius: 12rpx; padding: 0 20rpx; margin-bottom: 16rpx; }
.list { overflow: auto; }
</style>
