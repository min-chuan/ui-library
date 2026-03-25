<template>
  <i :class="[ns.b()]" :style="[styledColor, styledFSize]">
    <!-- 通过插槽渲染图标 -->
    <slot v-if="$slots.default"></slot>
    <template v-else-if="icon">
      <!-- 通过iconfont渲染字体图标 -->
      <span v-if="_isIconFont" class="iconfont" :class="icon"></span>
      <!-- 通过svg渲染图标 -->
      <component :is="icon" v-else />
    </template>
  </i>
</template>

<script setup lang="ts">
  import { useNamespace, useStyle } from '@ui-library/hooks'
  import { computed } from 'vue'
  import type { Component } from 'vue'
  interface Props {
    color?: string
    size?: number | string
    icon?: string | Component
  }
  defineOptions({
    name: 'a-icon',
  })
  const props = withDefaults(defineProps<Props>(), {
    color: undefined,
    size: undefined,
    icon: undefined,
  })
  const ns = useNamespace('icon')

  // 样式相关
  const uStyle = useStyle()
  const styledFSize = computed(() => uStyle.fontSize(props.size))
  const styledColor = computed(() => uStyle.color(props.color))

  // icon属性相关
  const _isIconFont = computed(() => typeof props.icon === 'string')
</script>

<style scoped></style>
