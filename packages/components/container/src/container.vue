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
    direction: undefined,
  })
  const ns = useNamespace('container')

  /* direction */
  const slots = defineSlots()
  const isVertical = computed(() => {
    if (props.direction) return props.direction === 'vertical'
    // 检测到容器包含header或footer组件时自动设置direction为vertical
    const coms = ['a-footer', 'a-header']
    return slots.default().some((item: any) => {
      if (item.type && item.type.name) {
        return coms.includes(item.type.name)
      }
      return false
    })
  })
</script>

<style scoped></style>
