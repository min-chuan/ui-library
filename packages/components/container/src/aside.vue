<template>
  <aside :class="[ns.b()]" :style="[styledWidth]">
    <slot>aside</slot>
  </aside>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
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

  /* width */
  const uStyle = useStyle()
  const styledWidth = computed(() => uStyle.width(props.width))
</script>

<style scoped></style>
