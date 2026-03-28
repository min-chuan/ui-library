<template>
  <main :class="[ns.b()]">
    <slot>main</slot>
  </main>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { useSonOfContainer } from './composition'

  defineOptions({
    name: 'a-main',
  })
  const ns = useNamespace('main')

  /* 判断是否是container的直接子节点 */
  useSonOfContainer()
</script>

<style scoped></style>
