<template>
  <h3>基础状态</h3>
  <div>
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市"></a-checkbox>
    <a-checkbox label="上海市"></a-checkbox>
    <a-checkbox label="上海市"></a-checkbox>
    <a-checkbox label="上海市"></a-checkbox>
  </div>
  <hr />

  <h3>基础状态(勾选)</h3>
  <div>
    <a-checkbox label="北京市" checked></a-checkbox>
    <a-checkbox label="上海市" checked></a-checkbox>
    <a-checkbox label="上海市" checked></a-checkbox>
    <a-checkbox label="上海市" checked></a-checkbox>
    <a-checkbox label="上海市" checked></a-checkbox>
  </div>
  <hr />

  <h3>基础状态(禁用)</h3>
  <div>
    <a-checkbox label="北京市" disabled></a-checkbox>
    <a-checkbox label="上海市" disabled></a-checkbox>
    <a-checkbox label="上海市" disabled></a-checkbox>
    <a-checkbox label="上海市" disabled></a-checkbox>
    <a-checkbox label="上海市" disabled></a-checkbox>
  </div>
  <hr />

  <h3>基础状态(勾选/禁用)</h3>
  <div>
    <a-checkbox label="北京市" checked disabled></a-checkbox>
    <a-checkbox label="上海市" checked disabled></a-checkbox>
    <a-checkbox label="上海市" checked disabled></a-checkbox>
    <a-checkbox label="上海市" checked disabled></a-checkbox>
    <a-checkbox label="上海市" checked disabled></a-checkbox>
  </div>
  <hr />

  <h3>主题状态</h3>
  <div>
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市" type="primary"></a-checkbox>
    <a-checkbox label="上海市" type="success"></a-checkbox>
    <a-checkbox label="上海市" type="warning"></a-checkbox>
    <a-checkbox label="上海市" type="error"></a-checkbox>
  </div>
  <hr />

  <h3>主题状态(勾选)</h3>
  <div>
    <a-checkbox label="北京市" checked></a-checkbox>
    <a-checkbox label="上海市" type="primary" checked></a-checkbox>
    <a-checkbox label="上海市" type="success" checked></a-checkbox>
    <a-checkbox label="上海市" type="warning" checked></a-checkbox>
    <a-checkbox label="上海市" type="error" checked></a-checkbox>
  </div>
  <hr />

  <h3>主题状态(禁用)</h3>
  <div>
    <a-checkbox label="北京市" disabled></a-checkbox>
    <a-checkbox label="上海市" type="primary" disabled></a-checkbox>
    <a-checkbox label="上海市" type="success" disabled></a-checkbox>
    <a-checkbox label="上海市" type="warning" disabled></a-checkbox>
    <a-checkbox label="上海市" type="error" disabled></a-checkbox>
  </div>
  <hr />

  <h3>主题状态(勾选/禁用)</h3>
  <div>
    <a-checkbox label="北京市" checked disabled></a-checkbox>
    <a-checkbox label="上海市" type="primary" checked disabled></a-checkbox>
    <a-checkbox label="上海市" type="success" checked disabled></a-checkbox>
    <a-checkbox label="上海市" type="warning" checked disabled></a-checkbox>
    <a-checkbox label="上海市" type="error" checked disabled></a-checkbox>
  </div>
  <hr />

  <h3>尺寸</h3>
  <div>
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市" size="small"></a-checkbox>
    <a-checkbox label="上海市" size="default"></a-checkbox>
    <a-checkbox label="上海市" size="large"></a-checkbox>
  </div>
  <hr />

  <h3>尺寸(勾选)</h3>
  <div>
    <a-checkbox checked label="北京市"></a-checkbox>
    <a-checkbox checked label="上海市" size="small"></a-checkbox>
    <a-checkbox checked label="上海市" size="default"></a-checkbox>
    <a-checkbox checked label="上海市" size="large"></a-checkbox>
  </div>
  <hr />

  <h3>复选框组</h3>
  <a-checkbox-group size="small">
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市" size="large"></a-checkbox>
    <a-checkbox label="广州市"></a-checkbox>
    <a-checkbox label="深圳市" size="default"></a-checkbox>
    <a-checkbox label="杭州市"></a-checkbox>
  </a-checkbox-group>
  <hr />

  <h3>单个复选框的 v-model</h3>
  <div>
    <a-checkbox v-model="value1" label="北京市"></a-checkbox>
    <span>{{ value1 }}</span>
  </div>
  <hr />

  <h3>ture-value与false-value</h3>
  <div>
    <a-checkbox v-model="value2" true-value="yes" false-value="no" label="北京市"></a-checkbox>
    <span>{{ value2 }}</span>
  </div>
  <hr />

  <h3>change事件</h3>
  <div>
    <a-checkbox
      v-model="value3"
      true-value="yes"
      false-value="no"
      label="北京市"
      @change="handleChange"
    ></a-checkbox>
    <span>{{ value3 }}</span>
  </div>
  <hr />

  <h3>复选框组 v-model</h3>
  <a-checkbox-group v-model="value4">
    <a-checkbox label="北京市" value="beijing"></a-checkbox>
    <a-checkbox label="上海市" value="shanghai"></a-checkbox>
    <a-checkbox label="广州市" value="guangzhou"></a-checkbox>
    <a-checkbox label="深圳市" value="shenzhen"></a-checkbox>
    <a-checkbox label="杭州市" value="hangzhou"></a-checkbox>
  </a-checkbox-group>
  {{ value4 }}
  <hr />

  <h3>复选框组 change事件</h3>
  <a-checkbox-group v-model="value5" @change="handleGroupChange">
    <a-checkbox label="北京市" value="beijing"></a-checkbox>
    <a-checkbox label="上海市" value="shanghai"></a-checkbox>
    <a-checkbox label="广州市" value="guangzhou"></a-checkbox>
    <a-checkbox label="深圳市" value="shenzhen"></a-checkbox>
    <a-checkbox label="杭州市" value="hangzhou"></a-checkbox>
  </a-checkbox-group>
  {{ value5 }}
  <hr />

  <h3>loading动画</h3>
  <div>
    <a-checkbox label="北京市" loading></a-checkbox>
    <a-checkbox type="primary" label="上海市" size="small" loading></a-checkbox>
    <a-checkbox type="success" label="广州市" size="default" loading></a-checkbox>
    <a-checkbox type="warning" label="深圳市" size="large" loading></a-checkbox>
    <a-checkbox type="error" label="杭州市" size="large" loading></a-checkbox>
  </div>
  <hr />

  <h3>单个复选框-beforeChange</h3>
  <div>
    <a-checkbox
      v-model="value6"
      label="北京市"
      :before-change="handleBeforeChange"
      @change="handleChange"
    ></a-checkbox>
    <a-checkbox label="北京市" disabled :before-change="handleBeforeChange"></a-checkbox>
    <span>{{ value6 }}</span>
  </div>
  <hr />

  <h3>复选框组-beforeChange</h3>
  <a-checkbox-group
    v-model="value7"
    :before-change="handleBeforeChange"
    @change="handleGroupChange"
  >
    <a-checkbox label="北京市" value="beijing"></a-checkbox>
    <a-checkbox label="上海市" value="shanghai"></a-checkbox>
    <a-checkbox label="广州市" value="guangzhou"></a-checkbox>
    <a-checkbox label="深圳市" value="shenzhen"></a-checkbox>
    <a-checkbox label="杭州市" value="hangzhou"></a-checkbox>
  </a-checkbox-group>
  {{ value7 }}
  <hr />

  <h3>单个复选框-beforeChange 失败</h3>
  <div>
    <a-checkbox
      v-model="value8"
      label="北京市"
      true-value="yes"
      false-value="no"
      :before-change="handleBeforeChange2"
    ></a-checkbox>
    <span>{{ value8 }}</span>
  </div>
  <hr />

  <h3>单个复选框-beforeChange 接收newVaue与oldValue</h3>
  <div>
    <a-checkbox
      v-model="value9"
      label="北京市"
      true-value="yes"
      false-value="no"
      :before-change="handleBeforeChange3"
    ></a-checkbox>
    <span>{{ value9 }}</span>
  </div>
  <hr />

  <h3>复选框组-beforeChange 接收newVaue与oldValue</h3>
  <a-checkbox-group
    v-model="value10"
    :before-change="handleBeforeChange4"
    @change="handleGroupChange"
  >
    <a-checkbox label="北京市" value="beijing"></a-checkbox>
    <a-checkbox label="上海市" value="shanghai"></a-checkbox>
    <a-checkbox label="广州市" value="guangzhou"></a-checkbox>
    <a-checkbox label="深圳市" value="shenzhen"></a-checkbox>
    <a-checkbox label="杭州市" value="hangzhou"></a-checkbox>
  </a-checkbox-group>
  {{ value10 }}
  <hr />

  <h3>复选框 全选</h3>
  <a-checkbox-all
    v-model="value11"
    type="error"
    direction="horizontal"
    size="large"
    text="check all"
    @change="handleChange5"
  >
    <a-checkbox value="beijing">北京市</a-checkbox>
    <a-checkbox value="shanghai">上海市</a-checkbox>
    <a-checkbox value="guangzhou">广州市</a-checkbox>
    <a-checkbox value="shenzhen">深圳市</a-checkbox>
    <a-checkbox value="hangzhou">杭州市</a-checkbox>
  </a-checkbox-all>
  <hr />

  <h3>全选复选框 禁用</h3>
  <a-checkbox-all v-model="value11" disabled type="success" @change="handleChange5">
    <a-checkbox value="beijing">北京市</a-checkbox>
    <a-checkbox value="shanghai">上海市</a-checkbox>
    <a-checkbox value="guangzhou">广州市</a-checkbox>
    <a-checkbox value="shenzhen">深圳市</a-checkbox>
    <a-checkbox value="hangzhou">杭州市</a-checkbox>
  </a-checkbox-all>
  <hr />

  <div style="height: 500px"></div>
</template>

<script setup lang="ts">
  import type { CheckboxValue } from '@ui-library/components/checkbox/src/types'
  import { ref } from 'vue'

  /* v-model */
  const value1 = ref(false)

  /* ture-value与false-value */
  const value2 = ref(false)

  /* change事件 */
  const value3 = ref('no')

  const handleChange = (value: string | number | boolean) => {
    console.log(value)
  }

  /* 复选框组 v-model */
  const value4 = ref<string[]>(['beijing'])

  /* 复选框组 change事件 */
  const value5 = ref<string[]>(['beijing'])

  const handleGroupChange = (value: CheckboxValue[]) => {
    console.log(value)
  }

  /* 阻止点击切换行为 */
  const value6 = ref(false)
  const value7 = ref(['beijing'])
  const handleBeforeChange = (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve()
      }, 1000)
    })
  }

  /* 单个复选框-beforeChange 失败 */
  const value8 = ref('yes')
  const handleBeforeChange2 = (): Promise<void> => {
    return new Promise((_resolve, reject) => {
      setTimeout(() => {
        reject()
      }, 1000)
    })
  }

  /* 单个复选框-beforeChange 失败 */
  const value9 = ref('yes')
  const handleBeforeChange3 = (newValue: any, oldValue: any): Promise<void> => {
    return new Promise((resolve) => {
      console.log(`newValue: ${newValue} oldValue: ${oldValue}`)
      setTimeout(() => {
        resolve()
      }, 1000)
    })
  }

  /* 单个复选框-beforeChange 失败 */
  const value10 = ref(['shanghai'])
  const handleBeforeChange4 = (newValue: any, oldValue: any): Promise<void> => {
    return new Promise((resolve) => {
      console.log('newValue:', newValue)
      console.log('oldValue:', oldValue)
      setTimeout(() => {
        resolve()
      }, 1000)
    })
  }

  /* 复选框 全选 */
  const value11 = ref<CheckboxValue[]>(['shanghai', 'guangzhou'])
  const handleChange5 = (value: CheckboxValue[], isAllChecked: boolean) => {
    console.log('change:', value, isAllChecked)
  }
</script>

<style scoped></style>
