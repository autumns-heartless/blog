import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { brewChoices, validBrew, macPlan, macEnvironment } from '../docs/install/mac-plan.js'

test('只接受合法包名和类型，相同包只展示一次，不把展示文字当指令', () => {
  const a = { brew: 'wechat', name: 'unsafe text', category: 'example' }
  assert.deepEqual(
    brewChoices([a, { ...a, kind: 'cask' }, { ...a, kind: 'invalid' }, { brew: 'bad name' }, {}]),
    [a],
  )
  for (const brew of [
    '--help',
    'a/path',
    'a..b',
    'a"',
    '$(cmd)',
    'a\nb',
    'foo bar',
    'abc#{}',
    'a'.repeat(101),
    null,
    undefined,
    12,
  ]) {
    assert.equal(validBrew(brew), false)
    assert.throws(() => macPlan([{ brew }]))
  }
  assert.equal(macPlan([a]).file, 'cask "wechat"\n')
  assert.throws(() => macPlan([]))
  assert.throws(() => macPlan([a, a]))
  assert.throws(() => macPlan([a], 'arm64'))
  assert.throws(() => macPlan([{ ...a, arch: 'arm' }], 'intel'))
})
test('Mac 环境覆盖开发工具、数据库及缓存，不启动服务或主动升级', () => {
  const plan = macPlan(macEnvironment)
  assert.deepEqual(
    macEnvironment.map((x) => x.brew),
    [
      'git',
      'visual-studio-code',
      'node',
      'pnpm',
      'zulu@8',
      'maven',
      'python@3.12',
      'mysql@8.4',
      'redis',
      'postgresql@16',
    ],
  )
  assert.equal(macEnvironment.filter((x) => x.common).length, 4)
  assert.equal(plan.file.match(/skip-post-install/g).length, 3)
  assert.match(plan.file, /cask "zulu@8"/)
  assert.match(plan.file, /brew "python@3.12"/)
  assert.match(plan.check, /bundle check --verbose --no-upgrade/)
  assert.doesNotMatch(plan.check, /bundle install/)
  assert.match(plan.install, /bundle install --no-upgrade/)
  assert.doesNotMatch(plan.install, /brew (upgrade|services)|restart_service|sudo |cleanup|curl /)
})
const bash = process.platform === 'win32' ? 'C:\\Program Files\\Git\\bin\\bash.exe' : '/bin/bash'
test(
  '使用模拟命令检查脚本参数、清单传递和芯片保护，不调用真实 Homebrew',
  { skip: !existsSync(bash) },
  () => {
    const plan = macPlan(macEnvironment, 'arm')
    function run(command, platform = 'Darwin', cpu = 'arm64', translated = '0', brew = true) {
      const input = [
        'uname() { if [ "$1" = "-s" ]; then echo ' + platform + '; else echo ' + cpu + '; fi; }',
        'sysctl() { echo ' + translated + '; }',
        brew ? 'brew() { echo "$*"; cat; }' : 'PATH=/nonexistent',
        command,
      ].join('\n')
      const result = spawnSync(bash, ['--noprofile', '--norc'], {
        input,
        encoding: 'utf8',
        env: { ...process.env, BASH_ENV: '' },
      })
      return { status: result.status, out: result.stdout.replace(/\r\n/g, '\n') }
    }
    assert.deepEqual(run(plan.install), {
      status: 0,
      out: 'bundle install --no-upgrade --file=-\n' + plan.file,
    })
    assert.deepEqual(run(plan.check), {
      status: 0,
      out: 'bundle check --verbose --no-upgrade --file=-\n' + plan.file,
    })
    for (const args of [
      ['Linux'],
      ['Darwin', 'x86_64'],
      ['Darwin', 'arm64', '1'],
      ['Darwin', 'arm64', '0', false],
    ]) {
      const result = run(plan.install, ...args)
      assert.equal(result.status, 1)
      assert.doesNotMatch(result.out, /bundle install/)
    }
  },
)
