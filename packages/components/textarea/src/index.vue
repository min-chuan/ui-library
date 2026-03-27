<template>
  <div
    :class="[
      ns.b(),
      ns.is('focus', isFocus),
      ns.is('disabled', disabled),
      ns.m('size', size),
      ns.is('round', round),
    ]"
    :style="[styledWidth]"
    @mouseenter="mouseenterEvent"
    @mouseleave="mouseleaveEvent"
  >
    <!-- 前置区域 -->
    <div v-if="_isPrepend" :class="[ns.e('aside-wrapper'), ns.e('prepend')]">
      <slot v-if="$slots.prepend" name="prepend"> </slot>
      <span v-if="prepend" :class="[ns.e('prepend-text')]">{{ prepend }}</span>
    </div>
    <div :class="[ns.e('wrapper'), ns.is('prepend', _isPrepend), ns.is('append', _isAppend)]">
      <!-- 前缀区域 -->
      <div v-if="_isPrefix" :class="[ns.e('fix-wrapper'), ns.e('prefix')]">
        <!-- 小图标 -->
        <a-icon v-if="prefixIcon" :icon="prefixIcon"></a-icon>
        <!-- 文本内容 -->
        <span v-if="prefix">{{ prefix }}</span>
      </div>
      <!-- 输入框 -->
      <textarea
        ref="_inputRef"
        :type="_inputType"
        :placeholder="placeholder"
        :class="[ns.e('inner')]"
        :disabled="disabled"
        :maxlength="maxLength"
        :value="modelValue"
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
      <div v-if="_isSuffix" :class="[ns.e('fix-wrapper'), ns.e('suffix')]">
        <!-- 小图标 -->
        <a-icon v-if="suffixIcon" :icon="suffixIcon"></a-icon>
        <!-- 文本内容 -->
        <span v-if="suffix">{{ suffix }}</span>
        <!-- 密码显示/隐藏图标 -->
        <a-icon v-if="_showPwdIcon" :icon="_pwdIcon" @click="_pwdVisible = !_pwdVisible"></a-icon>
        <!-- 清除图标 -->
        <a-icon v-if="_showClearIcon" :icon="XCircle" @click="clearHandler"></a-icon>
        <!-- 统计字数 -->
        <span v-if="_showCount" :class="[ns.is('color-error', _isColorDanger)]">
          {{ modelValue.length }}/{{ maxLength }}
        </span>
      </div>
    </div>
    <!-- 后置区域 -->
    <div v-if="_isAppend" :class="[ns.e('aside-wrapper'), ns.e('append')]">
      <slot v-if="$slots.append" name="append"> </slot>
      <span v-if="append" :class="[ns.e('append-text')]">{{ append }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { AIcon } from '../../icon'
  import { useEvent, useExpose, useMockEvent, useNamespace, useStyle } from '@ui-library/hooks'
  import { computed, provide, ref, useSlots, useTemplateRef, type Component } from 'vue'
  import { Eye, EyeOff, XCircle } from '@ui-library/icons'
  import { hasValue } from '@ui-library/utils/types/events'

  interface Props {
    disabled?: boolean
    placeholder?: string
    maxLength?: number | string
    size?: 'default' | 'small' | 'large'
    round?: boolean
    // 前置后置图标
    prefixIcon?: string | Component
    suffixIcon?: string | Component
    // 前置后置内容
    prefix?: string
    suffix?: string
    // 前置后置文本内容
    prepend?: string
    append?: string
    // 密码框
    password?: boolean
    // 清空
    clearable?: boolean
    // 统计字数
    count?: boolean
    // 长度
    width?: number | string
  }
  defineOptions({
    name: 'a-textarea',
  })
  const props = withDefaults(defineProps<Props>(), {
    disabled: false,
    placeholder: '请输入内容',
    maxLength: undefined,
    size: 'default',
    round: false,
    prefixIcon: undefined,
    suffixIcon: undefined,
    prefix: undefined,
    suffix: undefined,
    prepend: undefined,
    append: undefined,
    password: false,
    count: undefined,
    width: undefined,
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
  const _showClearIcon = computed(
    () => props.clearable && modelValue.value && !props.disabled && !props.password
  )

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
  const _isPrefix = computed(() => props.prefixIcon || props.prefix)
  const _isSuffix = computed(
    () =>
      props.suffixIcon ||
      props.suffix ||
      _showPwdIcon.value ||
      _showClearIcon.value ||
      _showCount.value
  )

  /* 前置与后置 */
  const slots = useSlots()
  const _isPrepend = computed(() => !!(slots.prepend || props.prepend))
  const _isAppend = computed(() => !!(slots.append || props.append))

  /* input 类型 */
  const _inputType = computed(() => (props.password && !_pwdVisible.value ? 'password' : 'text'))

  /* 密码框相关 */
  const _pwdVisible = ref(false)
  const _pwdIcon = computed(() => (_pwdVisible.value ? Eye : EyeOff))
  const _showPwdIcon = computed(() => props.password && !props.disabled)

  /* 统计字数 */
  const _showCount = computed(() => props.count && props.maxLength && !props.disabled)
  const _isColorDanger = computed(() => modelValue.value.length > Number(props.maxLength))

  /* 长度 */
  const uStyle = useStyle()
  const styledWidth = computed(() => uStyle.width(props.width))

  /* 提供尺寸数据 */
  provide('groupSize', props.size)
</script>

<style scoped></style>
