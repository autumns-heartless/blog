export function validBrew(name) {
  return (
    typeof name === 'string' && /^[a-z0-9][a-z0-9@+._-]{0,99}$/.test(name) && !name.includes('..')
  )
}
export const macEnvironment = [
  { name: 'Git', brew: 'git', category: '基础工具', common: true },
  { name: 'VS Code', brew: 'visual-studio-code', kind: 'cask', category: '基础工具', common: true },
  {
    name: 'Node.js',
    brew: 'node',
    category: '前端',
    common: true,
    note: '跟随 Homebrew 当前版。已有 Node 版本管理器时可取消。',
  },
  { name: 'pnpm', brew: 'pnpm', category: '前端', common: true, note: '需要兼容的 Node.js。' },
  {
    name: 'Zulu JDK 8',
    brew: 'zulu@8',
    kind: 'cask',
    category: '后端',
    note: '适用于 Java 8 项目，不修改 JAVA_HOME。',
  },
  { name: 'Maven', brew: 'maven', category: '后端', note: 'Homebrew 会另装其依赖的 OpenJDK。' },
  { name: 'Python 3.12', brew: 'python@3.12', category: '后端', note: '使用 python3.12 启动。' },
  { name: 'MySQL 8.4', brew: 'mysql@8.4', category: '数据库与缓存' },
  { name: 'Redis', brew: 'redis', category: '数据库与缓存' },
  { name: 'PostgreSQL 16', brew: 'postgresql@16', category: '数据库与缓存' },
].map((row) => ({ kind: 'formula', key: row.brew, ...row }))

export function brewChoices(apps) {
  const seen = new Set()
  return apps.filter((row) => {
    const kind = row.kind ?? 'cask'
    if (!validBrew(row.brew) || !['formula', 'cask'].includes(kind)) return false
    const id = kind + ':' + row.brew
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
}

export function macPlan(rows, chip = 'auto') {
  if (!['arm', 'intel', 'auto'].includes(chip) || rows.some((row) => row.arch && row.arch !== chip))
    throw Error('请检查芯片选项。')
  if (!rows.length || brewChoices(rows).length !== rows.length)
    throw Error('请选择有效且不重复的 Homebrew 包。')
  const file =
    rows
      .map((row) => {
        if (row.kind !== 'formula') return 'cask "' + row.brew + '"'
        const skip = /^(mysql|postgresql|redis)(@|$)/.test(row.brew)
        return 'brew "' + row.brew + '"' + (skip ? ', args: ["skip-post-install"]' : '')
      })
      .join('\n') + '\n'
  const arch = chip === 'arm' ? 'arm64' : chip === 'intel' ? 'x86_64' : ''
  const lines = [
    '(',
    '  if [ "$(uname -s)" != Darwin ]; then echo "请在 Mac 终端执行"; exit 1; fi',
    '  if [ "$(sysctl -n sysctl.proc_translated 2>/dev/null)" = 1 ]; then echo "请使用原生终端，关闭 Rosetta 后重试"; exit 1; fi',
    ...(arch
      ? ['  if [ "$(uname -m)" != ' + arch + ' ]; then echo "芯片不匹配，请重新选择"; exit 1; fi']
      : []),
    '  if ! command -v brew >/dev/null; then echo "请先在 https://brew.sh/ 安装 Homebrew 并配置 PATH"; exit 1; fi',
    '  export HOMEBREW_NO_AUTO_UPDATE=1 HOMEBREW_NO_INSTALL_CLEANUP=1',
    '  unset HOMEBREW_BUNDLE_UPGRADE HOMEBREW_BUNDLE_UPGRADE_FORMULAE HOMEBREW_BUNDLE_INSTALL',
  ]
  const command = (action) =>
    [
      ...lines,
      '  brew bundle ' + action + " --no-upgrade --file=- <<'BREWFILE'",
      file + 'BREWFILE',
      ')',
    ].join('\n')
  return { file, check: command('check --verbose'), install: command('install') }
}
