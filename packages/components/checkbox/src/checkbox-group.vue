<template>
  <div :class="[ns.b()]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  defineOptions({ name: 'a-checkbox-group' })
  const ns = useNamespace('checkbox-group')
</script>

<style scoped></style>
