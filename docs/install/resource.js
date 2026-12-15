import { checkPath } from './plan.js'
import { validBrew } from './mac-plan.js'

export function attachmentPlatform(name, requested = '') {
  if (/\.(exe|msi|msix|appx)$/i.test(name)) return 'win'
  if (/\.(dmg|pkg|mpkg)$/i.test(name)) return 'mac'
  if (/^(mac|macOS)$/i.test(requested)) return 'mac'
  if (/^(both|通用|跨平台)$/i.test(requested)) return 'both'
  return 'win'
}

export function macChip(value) {
  if (/^(arm|arm64|aarch64|apple silicon)$/i.test(value)) return 'arm'
  if (/^(intel|x86_64|x64)$/i.test(value)) return 'intel'
  return 'auto'
}

export function releaseFields(form) {
  const {
    title,
    category,
    method,
    home,
    note,
    folder,
    winget,
    platform = 'win',
    chip = 'auto',
    macHome = '',
    brew = '',
    kind = 'cask',
  } = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
  if (
    !title ||
    !category ||
    /[\[\]【】]/.test(category) ||
    category.length > 24 ||
    title.length > 120
  )
    throw Error('请填写名称和分类，分类中请勿使用方括号。')
  if (Object.values(form).some((s) => s.length > 400 || /[\x00-\x1f\x7f]/.test(s)))
    throw Error('每项请使用单行文字，最长 400 字。')
  for (const link of [home, macHome]) {
    if (!link) continue
    let url
    try {
      url = new URL(link)
    } catch {}
    if (url?.protocol !== 'https:' || url.username || url.password)
      throw Error('请填写以 https:// 开头的官网地址。')
  }
  if (!['win', 'mac', 'both'].includes(platform) || !['auto', 'arm', 'intel'].includes(chip))
    throw Error('请选择附件所属平台和 Mac 芯片。')
  if (brew && (!validBrew(brew) || !['formula', 'cask'].includes(kind)))
    throw Error('仅填写 Homebrew 包名，例如 visual-studio-code 或 python@3.12。')
  if (
    method === 'WinGet' &&
    (winget.length > 100 || !/^[a-zA-Z0-9][\w.-]{0,79}\.[a-zA-Z0-9][\w-]{0,79}$/.test(winget))
  )
    throw Error('请填写正确的 WinGet 包 ID。')
  if (method === '解压' || (method === 'WinGet' && folder)) checkPath(folder)
  const lines = {
    分类: category,
    平台: { win: 'Windows', mac: 'macOS', both: '通用' }[platform],
    芯片: { auto: '通用', arm: 'Apple Silicon', intel: 'Intel' }[chip],
    安装方式: method,
    WinGet: method === 'WinGet' ? winget : '',
    安装目录: method === '手动' ? '' : folder,
    官网: home,
    Mac官网: macHome,
    Homebrew: brew,
    包类型: brew ? kind : '',
    说明: note,
  }
  return {
    title: '[' + category + '] ' + title,
    body: Object.entries(lines)
      .filter(([, v]) => v)
      .map(([k, v]) => k + '：' + v)
      .join('\n'),
  }
}

export function unpackScript(folder, sha) {
  if (!/^[a-f0-9]{64}$/.test(sha)) throw Error('缺少校验值')
  return [
    "$ErrorActionPreference = 'Stop'",
    "$target = '" + checkPath(folder) + "'",
    "$expected = '" + sha + "'",
    "$source = (Read-Host '请粘贴下载的 ZIP 完整路径').Trim().Trim('\"')",
    "if ([IO.Path]::GetExtension($source) -ine '.zip' -or !(Test-Path -LiteralPath $source -PathType Leaf)) {throw '请选择 ZIP 文件'}",
    "if (Test-Path -LiteralPath $target) {throw '目录已存在，已停止以免覆盖'}",
    'Add-Type -AssemblyName System.IO.Compression.FileSystem',
    '$lock = [IO.File]::OpenRead($source)',
    'try {',
    " if ((Get-FileHash -InputStream $lock -Algorithm SHA256).Hash -ine $expected) {throw '文件校验失败'}",
    ' $archive = [IO.Compression.ZipFile]::OpenRead($source)',
    ' try {',
    "  $root = [IO.Path]::GetFullPath($target) + '\\'",
    '  foreach ($entry in $archive.Entries) {',
    '   $file = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $entry.FullName))',
    "   if ($entry.FullName.Contains(':') -or !$file.StartsWith($root,[StringComparison]::OrdinalIgnoreCase)) { throw 'ZIP 内路径无效' }",
    '  }',
    '  if ((Read-Host "即将解压至 $target ，输入 YES 继续") -cne \'YES\') { return }',
    '  New-Item -Path $target -ItemType Directory | Out-Null',
    '  [IO.Compression.ZipFileExtensions]::ExtractToDirectory($archive,$target)',
    '  Write-Host "已解压至 $target"',
    ' } finally { $archive.Dispose() }',
    '} finally { $lock.Dispose() }',
  ].join('\r\n')
}
