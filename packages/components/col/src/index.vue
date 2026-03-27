<template>
  <component :is="tag" :class="[ns.b(), spanClass]">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { computed } from 'vue'

  interface Props {
    tag?: string
    span?: number
  }
  defineOptions({
    name: 'a-col',
  })
  const props = withDefaults(defineProps<Props>(), {
    tag: 'div',
    span: undefined,
  })

  const ns = useNamespace('col')

  // span类名
  const spanClass = computed(() => {
    return props.span ? `${ns.namespace}-col-${props.span}` : ''
  })
</script>

<style scoped></style>
