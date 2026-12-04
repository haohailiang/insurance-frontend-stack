<template>
  <view class="page">
    <view class="card">
      <view class="title">理赔报案</view>
      <input v-model="policyNo" class="field" placeholder="保单号" />
      <input v-model="reason" class="field" placeholder="出险原因" />
      <button class="primary" type="primary" :loading="uploading" @click="submit">选择图片并上传</button>
      <view class="muted">分片进度：{{ done }} / {{ total }}</view>
      <view class="muted">失败后按 uploadId 从 storage 续传，不重复上传已完成分片</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { chooseAndUpload } from '../../../utils/upload'

const policyNo = ref('')
const reason = ref('')
const uploading = ref(false)
const done = ref(0)
const total = ref(0)

async function submit() {
  uploading.value = true
  try {
    await chooseAndUpload((current, count) => {
      done.value = current
      total.value = count
    })
    uni.showToast({ title: '报案材料上传完成' })
  } catch (error) {
    uni.showToast({ title: error.message || '上传失败', icon: 'none' })
  } finally {
    uploading.value = false
  }
}
</script>

<style scoped>
.field { height: 72rpx; background: #f1f5f9; border-radius: 12rpx; padding: 0 20rpx; margin-bottom: 16rpx; }
</style>
