<template>
  <section :class="[ns.b()]">
    <slot>container</slot>
  </section>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-container',
  })
  const ns = useNamespace('container')
  defineSlots()
</script>

<style scoped></style>
