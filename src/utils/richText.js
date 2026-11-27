// Tiny, safe text helpers for learning content (no v-html).

// "The **word** here" -> [{ text: 'The ', bold: false }, { text: 'word', bold: true }, ...]
export function splitBold(text = '') {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map(part => part.startsWith('**') && part.endsWith('**')
      ? { text: part.slice(2, -2), bold: true }
      : { text: part, bold: false })
}

// "Glaciers [move]{A} downhill [because of]{B} ..." -> [{ text }, { text: 'move', letter: 'A' }, ...]
export function splitUnderlined(sentence = '') {
  const parts = []
  const pattern = /\[([^\]]+)\]\{([A-D])\}/g
  let last = 0
  let match
  while ((match = pattern.exec(sentence))) {
    if (match.index > last) parts.push({ text: sentence.slice(last, match.index) })
    parts.push({ text: match[1], letter: match[2] })
    last = pattern.lastIndex
  }
  if (last < sentence.length) parts.push({ text: sentence.slice(last) })
  return parts
}

// "A _____ B" -> ['A ', ' B'] (blank goes between the pieces)
export function splitBlank(prompt = '') {
  return String(prompt).split(/_{3,}/)
}

export function toParagraphs(body) {
  if (!body) return []
  return Array.isArray(body) ? body : [body]
}
