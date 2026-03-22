<template>
  <div :class="[ns.b()]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { provide } from 'vue'
  defineOptions({
    name: 'a-button-group',
  })
  const ns = useNamespace('button-group')
  // 向子组件提供数据
  provide('isGroup', true)
</script>

<style scoped></style>
