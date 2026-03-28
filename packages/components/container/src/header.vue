<template>
  <header :class="[ns.b()]" :style="[styledHeight]">
    <slot>header</slot>
  </header>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
  interface Props {
    height?: number | string
  }
  defineOptions({
    name: 'a-header',
  })
  const props = withDefaults(defineProps<Props>(), {
    height: '60px',
  })
  const ns = useNamespace('header')

  /* height */
  const uStyle = useStyle()
  const styledHeight = computed(() => uStyle.height(props.height))
</script>

<style scoped></style>
