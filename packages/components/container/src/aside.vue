<template>
  <aside :class="[ns.b()]">
    <slot>aside</slot>
  </aside>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-aside',
  })
  const ns = useNamespace('aside')
</script>

<style scoped></style>
