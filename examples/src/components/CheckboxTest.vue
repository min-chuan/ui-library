<template>
  <h3>基础用法</h3>
  <div>
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市"></a-checkbox>
  </div>
  <hr />

  <h3>勾选状态</h3>
  <div>
    <a-checkbox label="北京市" checked></a-checkbox>
    <a-checkbox label="上海市" checked></a-checkbox>
  </div>
  <hr />

  <h3>勾选状态</h3>
  <div>
    <a-checkbox label="北京市" disabled></a-checkbox>
    <a-checkbox label="上海市" checked disabled></a-checkbox>
  </div>
  <hr />

  <h3>主题颜色</h3>
  <div>
    <a-checkbox label="北京市"></a-checkbox>
    <a-checkbox label="上海市" type="primary"></a-checkbox>
    <a-checkbox label="上海市" type="success"></a-checkbox>
    <a-checkbox label="上海市" type="warning"></a-checkbox>
    <a-checkbox label="上海市" type="error"></a-checkbox>
  </div>
  <hr />

  <h3>主题颜色 - disabled</h3>
  <div>
    <a-checkbox label="北京市" disabled></a-checkbox>
    <a-checkbox label="上海市" type="primary" disabled></a-checkbox>
    <a-checkbox label="上海市" type="success" disabled></a-checkbox>
    <a-checkbox label="上海市" type="warning" disabled></a-checkbox>
    <a-checkbox label="上海市" type="error" disabled></a-checkbox>
  </div>
  <hr />

  <h3>主题颜色 - checked</h3>
  <div>
    <a-checkbox checked label="北京市"></a-checkbox>
    <a-checkbox checked label="上海市" type="primary"></a-checkbox>
    <a-checkbox checked label="上海市" type="success"></a-checkbox>
    <a-checkbox checked label="上海市" type="warning"></a-checkbox>
    <a-checkbox checked label="上海市" type="error"></a-checkbox>
  </div>
  <hr />

  <h3>主题颜色 - checked / disabled</h3>
  <div>
    <a-checkbox checked label="北京市" disabled></a-checkbox>
    <a-checkbox checked label="上海市" type="primary" disabled></a-checkbox>
    <a-checkbox checked label="上海市" type="success" disabled></a-checkbox>
    <a-checkbox checked label="上海市" type="warning" disabled></a-checkbox>
    <a-checkbox checked label="上海市" type="error" disabled></a-checkbox>
  </div>
  <hr />
</template>

<script setup lang="ts"></script>

<style scoped></style>
