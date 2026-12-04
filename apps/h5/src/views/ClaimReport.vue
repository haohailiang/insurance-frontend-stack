<template>
  <div class="page">
    <div class="card">
      <van-form @submit="submit">
        <van-field v-model="policyNo" label="保单号" placeholder="请输入保单号" />
        <van-field v-model="reason" label="出险原因" placeholder="请描述出险情况" />
        <div style="margin: 14px 0">
          <van-uploader v-model="files" multiple :max-count="3" />
        </div>
        <van-progress v-if="total" :percentage="percentage" :pivot-text="`${done}/${total}`" />
        <div style="margin-top: 16px">
          <van-button round block type="primary" native-type="submit" :loading="loading">提交报案</van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { request } from '../api'
import { uploadFiles } from '../utils/upload'

const policyNo = ref('')
const reason = ref('')
const files = ref([])
const loading = ref(false)
const done = ref(0)
const total = ref(0)
const percentage = computed(() => (total.value ? Math.round((done.value / total.value) * 100) : 0))

async function submit() {
  loading.value = true
  try {
    if (files.value.length) {
      await uploadFiles(files.value.map((item) => item.file), (current, count) => {
        done.value = current
        total.value = count
      })
    }
    await request('/claim/report', { method: 'POST', body: { policyNo: policyNo.value, reason: reason.value } })
    showToast('报案提交成功')
  } catch (error) {
    showToast(error.message || '提交失败')
  } finally {
    loading.value = false
  }
}
</script>
