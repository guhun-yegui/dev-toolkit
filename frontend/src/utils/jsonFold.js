/**
 * 解析格式化 JSON 文本中的可折叠区域（跨行的对象/数组）
 */
export function findFoldRegions(text) {
  if (!text) return []

  const lines = text.split('\n')
  const regions = []
  const stack = []
  let inString = false
  let escape = false

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx]
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]

      if (escape) {
        escape = false
        continue
      }

      if (ch === '\\' && inString) {
        escape = true
        continue
      }

      if (ch === '"') {
        inString = !inString
        continue
      }

      if (inString) continue

      if (ch === '{' || ch === '[') {
        stack.push({ line: lineIdx, char: ch })
      } else if (ch === '}' || ch === ']') {
        const open = stack.pop()
        if (open && open.line < lineIdx) {
          regions.push({
            id: `${open.line}-${lineIdx}`,
            startLine: open.line,
            endLine: lineIdx,
            openChar: open.char,
            closeChar: ch
          })
        }
      }
    }
  }

  return regions
}

export function formatCollapsedLine(line, region) {
  const trimmed = line.trimEnd()
  if (trimmed.endsWith('{') || trimmed.endsWith('[')) {
    return `${trimmed} ... ${region.closeChar}`
  }
  return `${trimmed} ... ${region.closeChar}`
}

export function buildDisplayItems(lines, regions, collapsedIds) {
  const collapsed = new Set(collapsedIds)

  function isHiddenLine(lineIdx) {
    return regions.some(
      (region) =>
        collapsed.has(region.id) && lineIdx > region.startLine && lineIdx <= region.endLine
    )
  }

  const items = []
  for (let i = 0; i < lines.length; i++) {
    if (isHiddenLine(i)) continue

    const region = regions.find((r) => r.startLine === i)
    let text = lines[i]

    if (region && collapsed.has(region.id)) {
      text = formatCollapsedLine(text, region)
    }

    items.push({
      lineIndex: i,
      text,
      region: region || null,
      collapsed: region ? collapsed.has(region.id) : false
    })
  }

  return items
}
