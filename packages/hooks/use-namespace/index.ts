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

export const userNamespace = (block: string) => {
  const namespace = defaultNamespace
  // 用于生成符合BEM规范的块类名
  const b = (blockSuffix = '') => _bem(namespace, block, blockSuffix)
  // 用于生成符合BEM规范的元素类名
  const e = (element: string) => _bem(namespace, block, undefined, element)
  // 用于生成符合BEM规范的修改器类名
  const m = (modifier: string, modifierValue?: string) =>
    _bem(namespace, block, undefined, undefined, modifier, modifierValue)
  return {
    namespace,
    b,
    e,
    m,
  }
}
