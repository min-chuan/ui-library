// 封装符合BEM规范的私有类名生成函数
const _bem = (
  namespace: string,
  block: string,
  blockSuffix?: string,
  element?: string,
  modifier?: string,
  modifierValue?: string
) => {
  let className = `${namespace}-${block}`
  blockSuffix && (className += `-${blockSuffix}`)
  element && (className += `__${element}`)
  modifier && (className += `--${modifier}`)
  modifierValue && (className += `_${modifierValue}`)
  return className
}

// 组件库统一的命名空间
const defaultNamespace = 'a'

export const useNamespace = (block: string) => {
  const namespace = defaultNamespace
  // 定义b函数,用于生成符合BEM规范的块类名
  const b = (blockSuffix = '') => _bem(namespace, block, blockSuffix)
  // 定义e函数,用于生成符合BEM规范的元素类名
  const e = (element: string) => _bem(namespace, block, undefined, element)
  // 定义m函数,用于生成符合BEM规范的修改器类名
  const m = (modifier: string, modifierValue?: string) =>
    _bem(namespace, block, undefined, undefined, modifier, modifierValue)
  // 定义is函数,用于生成状态类名
  const is = (activeName: string, state: boolean): string => (state ? `is-${activeName}` : '')

  return {
    namespace,
    b,
    e,
    m,
    is,
  }
}
