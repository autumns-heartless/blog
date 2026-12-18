// Only whole stage numbers start a group. Subheadings (e.g. 23.1) and their
// tables stay in order so the reader can navigate even across closed stages.
export function groupStages(progress) {
  const doc = progress.ownerDocument
  let stage
  for (const node of Array.from(progress.children)) {
    if (node.matches('h3')) {
      stage = undefined
      continue
    }
    const match = node.matches('h4') && node.textContent.trim().match(/^(\d+)\s+(.+)$/)
    if (match) {
      const [, number, title] = match
      const row = node.nextElementSibling?.querySelector('tr.major')
      const summary = doc.createElement('summary')
      stage = doc.createElement('details')
      stage.className = 'plan-stage'
      node.before(stage)
      stage.append(summary)
      summary.append(node)
      const label = doc.createElement('span')
      const status = doc.createElement('span')
      label.className = 'stage-number'
      status.className = 'stage-status'
      label.textContent = number
      status.textContent = row?.cells[2]?.textContent.trim() ?? ''
      node.replaceChildren(label, title, status)
    } else if (stage) {
      stage.append(node)
    }
  }
}
