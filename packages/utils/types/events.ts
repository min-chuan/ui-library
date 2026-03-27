// 事件类型守卫

export const hasValue = (target: EventTarget | null): target is EventTarget & { value: string } => {
  return target !== null && 'value' in target
}
