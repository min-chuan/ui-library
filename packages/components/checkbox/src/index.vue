<template>
  <component
    :is="tag"
    :class="[
      ns.b(),
      ns.is('checked', checked),
      ns.is('disabled', disabled),
      ns.m(type),
      ns.m('size', size),
    ]"
  >
    <!-- 复选框容器 -->
    <span :class="[ns.e('wrapper')]">
      <!-- 真实复选框 -->
      <input :class="[ns.e('input')]" type="checkbox" :disabled="disabled" :checked="checked" />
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
  interface Props {
    tag?: string
    label?: string
    checked?: boolean
    disabled?: boolean
    type?: 'default' | 'primary' | 'success' | 'warning' | 'error'
    size?: 'small' | 'default' | 'large'
  }
  defineOptions({ name: 'a-checkbox' })
  withDefaults(defineProps<Props>(), {
    tag: 'label',
    label: undefined,
    checked: false,
    disabled: false,
    type: 'default',
    size: 'default',
  })
  const ns = useNamespace('checkbox')
</script>

<style scoped></style>
