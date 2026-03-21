<!-- button 按钮组件的源代码 -->
<template>
  <button :class="[ns.b(), ns.m(props.type)]">
    <span v-if="$slots.default">
      <slot></slot>
    </span>
  </button>
</template>
<script setup lang="ts">
  type ButtonTypes = 'default' | 'primary' | 'success' | 'warning' | 'error'
  interface Props {
    type?: ButtonTypes
  }
  import { useNamespace } from '@ui-library/hooks'
  defineOptions({
    name: 'a-button',
  })
  const props = withDefaults(defineProps<Props>(), {
    type: 'default',
  })

  const ns = useNamespace('button')
  console.log('组件的命名空间是：' + ns.namespace)
  console.log('Buton的类名是：' + ns.b('wrap'))
  console.log('生成元素类名:', ns.e('item'))
  console.log('生成修改器类名:', ns.m('size', 'small'))
</script>
<style scoped></style>
