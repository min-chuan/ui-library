<template>
  <i :class="[ns.b()]">
    <slot></slot>
  </i>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-icon',
  })
  const ns = useNamespace('icon')
</script>

<style scoped></style>
