<template>
  <div :class="[ns.b()]">
    <!-- 测试热更新 - 工作区包修改 -->
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { provide, toRefs } from 'vue'
  import { CHECKBOX_GROUP_PROVIDE } from './const'
  import type { CheckboxGroupProps, CheckboxValue } from './types'

  defineOptions({ name: 'a-checkbox-group' })
  const ns = useNamespace('checkbox-group')

  const props = defineProps<CheckboxGroupProps>()

  /* 双向绑定 model */
  const groupModel = defineModel<CheckboxValue[]>({ default: () => [] })

  /* change事件 */
  const emit = defineEmits<{ change: [value: CheckboxValue[]] }>()
  const changeEvent = (value: CheckboxValue[]) => {
    emit('change', value)
  }

  /* 将 props 转换为响应式对象，并提供给子组件 */
  const provides = { ...toRefs(props), groupModel, changeEvent }
  provide(CHECKBOX_GROUP_PROVIDE, provides)
</script>

<style scoped></style>
