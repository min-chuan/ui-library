<template>
  <component
    :is="tag"
    :class="[ns.b(), ns.is(`justify-${justify}`, !!justify)]"
    :style="[styledMargin, styledRowGap]"
  >
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed, provide } from 'vue'

  interface Props {
    tag?: string
    gutter?: number
    gap?: number | string
    justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'
  }
  defineOptions({
    name: 'a-row',
  })
  const props = withDefaults(defineProps<Props>(), {
    tag: 'div',
    gutter: 0,
    gap: undefined,
    justify: undefined,
  })

  const ns = useNamespace('row')

  /* gutter 列间距*/
  provide('gutter', props.gutter)
  const styledMargin = computed(() => {
    if (!props.gutter) return {}
    const halfGutter = (props.gutter / 2) * -1 + 'px'
    return {
      marginLeft: halfGutter,
      marginRight: halfGutter,
    }
  })

  /* gap 行间距*/
  const { rowGap } = useStyle()
  const styledRowGap = computed(() => rowGap(props.gap))
</script>

<style scoped></style>
