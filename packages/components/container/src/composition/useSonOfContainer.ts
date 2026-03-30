import { useCurrentInstance } from '@ui-library/hooks'

export const useSonOfContainer = () => {
  const _current = useCurrentInstance()
  if (_current.parent?.type.name !== 'a-container') {
    console.warn(`[ui-library] [${_current.type.name}] 组件必须是 a-container 的直接子节点！`)
  }
}
