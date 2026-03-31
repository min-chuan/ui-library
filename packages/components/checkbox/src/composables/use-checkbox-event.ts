export const useCheckboxEvent = () => {
  const clickEvent = (e: MouseEvent) => {
    // 阻止复选框选中状态的默认行为
    e.preventDefault()
  }

  return { clickEvent }
}
