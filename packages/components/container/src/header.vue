<template>
  <header :class="[ns.b()]">
    <slot>header</slot>
  </header>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-header',
  })
  const ns = useNamespace('header')
</script>

<style scoped></style>
