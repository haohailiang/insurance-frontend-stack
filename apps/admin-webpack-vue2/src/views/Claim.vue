<template>
  <el-card>
    <div slot="header">理赔报案</div>
    <el-form label-width="100px">
      <el-form-item label="保单号"><el-input v-model="policyNo" /></el-form-item>
      <el-form-item label="出险原因"><el-input v-model="reason" type="textarea" /></el-form-item>
      <el-form-item><el-button type="primary" @click="$message.success('报案已提交')">提交</el-button></el-form-item>
    </el-form>
  </el-card>
</template>

<script>
export default {
  data() {
    return { policyNo: '', reason: '' }
  }
}
</script>
