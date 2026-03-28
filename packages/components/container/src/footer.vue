<template>
  <footer :class="[ns.b()]" :style="[styledHeight]">
    <slot>footer</slot>
  </footer>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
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
</script>

<style scoped></style>
