<template>
  <div class="page">
    <van-search v-model="keyword" placeholder="搜索保单号 / 投保人" />
    <van-list v-model:loading="loading" :finished="true" finished-text="共 1000 条演示数据">
      <van-cell
        v-for="row in rows"
        :key="row.id"
        is-link
        :to="`/policy/detail/${row.policyNo}`"
        :title="row.policyNo"
        :label="`${row.product} · ${row.status}`"
      >
        <template #icon>
          <img class="thumb" :src="icon" alt="" />
        </template>
      </van-cell>
    </van-list>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { cdnImage, createPolicyRows, filterPolicies } from '@portfolio/shared'

const keyword = ref('')
const loading = ref(false)
const all = createPolicyRows(1000)
const rows = computed(() => filterPolicies(all, keyword.value).slice(0, 100))
const icon = cdnImage('https://cdn.example.com/policy-icon.png', 80)
</script>

<style scoped>
.thumb { width: 36px; height: 36px; border-radius: 6px; margin-right: 10px; background: #eef2ff; }
</style>
