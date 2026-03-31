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
    {{ allOptions }}
  </div>
</template>

<script setup lang="ts">
  import { ACheckbox, ACheckboxGroup } from '@ui-library/components'

  import { useNamespace } from '@ui-library/hooks'
  import { provide, ref } from 'vue'
  import type { CheckboxValue } from './types'
  import { CHECKBOX_ALL_PROVIDE } from './const'
  defineOptions({
    name: 'a-checkbox-all',
  })
  const ns = useNamespace('checkbox-all')

  /* 所有可选项 */
  const allOptions = ref<CheckboxValue[]>([])

  /* 数据提供 */
  provide(CHECKBOX_ALL_PROVIDE, { allOptions })

  /* 中间状态 */
  const indeterminate = ref(false)

  /* 全选状态 */
  const isAllChecked = ref(false)

  /* 数据绑定 */
  const allModel = defineModel<CheckboxValue[]>({ default: [] })
</script>

<style scoped></style>
