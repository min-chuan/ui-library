<template>
  <div :class="[ns.b()]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
  interface Props {
    size?: 'default' | 'small' | 'large'
  }
  import { useNamespace } from '@ui-library/hooks'
  import { provide } from 'vue'
  defineOptions({
    name: 'a-button-group',
  })
  const props = withDefaults(defineProps<Props>(), {
    size: undefined,
  })
  const ns = useNamespace('button-group')
  // 向子组件提供数据
  provide('isGroup', true)
  // 向子组件提供尺寸
  provide('groupSize', props.size)
</script>

<style scoped></style>
