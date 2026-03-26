export const useStyle = () => {
  const fontSize = (value?: string | number) => {
    if (value === undefined) return {}
    let size = value
    if (!Number.isNaN(+size)) {
      size += 'px'
    }
    return { fontSize: size }
  }

  const color = (value?: string) => {
    if (value === undefined) return {}
    return { color: value }
  }

  const width = (value?: string | number) => {
    if (value === undefined) return {}
    let width = value
    if (!Number.isNaN(+width)) {
      width += 'px'
    }
    return { width }
  }

  return { fontSize, color, width }
}
