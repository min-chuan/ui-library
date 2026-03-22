<!-- button 按钮组件的源代码 -->
<template>
  <button
    :disabled="disabled || loading"
    :class="[
      ns.b(),
      ns.m(type),
      ns.is('round', round),
      ns.is('disabled', disabled),
      ns.is('text', text),
      ns.is('link', link),
      ns.is('border', border),
      ns.is('dashed', dashed),
      ns.is('block', block),
      ns.m('size', size),
      ns.is('circle', circle),
      ns.is('loading', loading),
    ]"
  >
    <span v-if="$slots.default" :class="[ns.e('inner')]">
      <!-- 加载icon图标 -->
      <span v-if="loading" class="iconfont icon-jiazai" :class="ns.is('loading-animate', loading)">
      </span>
      <!-- 前置icon图标 -->
      <span v-if="icon" class="iconfont" :class="icon"></span>
      <slot></slot>
      <!-- 后置icon图标 -->
      <span v-if="suffixIcon" class="iconfont" :class="suffixIcon"></span>
    </span>
    <!-- 图形按钮的icon图标 -->
    <span v-if="circle && icon" class="iconfont" :class="icon"></span>
  </button>
</template>
<script setup lang="ts">
  interface Props {
    type?: 'default' | 'primary' | 'success' | 'warning' | 'error'
    round?: boolean
    disabled?: boolean
    text?: boolean
    link?: boolean
    border?: boolean
    dashed?: boolean
    block?: boolean
    size?: 'default' | 'small' | 'large'
    circle?: boolean
    icon?: string // 普通按钮前置图标 或 圆形按钮图标
    suffixIcon?: string
    loading?: boolean
  }
  import { useNamespace } from '@ui-library/hooks'
  defineOptions({
    name: 'a-button',
  })
  withDefaults(defineProps<Props>(), {
    type: 'default',
    round: false,
    disabled: false,
    text: false,
    link: false,
    border: false,
    dashed: false,
    size: 'default',
    circle: false,
    icon: undefined,
    suffixIcon: undefined,
    loading: false,
  })

  const ns = useNamespace('button')
  // console.log('组件的命名空间是：' + ns.namespace)
  // console.log('Buton的类名是：' + ns.b('wrap'))
  // console.log('生成元素类名:', ns.e('item'))
  // console.log('生成修改器类名:', ns.m('size', 'small'))
</script>
<style scoped></style>
