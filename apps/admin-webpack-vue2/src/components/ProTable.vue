<template>
  <div>
    <div class="toolbar"><slot name="filter" /></div>
    <div v-if="loading" class="skeleton"><div v-for="i in 8" :key="i" class="sk-row" /></div>
    <div v-else ref="viewport" class="viewport" :style="{ height: height + 'px' }" @scroll.passive="onScroll">
      <div :style="{ height: rows.length * rowHeight + 'px', position: 'relative' }">
        <div
          v-for="(row, index) in visibleRows"
          :key="row.id"
          class="vrow"
          :style="{ transform: 'translateY(' + (start + index) * rowHeight + 'px)', height: rowHeight + 'px' }"
        >
          <span v-for="col in columns" :key="col.prop" :style="{ width: col.width ? col.width + 'px' : '20%' }">
            {{ row[col.prop] }}
          </span>
        </div>
      </div>
    </div>
    <div class="foot">共 {{ rows.length.toLocaleString() }} 行 · DOM 行 {{ visibleRows.length }}</div>
  </div>
</template>

<script>
export default {
  name: 'ProTable',
  props: {
    columns: { type: Array, default: () => [] },
    rows: { type: Array, default: () => [] },
    loading: Boolean,
    rowHeight: { type: Number, default: 48 },
    height: { type: Number, default: 480 }
  },
  data() {
    return { scrollTop: 0 }
  },
  computed: {
    start() {
      return Math.max(0, Math.floor(this.scrollTop / this.rowHeight) - 5)
    },
    visibleRows() {
      const count = Math.ceil(this.height / this.rowHeight) + 10
      return this.rows.slice(this.start, this.start + count)
    }
  },
  activated() {
    const saved = Number(sessionStorage.getItem('vue2:scroll') || 0)
    if (this.$refs.viewport) this.$refs.viewport.scrollTop = saved
    this.scrollTop = saved
  },
  deactivated() {
    sessionStorage.setItem('vue2:scroll', String(this.scrollTop))
  },
  methods: {
    onScroll(event) {
      this.scrollTop = event.target.scrollTop
    }
  }
}
</script>
