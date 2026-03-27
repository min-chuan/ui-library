<template>
  <h3>输入框</h3>
  <div class="col-gap">
    <a-input></a-input>
  </div>
  <hr />

  <h3>输入框-禁用</h3>
  <div class="col-gap">
    <a-input v-model="value" disabled></a-input>
  </div>
  <hr />

  <h3>输入框-placeholder & maxLength</h3>
  <div class="col-gap">
    <a-input placeholder="请输入11位手机号" :max-length="11"></a-input>
  </div>
  <hr />

  <h3>输入框-尺寸</h3>
  <div class="col-gap">
    <a-input></a-input>
    <a-input size="small"></a-input>
    <a-input size="large"></a-input>
  </div>
  <hr />

  <h3>输入框-圆角</h3>
  <div class="col-gap">
    <a-input round></a-input>
    <a-input size="small" round></a-input>
    <a-input size="large" round></a-input>
  </div>
  <hr />

  <h3>输入框-前缀、后缀icon图标</h3>
  <div class="col-gap">
    <a-input size="small" prefix-icon="icon-fangda-xianxing"></a-input>
    <a-input :suffix-icon="Tv"></a-input>
    <a-input size="large" prefix-icon="icon-fangda-xianxing" :suffix-icon="Tv"></a-input>
  </div>
  <hr />

  <h3>输入框-前缀、后缀文本内容</h3>
  <div class="col-gap">
    <a-input prefix="￥" suffix="RMB"></a-input>
  </div>
  <hr />

  <h3>输入框-前置、后置区域</h3>
  <div class="col-gap">
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
      <!-- 后置 -->
      <template #append>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
    </a-input>
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-icon icon="icon-fangda-xianxing" />
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
  </div>

  <h3>输入框-前置、后置文本</h3>
  <div class="col-gap">
    <a-input prepend="https://" append=".com"></a-input>
  </div>
  <hr />

  <h3>输入框-前置、后置按钮尺寸</h3>
  <div class="col-gap">
    <a-input>
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input size="small">
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
    <a-input size="large">
      <!-- 前置 -->
      <template #prepend>
        <a-button type="primary">提交</a-button>
      </template>
      <!-- 后置 -->
      <template #append>
        <a-button type="primary">提交</a-button>
      </template>
    </a-input>
  </div>
  <hr />

  <h3>输入框-密码框</h3>
  <div class="col-gap">
    <a-input password></a-input>
    <span>禁用时不显示密码显示/隐藏图标</span>
    <a-input v-model="value" disabled password></a-input>
  </div>
  <hr />

  <h3>输入框-数据双向绑定</h3>
  <div class="col-gap">
    <a-input v-model="value" @input="handleInput"></a-input>
    {{ value }}
  </div>
  <hr />

  <h3>输入框-清空</h3>
  <div class="col-gap">
    <a-input clearable @input="handleInput2" @clear="handleClear"></a-input>
    <span>同时拥有password和clearable属性时，只展示密码显示/隐藏图标</span>
    <a-input password clearable></a-input>
    <span>禁用时不显示清空图标</span>
    <a-input v-model="value" disabled clearable></a-input>
  </div>
  <hr />

  <h3>输入框-统计字数</h3>
  <div class="col-gap">
    <a-input max-length="5" count></a-input>
    <span>没有max-length属性不展示统计字数</span>
    <a-input count></a-input>
    <span>禁用时不显示数字统计</span>
    <a-input v-model="value" disabled max-length="5" count></a-input>
    <span>超过最大值时显示红色</span>
    <a-input v-model="value2" max-length="5" count></a-input>
  </div>
  <hr />

  <h3>输入框-长度</h3>
  <div class="col-gap">
    <a-input width="200"></a-input>
    <a-input width="200px"></a-input>
    <a-input :width="200"></a-input>
  </div>
  <hr />

  <h3>输入框-focus与blur事件</h3>
  <div class="col-gap">
    <a-input @focus="handleFocus" @blur="handleBlur"></a-input>
  </div>
  <hr />

  <h3>输入框-mouseenter与mouseleave事件</h3>
  <div class="col-gap">
    <a-input
      prepend="https://"
      append=".com"
      @mouseenter="handleMouseenter"
      @mouseleave="handleMouseleave"
    ></a-input>
  </div>
  <hr />

  <h3>输入框-keydown与keyup事件</h3>
  <div class="col-gap">
    <a-input
      prepend="https://"
      append=".com"
      @keydown="handleKeydown"
      @keyup="handleKeyup"
    ></a-input>
  </div>
  <hr />

  <h3>输入框-input与change事件</h3>
  <div class="col-gap">
    <a-input
      prepend="https://"
      append=".com"
      @input="handleInput3"
      @change="handleChange"
    ></a-input>
  </div>
  <hr />

  <h3>输入框-输入法组合事件</h3>
  <div class="col-gap">
    <a-input
      @compositionstart="handleCompositionstart"
      @compositionend="handleCompositionend"
      @compositionupdate="handleCompositionupdate"
    ></a-input>
    <span>输入法组合事件过程中应该屏蔽input事件</span>
    <a-input
      @compositionstart="handleCompositionstart"
      @compositionend="handleCompositionend"
      @compositionupdate="handleCompositionupdate"
      @input="handleInput4"
    ></a-input>
  </div>
  <hr />

  <h3>输入框-expose 暴露成员</h3>
  <div class="col-gap">
    <a-button @click="inputRef?.focus()">获取焦点</a-button>
    <a-button @click="inputRef?.select()">选中文本</a-button>
    <a-button @click="inputRef?.clear()">清除内容</a-button>
    <a-input ref="inputRef"></a-input>
  </div>
  <hr />

  <h3>文本域</h3>
  <div class="col-gap">
    <a-textarea v-model="value2" count max-length="5"></a-textarea>
  </div>
  <hr />

  <h3>文本域 - 行数控制</h3>
  <div class="col-gap">
    <a-textarea rows="10"></a-textarea>
    <a-textarea :rows="5"></a-textarea>
  </div>
  <hr />

  <br />
  <br />
  <br />
  <br />
  <br />
  <br />
  <br />
</template>

<script setup lang="ts">
  // import AInput from '@ui-library/components/input'
  import { Tv } from '@ui-library/icons'
  import { ref, useTemplateRef } from 'vue'

  /* 数据双向绑定 */
  const value = ref('hello')
  const handleInput = (value: string, e: InputEvent) => {
    console.log(value)
    console.log(e)
  }

  /* 清空 */
  const handleInput2 = (value: string, e: InputEvent) => {
    console.log(value, e.currentTarget)
  }
  const handleClear = () => {
    console.log('清空')
  }

  /* 统计字数 */
  const value2 = ref('123456')

  /* focus / blur */
  const handleFocus = (e: FocusEvent) => {
    console.log('聚焦了', e)
  }
  const handleBlur = (e: FocusEvent) => {
    console.log('失焦了', e)
  }

  /* mouseenter / mouseleave */
  const handleMouseenter = (e: MouseEvent) => {
    console.log('进入了', e.currentTarget)
  }
  const handleMouseleave = (e: MouseEvent) => {
    console.log('离开了', e.currentTarget)
  }

  /* keydown / keyup */
  const handleKeydown = (e: KeyboardEvent) => {
    console.log('按下按键', e)
  }
  const handleKeyup = (e: KeyboardEvent) => {
    console.log('抬起按键', e)
  }

  /* input / change */
  const handleInput3 = (value: string, e: InputEvent) => {
    console.log('input', value, e)
  }
  const handleChange = (value: string, e: Event) => {
    console.log('change', value, e)
  }

  /* 输入法组合事件 */
  const handleCompositionstart = (e: CompositionEvent) => {
    console.log('输入法组合输入开始', e.currentTarget)
  }
  const handleCompositionupdate = (e: CompositionEvent) => {
    console.log('输入法组合输入更新', e.currentTarget)
  }
  const handleCompositionend = (e: CompositionEvent) => {
    console.log('输入法组合输入结束', e.currentTarget)
  }
  const handleInput4 = (value: string, e: InputEvent) => {
    console.log('input:', value, e.currentTarget)
  }

  /* 选中文本 */
  const inputRef = useTemplateRef('inputRef')
</script>

<style scoped></style>
