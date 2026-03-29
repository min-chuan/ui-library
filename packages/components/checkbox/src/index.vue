<template>
  <component
    :is="tag"
    :class="[
      ns.b(),
      ns.is('checked', isChecked),
      ns.is('disabled', isDisabled),
      ns.m(type),
      ns.m('size', cbSize),
    ]"
  >
    <!-- 复选框容器 -->
    <span :class="[ns.e('wrapper')]">
      <!-- 真实复选框 -->
      <input :class="[ns.e('input')]" type="checkbox" :disabled="isDisabled" :checked="isChecked" />
      <!-- 模拟复选框 -->
      <span :class="[ns.e('inner')]">
        <!-- 小图标 -->
        <a-icon :icon="Check" :class="[ns.e('icon-check')]"></a-icon>
      </span>
    </span>
    <!-- label描述文本 -->
    <span :class="[ns.e('label')]">
      <slot>{{ label }}</slot>
    </span>
  </component>
</template>

<script setup lang="ts">
  import { useNamespace } from '@ui-library/hooks'
  import { Check } from '@ui-library/icons'
  import { useCheckbox } from './composables'
  import type { CheckboxProps } from './types'

  defineOptions({ name: 'a-checkbox' })
  const props = withDefaults(defineProps<CheckboxProps>(), {
    tag: 'label',
    label: undefined,
    checked: false,
    disabled: false,
    type: 'default',
    size: undefined,
  })

  export type CheckboxPropsInner = typeof props

  const ns = useNamespace('checkbox')
  const { cbSize, isChecked, isDisabled } = useCheckbox()
</script>

<style scoped></style>
