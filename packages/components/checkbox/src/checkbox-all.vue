<template>
  <div :class="[ns.b()]">
    <!-- 全选 -->
    <div :class="[ns.e('label')]">
      <ACheckbox v-model="isAllChecked" all :indeterminate="indeterminate">全选</ACheckbox>
    </div>

    <!-- 可选项 -->
    <div :class="[ns.e('options')]"></div>
    <ACheckboxGroup v-model="allModel">
      <slot></slot>
    </ACheckboxGroup>
    <div>{{ allModel }}</div>
    <div>{{ options }}</div>
  </div>
</template>

<script setup lang="ts">
  import { ACheckbox, ACheckboxGroup } from '@ui-library/components'

  import { useNamespace } from '@ui-library/hooks'
  import { computed, ref, type VNode } from 'vue'
  import type { CheckboxValue } from './types'
  defineOptions({
    name: 'a-checkbox-all',
  })
  const ns = useNamespace('checkbox-all')

  /* 数据绑定 */
  const allModel = defineModel<CheckboxValue[]>({ default: () => [] })

  /* 所有可选项 */
  const slots = defineSlots<{ default: () => VNode[] }>()
  const options = computed(() => {
    if (slots.default) {
      return slots
        .default()
        .filter((item: any) => item.type.name === 'a-checkbox' && item.props.value !== undefined)
        .map((item: any) => item.props.value as CheckboxValue)
    }
    return [] as CheckboxValue[]
  })

  /* 中间状态 */
  const indeterminate = ref(false)
  /* 全选状态 */
  const isAllChecked = ref(false)
</script>

<style scoped></style>
