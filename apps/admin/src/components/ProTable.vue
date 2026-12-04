<template>
  <div class="pro-table">
    <div class="pro-table-filter"><slot name="filter" /></div>
    <div v-if="loading" class="skeleton">
      <div v-for="i in 8" :key="i" class="skeleton-row" />
    </div>
    <div v-else ref="viewport" class="viewport" :style="{ height: `${height}px` }" @scroll.passive="onScroll">
      <div class="phantom" :style="{ height: `${rows.length * rowHeight}px` }">
        <div
          v-for="row in visibleRows"
          :key="row.id"
          class="virtual-row"
          :style="{ transform: `translateY(${row.__top}px)`, height: `${rowHeight}px` }"
        >
          <span
            v-for="col in columns"
            :key="col.prop"
            class="cell"
            :style="{ width: col.width ? `${col.width}px` : '20%' }"
            >{{ row[col.prop] }}</span
          >
        </div>
      </div>
    </div>
    <div class="foot">共 {{ rows.length.toLocaleString() }} 行 · 实际 DOM 行 {{ visibleRows.length }}</div>
  </div>
</template>

<script setup>
import { computed, onActivated, onDeactivated, ref } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  columns: { type: Array, default: () => [] },
  rows: { type: Array, default: () => [] },
  loading: Boolean,
  rowHeight: { type: Number, default: 48 },
  height: { type: Number, default: 480 }
})

const route = useRoute()
const viewport = ref(null)
const scrollTop = ref(0)
const overscan = 5

const start = computed(() => Math.max(0, Math.floor(scrollTop.value / props.rowHeight) - overscan))
const visibleCount = computed(() => Math.ceil(props.height / props.rowHeight) + overscan * 2)
const visibleRows = computed(() =>
  props.rows.slice(start.value, start.value + visibleCount.value).map((row, index) => ({
    ...row,
    __top: (start.value + index) * props.rowHeight
  }))
)

function onScroll(event) {
  scrollTop.value = event.target.scrollTop
}

onActivated(() => {
  const saved = Number(sessionStorage.getItem(`scroll:${route.path}`) || 0)
  if (viewport.value) viewport.value.scrollTop = saved
  scrollTop.value = saved
})

onDeactivated(() => {
  sessionStorage.setItem(`scroll:${route.path}`, String(scrollTop.value))
})
</script>
