// HTML元素类型守卫

export const hasSelect = (
  element: HTMLElement | null
): element is HTMLElement & { select: () => void } => {
  return element !== null && 'select' in element
}
