<template>
  <component :is="tag" :class="[ns.b()]" :style="[styledMargin]">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { computed, provide } from 'vue'

  interface Props {
    tag?: string
    gutter?: number
  }
  defineOptions({
    name: 'a-row',
  })
  const props = withDefaults(defineProps<Props>(), {
    tag: 'div',
    gutter: 0,
  })

  const ns = useNamespace('row')

  // gutter
  provide('gutter', props.gutter)
  const styledMargin = computed(() => {
    if (!props.gutter) return {}
    const halfGutter = (props.gutter / 2) * -1 + 'px'
    return {
      marginLeft: halfGutter,
      marginRight: halfGutter,
    }
  })
</script>

<style scoped></style>
