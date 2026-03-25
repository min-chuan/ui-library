<template>
  <i :class="[ns.b()]" :style="[styledColor, styledFSize]">
    <slot></slot>
  </i>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
  import type { Component } from 'vue'
  interface Props {
    color?: string
    size?: number | string
    icon?: string | Component
  }
  defineOptions({
    name: 'a-icon',
  })
  const props = withDefaults(defineProps<Props>(), {
    color: undefined,
    size: undefined,
    icon: undefined,
  })
  const ns = useNamespace('icon')

  // 样式相关
  const uStyle = useStyle()
  const styledFSize = computed(() => uStyle.fontSize(props.size))
  const styledColor = computed(() => uStyle.color(props.color))
</script>

<style scoped></style>
