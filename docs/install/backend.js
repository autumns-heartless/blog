import { checkPath } from './plan.js'

export const backendRoot = 'D:\\02_BackendEnv'
export const backendTools = [
  {
    key: 'jdk',
    name: 'Temurin JDK 8',
    id: 'EclipseAdoptium.Temurin.8.JDK',
    folder: 'java\\temurin-8',
    command: 'javac.exe',
    bin: 'bin\\javac.exe',
    note: 'WinGet 安装 JDK 8，检查 Java 编译器。',
  },
  {
    key: 'maven',
    name: 'Maven 3.9.12',
    folder: 'maven\\apache-maven-3.9.12',
    command: 'mvn.cmd',
    bin: 'bin\\mvn.cmd',
    note: '校验 Apache 官方 ZIP，需先具备 JDK。',
  },
  {
    key: 'python',
    name: 'Python 3.12',
    id: 'astral-sh.uv',
    folder: 'python\\uv',
    command: 'python3.12.exe',
    note: 'uv 使用默认位置，按 3.12 系列安装 Python。',
  },
  {
    key: 'mysql',
    name: 'MySQL 8.4',
    id: 'Oracle.MySQL',
    folder: 'mysql\\mysql-8.4',
    bin: 'bin\\mysqld.exe',
    command: 'mysqld.exe',
    ports: [3306],
    service: 'mysql|mariadb',
    note: '使用 8.4 系列安装包，配置时保留原有数据库。',
  },
  {
    key: 'redis',
    name: 'Memurai Developer',
    id: 'Memurai.MemuraiDeveloper',
    folder: 'redis\\memurai-4.3',
    bin: 'memurai.exe',
    command: 'memurai.exe',
    ports: [6379],
    service: 'memurai|redis',
    note: 'Redis 兼容服务，仅供开发。版本以 WinGet 为准。',
  },
  {
    key: 'postgres',
    name: 'PostgreSQL 16',
    id: 'PostgreSQL.PostgreSQL.16',
    folder: 'postgresql\\16',
    bin: 'pgsql\\bin\\postgres.exe',
    command: 'postgres.exe',
    ports: [15432, 5432],
    service: 'postgres',
    note: '默认端口 5432，也检查自定义端口 15432。',
  },
]

export function backendPlan(selected, root) {
  const base = checkPath(root.trim().replace(/\\$/, ''))
  const items = backendTools.filter((tool) => selected.includes(tool.key))
  if (!items.length) throw Error('请至少选择一项后端环境。')
  return items.map((item) => ({ ...item, path: checkPath(base + '\\' + item.folder) }))
}

export function backendScript(template, selected, root, install) {
  const rows = backendPlan(selected, root)
  const payload = JSON.stringify(rows, null, 2)
  const [check, setup] = template.split('# --- INSTALL ---')
  if (!setup || !check.includes('__TOOLS__')) throw Error('脚本模板不完整。')
  const jdk = backendPlan(['jdk'], root)[0]
  const source =
    check.replace('__TOOLS__', () => payload) +
    (install ? setup.replace('__JDK__', () => jdk.path) : '')
  return '\uFEFF' + source.replace(/\r?\n/g, '\r\n')
}
