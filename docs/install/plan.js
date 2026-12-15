// Rules are loaded with the private catalog. Never infer a path from the row number.
export function validateRules(entries, rules) {
  const ids = new Set()
  for (const [asset, rule] of Object.entries(rules.packages)) {
    if (
      !entries.some(
        (item) => item.asset === asset && (item.installable || /\.(exe|msi)$/i.test(asset)),
      )
    )
      throw Error('无效的安装包')
    if (rule.id) {
      if (!/^[a-zA-Z0-9][\w.-]{1,99}$/.test(rule.id) || ids.has(rule.id))
        throw Error('无效或重复的 WinGet ID')
      ids.add(rule.id)
    }
    if (rule.folder) checkPath(rules.root + '\\' + rule.folder)
    if (rule.common && !rule.id) throw Error('常用方案缺少包名')
  }
  return rules
}

export function checkPath(path) {
  const parts = path.split('\\')
  if (
    path.length > 180 ||
    !/^[A-Za-z]:$/.test(parts.shift()) ||
    parts.length < 1 ||
    parts.some(
      (s) =>
        !/^[\p{L}\d_][\p{L}\d_ .()-]*$/u.test(s) ||
        /[. ]$/.test(s) ||
        /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s),
    ) ||
    /^(windows|programdata|users|program files( \(x86\))?)$/i.test(parts[0])
  )
    throw Error('请使用本地磁盘上的独立软件目录，检查盘符、空格及特殊字符。')
  return path
}

export function buildPlan(entries, rules, selected, root, overrides, download = false) {
  validateRules(entries, rules)
  const seen = []
  const rows = entries
    .filter((entry) => selected.includes(entry.asset))
    .map(({ asset, name }) => {
      const rule = rules.packages[asset] || {}
      const id = download && rule.offline === false ? '' : rule.id || ''
      const folder = rule.folder || ''
      const suggested = rule.path || (folder ? root.replace(/\\$/, '') + '\\' + folder : '')
      const path = download || !id || !rule.location ? '' : overrides[asset] ?? suggested
      if (path) {
        const key = checkPath(path).toLowerCase() + '\\'
        if (seen.some((prev) => prev.startsWith(key) || key.startsWith(prev)))
          throw Error('每款软件需要独立的安装目录，请检查重复或嵌套路径。')
        seen.push(key)
      }
      return { name, id, path, manual: !id, asset, suggested }
    })
  return rows
}

// Pass values as data. No user text is interpolated into executable statements.
export function createScript(template, rows, download, dev = {}) {
  const tasks = rows.map(({ id, name, path, manual }) => ({
    kind: manual ? 'manual' : download ? 'download' : 'install',
    id,
    name,
    path: download ? '' : path,
  }))
  if (!download) {
    if (dev.volta) {
      for (const tool of ['node', 'pnpm']) {
        if (!/^\d+\.\d+\.\d+$/.test(dev[tool])) throw Error('请填写完整的 Node.js 和 pnpm 版本号。')
        tasks.push({ kind: 'volta', name: tool, id: tool + '@' + dev[tool] })
      }
    }
    if (dev.git) {
      if (
        !/^[\p{L}\d_][\p{L}\d_. -]{0,79}$/u.test(dev.user) ||
        !/^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(dev.email)
      )
        throw Error('请填写有效的 Git 用户名和邮箱。')
      tasks.push(
        { kind: 'git', name: 'Git 用户名', id: 'user.name', value: dev.user },
        { kind: 'git', name: 'Git 邮箱', id: 'user.email', value: dev.email },
      )
    }
    if (dev.code) {
      const ids = [...new Set(dev.extensions.trim().split(/[\s,，]+/))]
      if (!ids.every((id) => /^[a-z0-9][\w-]*\.[a-z0-9][\w-]*$/i.test(id)))
        throw Error('扩展 ID 格式为 发布者.扩展名，多项用空格分隔。')
      for (const id of ids) tasks.push({ kind: 'extension', name: id, id })
    }
  }
  if (!tasks.some((t) => t.kind !== 'manual'))
    throw Error('请先选择可批量处理的软件或开发环境任务。')
  const payload = JSON.stringify(tasks, null, 2).replace(
    /['\u2018-\u201b]/g,
    (ch) => '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'),
  )
  return '\uFEFF' + template.replace('__TASKS__', () => payload).replace(/\r?\n/g, '\r\n')
}
