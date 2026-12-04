<template>
  <el-card>
    <template #header>理赔报案</template>
    <el-form :model="form" label-width="110px" style="max-width: 620px">
      <el-form-item label="保单号">
        <el-input v-model="form.policyNo" placeholder="请输入保单号" />
      </el-form-item>
      <el-form-item label="出险原因">
        <el-input v-model="form.reason" type="textarea" :rows="3" />
      </el-form-item>
      <el-form-item label="材料上传">
        <el-upload action="/api/claim/upload" :auto-upload="false" multiple>
          <el-button type="primary">选择图片</el-button>
        </el-upload>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submit">提交报案</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({ policyNo: '', reason: '' })

function submit() {
  ElMessage.success('报案已提交（演示）')
}
</script>
