// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFunc = (...args: any[]) => any

/**
 * 将函数柯里化，使其可以分步接收参数
 *
 * @param fn - 需要柯里化的原函数
 * @param arity - 期望的参数数量，默认为 fn.length。
 *                当原函数有默认参数时，需要手动指定此值
 * @returns 柯里化后的函数
 *
 * @note
 * 适合所有参数都是必需的、按顺序填充的场景
 *
 * 如果要对有默认参数的函数使用柯里化：
 * - 默认参数必须放在参数列表的最后
 * - 需要手动设置 arity 参数
 *
 * ```
 * (a, b, c)     ✅ 正确
 * (a, b, c = 3) ✅ 正确（默认参数在最后）
 * (a, b = 2, c) ❌ 错误（默认参数不在最后）
 * ```
 */
export const curry = (fn: AnyFunc, arity = fn.length) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const curried = (...args: any[]): any => {
    if (args.length >= arity) {
      return fn(...args)
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (...nextArgs: any[]) => curried(...args, ...nextArgs)
  }
  return curried
}
