import { computed, inject } from 'vue'
import { CHECKBOX_GROUP_PROVIDE } from '../const'
import { useCurrentInstance } from '@ui-library/hooks'
import type { CheckboxPropsInner } from '../index.vue'

// 获取checkbox-group组件中的数据
export const useCheckboxGroup = () => {
  const instance = useCurrentInstance<CheckboxPropsInner>()
  const props = instance.props
  // 注入checkbox-group组件中的数据
  const groupProvide = inject(CHECKBOX_GROUP_PROVIDE, undefined)

  // 判断checkbox是否在checkbox-group组件中
  // 没有props.value的情况降级为单个复选框模式
  const isGroupMode = computed(() => groupProvide !== undefined && props.value !== undefined)

  if (groupProvide !== undefined && props.value === undefined) {
    console.warn('[ui-library] [a-checkbox] 在复选框组模式下，单个复选框必须提供 value 属性')
  }

  return {
    isGroupMode,
    groupProvide,
  }
}
