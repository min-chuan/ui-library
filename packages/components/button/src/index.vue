<!-- button 按钮组件的源代码 -->
<template>
  <button
    :disabled="disabled"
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
    ]"
  >
    <span v-if="$slots.default">
      <slot></slot>
    </span>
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
  })

  const ns = useNamespace('button')
  // console.log('组件的命名空间是：' + ns.namespace)
  // console.log('Buton的类名是：' + ns.b('wrap'))
  // console.log('生成元素类名:', ns.e('item'))
  // console.log('生成修改器类名:', ns.m('size', 'small'))
</script>
<style scoped></style>
