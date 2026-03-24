<template>
  <i :class="[ns.b()]" :style="[{ color }, { fontSize: size + 'px' }]">
    <slot></slot>
  </i>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  interface Props {
    color?: string
    size?: number | string
  }
  defineOptions({
    name: 'a-icon',
  })
  defineProps<Props>()
  const ns = useNamespace('icon')
</script>

<style scoped></style>
