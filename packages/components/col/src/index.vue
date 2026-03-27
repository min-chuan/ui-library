<template>
  <component :is="tag" :class="[ns.b(), spanClass]" :style="[styledGutter]">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { computed, inject } from 'vue'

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

  // gutter类名
  const _gutter = inject('gutter', 0)
  const styledGutter = computed(() => {
    if (!_gutter) return {}
    const halfGutter = _gutter / 2 + 'px'
    return {
      paddingLeft: halfGutter,
      paddingRight: halfGutter,
    }
  })
</script>

<style scoped></style>
