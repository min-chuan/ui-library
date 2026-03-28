const transformStyleValue = (cssName: string, value?: string | number) => {
  if (value === undefined) return {}
  let result = value
  if (!Number.isNaN(+result)) {
    result += 'px'
  }
  return { [cssName]: result }
}

export const useStyle = () => {
  const fontSize = (value?: string | number) => {
    return transformStyleValue('fontSize', value)
  }

  const color = (value?: string) => {
    if (value === undefined) return {}
    return { color: value }
  }

  const width = (value?: string | number) => {
    return transformStyleValue('width', value)
  }

  const height = (value?: string | number) => {
    return transformStyleValue('height', value)
  }

  const rowGap = (value?: string | number) => {
    return transformStyleValue('rowGap', value)
  }

  return { fontSize, color, width, height, rowGap }
}
