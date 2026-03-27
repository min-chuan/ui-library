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
    name: 'a-col',
  })
  withDefaults(defineProps<Props>(), {
    tag: 'div',
  })

  const ns = useNamespace('col')
</script>

<style scoped></style>
