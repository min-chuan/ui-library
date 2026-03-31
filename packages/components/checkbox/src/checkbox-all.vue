<template>
  <div :class="[ns.b()]">
    <!-- 全选 -->
    <div :class="[ns.e('label')]">
      <ACheckbox v-model="isAllChecked" all :indeterminate="indeterminate">全选</ACheckbox>
    </div>

    <!-- 可选项 -->
    <div :class="[ns.e('options')]"></div>
    <ACheckboxGroup>
      <slot></slot>
    </ACheckboxGroup>
  </div>
</template>

<script setup lang="ts">
  import { ACheckbox, ACheckboxGroup } from '@ui-library/components'

  import { useNamespace } from '@ui-library/hooks'
  import { ref } from 'vue'
  defineOptions({
    name: 'a-checkbox-all',
  })
  const ns = useNamespace('checkbox-all')

  /* 中间状态 */
  const indeterminate = ref(false)
  /* 全选状态 */
  const isAllChecked = ref(false)
</script>

<style scoped></style>
