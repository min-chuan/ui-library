<template>
  <div
    :class="[ns.b(), ns.is('focus', isFocus), ns.is('disabled', disabled)]"
    :style="[styledWidth]"
    @mouseenter="mouseenterEvent"
    @mouseleave="mouseleaveEvent"
  >
    <div :class="[ns.e('wrapper'), ns.e('wrapper-multi')]">
      <!-- 输入框 -->
      <textarea
        ref="_inputRef"
        :placeholder="placeholder"
        :class="[ns.e('inner'), ns.e('multi')]"
        :disabled="disabled"
        :maxlength="maxLength"
        :value="modelValue"
        :rows="rows"
        @focus="focusEvent"
        @blur="blurEvent"
        @keydown="keydownEvent"
        @keyup="keyupEvent"
        @input="inputHandler"
        @change="changeEvent"
        @compositionstart="compositionstartEvent"
        @compositionupdate="compositionupdateEvent"
        @compositionend="compositionendHandler"
      ></textarea>
      <!-- 后缀区域 -->
      <div v-if="_isSuffix" :class="[ns.e('fix-wrapper'), ns.e('suffix'), ns.e('suffix-multi')]">
        <!-- 统计字数 -->
        <span v-if="_showCount" :class="[ns.is('color-error', _isColorDanger)]">
          {{ modelValue.length }}/{{ maxLength }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useEvent, useExpose, useMockEvent, useNamespace, useStyle } from '@ui-library/hooks'
  import { computed, useTemplateRef } from 'vue'
  import { hasValue } from '@ui-library/utils/types/events'

  interface Props {
    disabled?: boolean
    placeholder?: string
    maxLength?: number | string
    count?: boolean
    width?: number | string
    rows?: number | string
  }
  defineOptions({
    name: 'a-textarea',
  })
  const props = withDefaults(defineProps<Props>(), {
    disabled: false,
    placeholder: '请输入内容',
    maxLength: undefined,
    count: undefined,
    width: undefined,
    rows: undefined,
  })
  const ns = useNamespace('input')
  const _inputRef = useTemplateRef<HTMLInputElement>('_inputRef')

  /* 事件相关 */
  const emit = defineEmits<{
    clear: []
    focus: [e: FocusEvent]
    blur: [e: FocusEvent]
    mouseenter: [e: MouseEvent]
    mouseleave: [e: MouseEvent]
    keydown: [e: KeyboardEvent]
    keyup: [e: KeyboardEvent]
    input: [value: string, e: InputEvent]
    change: [value: string, e: Event]
    compositionstart: [e: CompositionEvent]
    compositionupdate: [e: CompositionEvent]
    compositionend: [e: CompositionEvent]
  }>()

  const {
    isFocus,
    blurEvent,
    focusEvent,
    mouseenterEvent,
    mouseleaveEvent,
    keydownEvent,
    keyupEvent,
    inputEvent,
    changeEvent,
    isComposition,
    compositionendEvent,
    compositionstartEvent,
    compositionupdateEvent,
  } = useEvent()

  /* 清空相关 */
  const { mockInputEvent } = useMockEvent()
  const clearHandler = () => {
    modelValue.value = ''
    _inputRef.value?.focus()
    const e = mockInputEvent(_inputRef)
    emit('input', '', e)
    emit('clear')
  }

  /* 对外暴露成员 */
  const { focusExpose, selectExpose } = useExpose(_inputRef)
  defineExpose({
    focus: focusExpose,
    select: selectExpose,
    clear: clearHandler,
  })

  /* 输入相关 */
  const modelValue = defineModel<string>({ default: '' })
  const inputHandler = (e: InputEvent) => {
    // 输入法组合事件时，不触法input事件
    if (isComposition.value) return
    modelValue.value = (e.currentTarget as HTMLInputElement).value
    inputEvent(e)
  }
  // 解决因input事件比compositionend事件先触发导致的问题
  const compositionendHandler = (e: CompositionEvent) => {
    compositionendEvent(e).then(() => {
      if (hasValue(e.currentTarget)) {
        const inputEvent = mockInputEvent(_inputRef, e.currentTarget.value)
        inputHandler(inputEvent)
      } else {
        // 降级
        inputHandler(e as any)
      }
    })
  }

  /* 前缀与后缀 */
  const _isSuffix = computed(() => _showCount.value)

  /* 统计字数 */
  const _showCount = computed(() => props.count && props.maxLength && !props.disabled)
  const _isColorDanger = computed(() => modelValue.value.length > Number(props.maxLength))

  /* 长度 */
  const uStyle = useStyle()
  const styledWidth = computed(() => uStyle.width(props.width))
</script>

<style scoped></style>
