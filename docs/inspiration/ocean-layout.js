export function oceanPageSize(width) {
  return width < 640 ? 6 : width < 1024 ? 9 : 12
}

export function bubbleStyle(index) {
  const sizes = [88, 70, 94, 77, 75, 98, 79, 90, 96, 81, 86, 72]
  return {
    '--scale': `${sizes[index % sizes.length]}%`,
    '--size': `${Math.round(sizes[index % sizes.length] * 2.35)}px`,
    '--delay': `${-index * 1.7}s`,
    '--duration': `${18 + (index % 5) * 3}s`,
    '--hue': `${175 + (index % 4) * 15}`,
    '--tilt': `${((index % 3) - 1) * 5}deg`,
  }
}

export function excerpt(text, limit = 52) {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > limit ? clean.slice(0, limit) + '…' : clean
}
