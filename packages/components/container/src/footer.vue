<template>
  <footer :class="[ns.b()]" :style="[styledHeight]">
    <slot>footer</slot>
  </footer>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
  import { useSonOfContainer } from './composition'
  interface Props {
    height?: string | number
  }
  defineOptions({
    name: 'a-footer',
  })
  const props = withDefaults(defineProps<Props>(), {
    height: '60px',
  })
  const ns = useNamespace('footer')

  /* height */
  const uStyle = useStyle()
  const styledHeight = computed(() => uStyle.height(props.height))

  /* 判断是否是container的直接子节点 */
  useSonOfContainer()
</script>

<style scoped></style>
