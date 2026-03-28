<template>
  <main :class="[ns.b()]">
    <slot>main</slot>
  </main>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-main',
  })
  const ns = useNamespace('main')
</script>

<style scoped></style>
