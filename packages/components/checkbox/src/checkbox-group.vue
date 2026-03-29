<template>
  <div :class="[ns.b()]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { computed, provide } from 'vue'
  import { CHECKBOX_GROUP_PROPS } from './const'
  import type { CheckboxGroupProps } from './types'

  defineOptions({ name: 'a-checkbox-group' })
  const ns = useNamespace('checkbox-group')

  const props = defineProps<CheckboxGroupProps>()

  // 将 props 转换为响应式对象，并提供给子组件
  const groupProps = computed<CheckboxGroupProps>(() => ({ ...props }))

  provide(CHECKBOX_GROUP_PROPS, groupProps)
</script>

<style scoped></style>
