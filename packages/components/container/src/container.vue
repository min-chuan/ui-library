<template>
  <section :class="[ns.b(), ns.is('vertical', isVertical)]">
    <slot>container</slot>
  </section>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { computed } from 'vue'
  interface Props {
    direction?: 'vertical' | 'horizontal'
  }
  defineOptions({
    name: 'a-container',
  })
  const props = withDefaults(defineProps<Props>(), {
    direction: 'horizontal',
  })
  const ns = useNamespace('container')

  /* direction */
  const isVertical = computed(() => props.direction === 'vertical')
</script>

<style scoped></style>
