import { computed, inject } from 'vue'
import { CHECKBOX_GROUP_PROPS } from '../const'

// 获取checkbox-group组件中的数据
export const useCheckboxGroup = () => {
  // 注入checkbox-group组件中的数据
  const groupProps = inject(CHECKBOX_GROUP_PROPS, undefined)

  // 判断checkbox是否在checkbox-group组件中
  const isGroupMode = computed(() => groupProps !== undefined)

  return {
    isGroupMode,
    groupProps,
  }
}
