<template>
  <component :is="tag" :class="[ns.b()]">
    <!-- 复选框容器 -->
    <span :class="[ns.e('wrapper')]">
      <!-- 真实复选框 -->
      <input :class="[ns.e('input')]" type="checkbox" />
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
  }
  defineOptions({ name: 'a-checkbox' })
  withDefaults(defineProps<Props>(), {
    tag: 'label',
    label: undefined,
  })
  const ns = useNamespace('checkbox')
</script>

<style scoped></style>
