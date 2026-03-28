<template>
  <aside :class="[ns.b()]" :style="[styledWidth]">
    <slot>aside</slot>
  </aside>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
  import { useSonOfContainer } from './composition'
  interface Props {
    width?: number | string
  }
  defineOptions({
    name: 'a-aside',
  })
  const props = withDefaults(defineProps<Props>(), {
    width: '300px',
  })
  const ns = useNamespace('aside')
  /* 判断是否是container的直接子节点 */
  useSonOfContainer()

  /* width */
  const uStyle = useStyle()
  const styledWidth = computed(() => uStyle.width(props.width))
</script>

<style scoped></style>
