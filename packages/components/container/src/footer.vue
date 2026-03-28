<template>
  <footer :class="[ns.b()]">
    <slot>footer</slot>
  </footer>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({
    name: 'a-footer',
  })
  const ns = useNamespace('footer')
</script>

<style scoped></style>
