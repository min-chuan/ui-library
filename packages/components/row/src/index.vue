<template>
  <component :is="tag" :class="[ns.b()]">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'

  interface Props {
    tag?: string
  }
  defineOptions({
    name: 'a-row',
  })
  withDefaults(defineProps<Props>(), {
    tag: 'div',
  })

  const ns = useNamespace('row')
</script>

<style scoped></style>
