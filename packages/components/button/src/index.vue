<!-- button 按钮组件的源代码 -->
<template>
  <button
    :disabled="disabled || loading || _loading"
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
      ns.m('size', _size),
      ns.is('circle', circle),
      ns.is('loading', loading || _loading),
      ns.is('button-group', _isGroup),
    ]"
    @click="clickHandler"
  >
    <span v-if="$slots.default" :class="[ns.e('inner')]">
      <!-- 加载icon图标 -->
      <span
        v-if="loading || _loading"
        class="iconfont icon-jiazai"
        :class="ns.is('loading-animate', loading || _loading)"
      >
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
    beforeChange?: () => Promise<any>
  }
  import { useNamespace } from '@ui-library/hooks'
  import { inject, ref } from 'vue'
  defineOptions({
    name: 'a-button',
  })
  const props = withDefaults(defineProps<Props>(), {
    type: 'default',
    round: false,
    disabled: false,
    text: false,
    link: false,
    border: false,
    dashed: false,
    size: undefined,
    circle: false,
    icon: undefined,
    suffixIcon: undefined,
    loading: false,
    beforeChange: undefined,
  })

  const ns = useNamespace('button')
  // console.log('组件的命名空间是：' + ns.namespace)
  // console.log('Buton的类名是：' + ns.b('wrap'))
  // console.log('生成元素类名:', ns.e('item'))
  // console.log('生成修改器类名:', ns.m('size', 'small'))

  /* 自动触发加载状态 */
  const _loading = ref(false) // 内部loading状态
  const clickHandler = () => {
    if (props.beforeChange) {
      // 展示loading状态
      _loading.value = true
      props.beforeChange().finally(() => {
        // 隐藏loading状态
        _loading.value = false
      })
    }
  }

  /* 接收数据isGroup */
  const _isGroup = inject('isGroup', false)
  /* 接收数据groupSize */
  const _groupSize = inject('groupSize')
  // _size是最终计算出来的尺寸
  const _size = (props.size || _groupSize || 'default') as string
</script>
<style scoped></style>
