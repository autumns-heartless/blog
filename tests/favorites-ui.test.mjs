import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'

test('收藏时间、热度按数据显隐、分页及可复制的纯文本总结弹窗', async () => {
  const require = createRequire(import.meta.url)
  const { parse, compileScript } = require('vue/compiler-sfc')
  const viteRequire = createRequire(require.resolve('vitepress/package.json'))
  const { transformWithEsbuild } = viteRequire('vite')
  const dom = new JSDOM('<!doctype html><div id="app"></div>', {
    url: 'https://example.test/favorites/',
  })
  const old = {}
  for (const key of [
    'window',
    'document',
    'Element',
    'HTMLElement',
    'SVGElement',
    'localStorage',
    'sessionStorage',
  ]) {
    old[key] = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  old.requestAnimationFrame = Object.getOwnPropertyDescriptor(globalThis, 'requestAnimationFrame')
  globalThis.requestAnimationFrame = (callback) => setTimeout(callback, 0)
  dom.window.scrollTo = () => {}
  dom.window.HTMLElement.prototype.scrollIntoView = () => {}
  dom.window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  dom.window.HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  const style = dom.window.document.createElement('style')
  style.textContent = await readFile(
    new URL('../docs/favorites/favorites.css', import.meta.url),
    'utf8',
  )
  dom.window.document.head.append(style)
  let copied = ''
  let rejectCopy = false
  Object.defineProperty(dom.window.navigator, 'clipboard', {
    value: {
      writeText: async (value) => {
        if (rejectCopy) throw new Error('Permission denied')
        copied = value
      },
    },
  })
  const file = new URL('../docs/favorites/Favorites.vue', import.meta.url)
  const guideFile = new URL('../docs/favorites/FavoritesGuide.vue', import.meta.url)
  const { descriptor: guideDescriptor } = parse(await readFile(guideFile, 'utf8'))
  const compiledGuide = compileScript(guideDescriptor, {
    id: 'favorite-guide-test',
    inlineTemplate: true,
  }).content.replace(/import \{ withBase \} from 'vitepress'/, 'const withBase = (value) => value')
  style.textContent += '\n' + guideDescriptor.styles.map((entry) => entry.content).join('\n')
  const { descriptor } = parse(await readFile(file, 'utf8'))
  const compiled = compileScript(descriptor, { id: 'favorite-ui-test', inlineTemplate: true })
    .content.replace(/import \{ withBase \} from 'vitepress'/, 'const withBase = (value) => value')
    .replace("from './collection'", "from '../../docs/favorites/collection.js'")
    .replace("from './FavoritesGuide.vue'", "from './guide-" + process.pid + ".mjs'")
    .replace(
      "import FavoriteCover from './FavoriteCover.vue'",
      "const FavoriteCover = { template: '<span />' }",
    )
  const dir = new URL('../.tmp/favorites-ui-tests/', import.meta.url)
  await mkdir(dir, { recursive: true })
  const moduleFile = new URL('component-' + process.pid + '.mjs', dir)
  const guideModuleFile = new URL('guide-' + process.pid + '.mjs', dir)
  let app
  try {
    const guideCode = await transformWithEsbuild(compiledGuide, 'FavoritesGuide.ts', {
      loader: 'ts',
      target: 'es2022',
    })
    await writeFile(guideModuleFile, guideCode.code)
    const { code } = await transformWithEsbuild(compiled, 'Favorites.ts', {
      loader: 'ts',
      target: 'es2022',
    })
    await writeFile(moduleFile, code)
    const { createApp, nextTick, reactive, h } = await import('vue')
    const { default: Favorites } = await import(moduleFile.href)
    const favorites = Array.from({ length: 31 }, (_, index) => ({
      id: 'ui-' + index,
      name: index === 30 ? '末页唯一文章' : '文章' + index,
      date: '2026-12-16',
      ...(index === 0 ? { sharedAt: '2026-12-17T00:12:00+08:00' } : {}),
      category: '技术',
      type: 'article',
      status: '待读',
      tags: ['前端'],
      summary: '测试摘要',
      note: '收藏理由',
      archived: index === 0,
      originalUrl: index === 1 ? 'javascript:alert(1)' : 'https://example.org/' + index,
      links: [],
      sourceCheck: { httpStatus: index === 0 ? 404 : 403, checkedAt: '2026-12-17T05:10:00Z' },
      ...([0, 2, 3, 4, 5, 6].includes(index)
        ? {
            ...(index === 0
              ? {
                  cover: 'https://example.org/cover.jpg',
                  coverSource: { kind: 'topic-photo' },
                }
              : {}),
            aiSummary: {
              what: '<script>unsafe()</script> 工具介绍',
              why: '降低重复劳动',
              how: ['先配置', '再使用'],
              basis: 'partial-text',
              generatedAt: '2026-12-17T02:00:00Z',
              sourceKind: {
                0: 'article-text',
                2: 'post-caption',
                3: 'video-caption',
                4: 'site-overview',
                5: 'project-readme',
              }[index],
            },
          }
        : {}),
      ...(index === 7
        ? {
            aiSummary: {
              format: 'adaptive-v1',
              lead: '先定义验收条件，再开始写代码。',
              points: ['每次任务明确目标和边界', '<script>不执行图片文字</script>'],
              sections: [
                { title: '操作顺序', items: ['写下验收条件', '实现后逐条核对'], ordered: true },
                { title: '图中资源', items: ['规范模板', '检查清单'] },
              ],
              advice: ['从一个小任务试用'],
              basis: 'partial-text',
              generatedAt: '2026-12-17T02:00:00Z',
              sourceKind: 'post-images',
              evidence: {
                imagesRead: 2,
                imagesTotal: 3,
                note: '已读取 2/3 张图片，剩余 1 张无法读取。',
              },
              caveat: '未取得全部图片。',
            },
          }
        : {}),
    }))
    localStorage.setItem(
      'favorites:personal:v2',
      JSON.stringify({ 'ui-0': { archived: true, status: '已读' } }),
    )
    sessionStorage.setItem(
      'favorites:browse:v3',
      JSON.stringify({ filters: { sort: 'likes-heat', metric: 'likes', heatMin: '100' } }),
    )
    let backupCalls = 0
    const props = {
      favorites,
      tip: { intro: '收藏', command: '保存', description: '测试' },
      loadBackup: async () => {
        backupCalls++
        throw new Error('不应加载正文')
      },
    }
    const settle = async () => {
      await nextTick()
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    }
    const mount = async () => {
      app = createApp(Favorites, props)
      app.mount(document.querySelector('#app'))
      await settle()
    }
    const click = async (label) => {
      const button = [...document.querySelectorAll('button')].find(
        (el) => el.textContent.trim() === label || el.getAttribute('aria-label') === label,
      )
      assert.ok(button, '找不到按钮：' + label)
      button.click()
      await settle()
    }
    const input = async (selector, value) => {
      const el = document.querySelector(selector)
      assert.ok(el)
      el.value = value
      el.dispatchEvent(
        new dom.window.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }),
      )
      await settle()
    }
    await mount()
    const helpTrigger = document.querySelector('[aria-label="查看收藏添加与发布流程"]')
    assert.ok(helpTrigger.closest('.title-row'), '帮助入口应紧邻收藏标题')
    document.querySelector('.favorites-guide').dispatchEvent(new dom.window.Event('mouseenter'))
    await settle()
    assert.match(document.querySelector('[role="tooltip"]').textContent, /点击查看完整流程/)
    helpTrigger.dispatchEvent(
      new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    )
    await settle()
    assert.equal(document.querySelector('[role="tooltip"]'), null)
    await click('查看收藏添加与发布流程')
    const guideDialog = document.querySelector('.favorites-guide-dialog')
    assert.equal(guideDialog.open, true)
    assert.equal(helpTrigger.getAttribute('aria-expanded'), 'true')
    assert.equal(document.body.style.overflow, 'hidden')
    assert.match(guideDialog.textContent, /先整理，不发布/)
    assert.match(guideDialog.textContent, /完整图片组/)
    assert.match(guideDialog.textContent, /暂不提供直接上传入口/)
    assert.equal(guideDialog.querySelector('a'), null, '帮助弹窗不应指向已删除的规范文章')
    const photoCredit = document.querySelector('details.photo-credit')
    assert.ok(photoCredit, '配图来源应保留在收藏页内')
    assert.equal(photoCredit.querySelectorAll('li').length, 5)
    assert.match(photoCredit.textContent, /MichaelMaggs/)
    assert.match(photoCredit.textContent, /CC BY-SA 3.0/)
    for (const link of photoCredit.querySelectorAll('a')) {
      assert.ok(['https:', 'http:'].includes(link.protocol))
      assert.doesNotMatch(link.pathname, /^\/workflow\//)
    }
    await click('复制添加指令')
    assert.equal(copied, '把这些加入博客收藏夹，按项目里的收藏规范处理并同步线上。')
    assert.match(guideDialog.querySelector('[role="status"]').textContent, /已复制/)
    rejectCopy = true
    await click('复制添加指令')
    assert.match(guideDialog.querySelector('[role="status"]').textContent, /复制失败/)
    rejectCopy = false
    guideDialog.dispatchEvent(new dom.window.Event('cancel', { cancelable: true }))
    await settle()
    assert.equal(document.querySelector('.favorites-guide-dialog'), null)
    assert.equal(document.body.style.overflow, '')
    assert.equal(document.activeElement, helpTrigger)
    await click('查看收藏添加与发布流程')
    document
      .querySelector('.favorites-guide-dialog')
      .dispatchEvent(
        new dom.window.MouseEvent('click', { clientX: -10, clientY: -10, bubbles: true }),
      )
    await settle()
    assert.equal(document.querySelector('.favorites-guide-dialog'), null)
    assert.equal(document.querySelectorAll('.favorite-card').length, 12)
    assert.match(document.querySelector('.results-bar').textContent, /共 31 条/)
    assert.match(document.querySelector('.favorite-card').textContent, /文章0/)
    assert.deepEqual(
      [...document.querySelector('[aria-label="排序方式"]').options].map((x) => x.value),
      ['collected-desc', 'collected-asc', 'published-desc'],
    )
    assert.equal(document.querySelector('[aria-label="热度指标"]'), null)
    assert.ok(!document.querySelector('.advanced-filters').textContent.includes('热度'))
    for (const label of ['归档', '待体验', '待读', '保存笔记', '批量整理'])
      assert.ok(!document.querySelector('main').textContent.includes(label))
    assert.equal(document.querySelectorAll('iframe,video,textarea').length, 0)
    const first = document.querySelector('.favorite-card')
    assert.equal(document.querySelectorAll('.not-found-ribbon').length, 1)
    assert.equal(first.querySelector('.not-found-ribbon').textContent.trim(), '404')
    assert.equal(
      first.querySelector('.not-found-ribbon').getAttribute('aria-label'),
      '原文链接返回404',
    )
    assert.match(first.textContent, /主题配图/)
    assert.match(first.textContent, /发表未知/)
    assert.match(first.textContent, /收藏2026\.12\.17/)
    assert.equal(first.querySelector('.item-dates dd').title, '导入时间：2026.12.16')
    const imported = document.querySelectorAll('.favorite-card')[1]
    assert.equal(imported.querySelector('.item-dates dt').textContent, '导入')
    assert.match(imported.querySelector('.item-dates dd').title, /原始收藏时间未知/)
    assert.match(first.textContent, /总结依据：文章文字/)
    const pending = document
      .querySelectorAll('.favorite-card')[1]
      .querySelector('.card-actions button')
    assert.equal(pending.disabled, true)
    assert.equal(pending.textContent.trim(), '待补充')
    assert.match(pending.title, /暂未获取/)
    pending.click()
    await settle()
    assert.equal(document.querySelector('dialog').open, false)
    const external = first.querySelector('.card-actions a')
    assert.equal(external.href, 'https://example.org/0')
    assert.equal(external.target, '_blank')
    assert.equal(external.rel, 'noopener noreferrer')
    assert.equal(
      document.querySelectorAll('.favorite-card')[1].querySelector('.card-actions a'),
      null,
    )
    first.querySelector('img').dispatchEvent(new dom.window.Event('error'))
    await settle()
    assert.match(first.textContent, /暂无封面/)
    assert.ok(first.querySelector('.not-found-ribbon'), '封面加载失败后仍保留404标识')
    const trigger = first.querySelector('.card-actions button')
    await click('AI 总结：文章0')
    assert.equal(document.querySelector('dialog').open, true)
    assert.equal(document.body.style.overflow, 'hidden')
    assert.match(document.querySelector('dialog').textContent, /是什么？/)
    assert.match(document.querySelector('dialog').textContent, /为什么？/)
    assert.match(document.querySelector('dialog').textContent, /怎么用？/)
    assert.match(document.querySelector('dialog').textContent, /文章文字整理\s*（部分内容）/)
    assert.match(document.querySelector('dialog').textContent, /<script>unsafe/)
    assert.equal(document.querySelectorAll('dialog script,dialog iframe,dialog video').length, 0)
    assert.equal(backupCalls, 0)
    assert.equal(dom.window.getComputedStyle(document.querySelector('dialog')).display, 'flex')
    assert.equal(dom.window.getComputedStyle(document.querySelector('dialog')).overflow, 'hidden')
    assert.equal(
      dom.window.getComputedStyle(document.querySelector('.dialog-content')).overflowY,
      'auto',
    )
    assert.equal(
      dom.window.getComputedStyle(document.querySelector('.dialog-header')).flexShrink,
      '0',
    )
    await click('复制总结')
    assert.match(copied, /^文章0\n\n总结依据：文章文字/)
    assert.match(copied, /总结依据：文章文字（部分内容）/)
    assert.match(copied, /1\. 先配置\n2\. 再使用/)
    assert.match(document.querySelector('[role="status"]').textContent, /已复制总结/)
    rejectCopy = true
    await click('复制总结')
    assert.match(document.querySelector('[role="status"]').textContent, /复制失败/)
    rejectCopy = false
    await click('关闭 AI 总结')
    assert.equal(document.querySelector('dialog').open, false)
    assert.equal(document.activeElement, trigger)
    assert.equal(document.body.style.overflow, '')
    for (const [index, kind] of [
      [2, '图文配文'],
      [3, '视频配文'],
      [4, '官网介绍'],
      [5, '项目说明'],
      [6, '部分内容'],
    ]) {
      await click('AI 总结：文章' + index)
      assert.match(document.querySelector('.summary-description').textContent, new RegExp(kind))
      document.querySelector('.summary-section').click()
      await settle()
      assert.equal(document.querySelector('dialog').open, true, '正文点击不关闭弹窗')
      await click('关闭 AI 总结')
    }
    await click('AI 总结：文章7')
    assert.match(document.querySelector('.summary-lead').textContent, /先定义验收条件/)
    assert.equal(document.querySelectorAll('.summary-points li').length, 2)
    assert.match(document.querySelector('.summary-evidence').textContent, /2\/3 张图片/)
    assert.match(document.querySelector('.summary-description').textContent, /图文配文与图片/)
    assert.equal(document.querySelector('.summary-details').open, false)
    document.querySelector('.summary-details > summary').click()
    await settle()
    assert.equal(document.querySelector('.summary-details').open, true)
    assert.match(document.querySelector('.summary-details ol').textContent, /写下验收条件/)
    assert.match(document.querySelector('.summary-details ul').textContent, /规范模板/)
    assert.match(document.querySelector('.summary-advice').textContent, /补充建议.*AI 补充/)
    assert.ok(!/是什么？|为什么？|怎么用？/.test(document.querySelector('dialog').textContent))
    assert.equal(document.querySelectorAll('dialog script').length, 0)
    await click('复制总结')
    for (const fragment of [
      '先定义验收条件',
      '核心内容',
      '阅读范围：已读取 2/3 张图片',
      '1. 写下验收条件',
      '图中资源',
      '补充建议（AI 补充）',
      '注意：未取得全部图片',
    ])
      assert.ok(copied.includes(fragment), '复制内容缺失：' + fragment)
    await click('关闭 AI 总结')
    await click('AI 总结：文章7')
    assert.equal(document.querySelector('.summary-details').open, false, '重新打开时保持简洁概览')
    await click('关闭 AI 总结')
    await click('AI 总结：文章0')
    const cancel = new dom.window.Event('cancel', { cancelable: true })
    document.querySelector('dialog').dispatchEvent(cancel)
    await settle()
    assert.equal(document.querySelector('dialog').open, false)
    assert.equal(cancel.defaultPrevented, true)
    await click('AI 总结：文章0')
    document
      .querySelector('dialog')
      .dispatchEvent(
        new dom.window.MouseEvent('click', { clientX: -10, clientY: -10, bubbles: true }),
      )
    await settle()
    assert.equal(document.querySelector('dialog').open, false, '遮罩点击关闭')
    assert.equal(document.body.style.overflow, '')
    await click('第 3 页')
    assert.equal(document.querySelectorAll('.favorite-card').length, 7)
    await input('[aria-label="搜索收藏"]', '末页唯一')
    assert.equal(document.querySelectorAll('.favorite-card').length, 1)
    assert.match(document.querySelector('.results-bar').textContent, /第 1 \/ 1 页/)
    await click('清空筛选')
    await input('[aria-label="每页数量"]', '24')
    assert.equal(document.querySelectorAll('.favorite-card').length, 24)
    await input('[aria-label="搜索收藏"]', '降低重复劳动 文章0')
    assert.equal(document.querySelectorAll('.favorite-card').length, 1)
    app.unmount()
    app = undefined
    await mount()
    assert.equal(document.querySelector('[aria-label="搜索收藏"]').value, '降低重复劳动 文章0')
    assert.equal(document.querySelectorAll('.favorite-card').length, 1)
    assert.ok(localStorage.getItem('favorites:personal:v2'), '旧笔记与状态数据保持原样')
    app.unmount()
    app = undefined
    favorites[0].metrics = { views: 0, likes: 'unknown', comments: -1 }
    sessionStorage.setItem(
      'favorites:browse:v3',
      JSON.stringify({ filters: { metric: 'likes', heatMin: '100', sort: 'likes-heat' } }),
    )
    await mount()
    assert.equal(document.querySelectorAll('.favorite-card').length, 12)
    assert.deepEqual(
      [...document.querySelector('[aria-label="热度指标"]').options].map((x) => x.value),
      ['views'],
    )
    assert.deepEqual(
      [...document.querySelector('[aria-label="排序方式"]').options].map((x) => x.value),
      ['collected-desc', 'collected-asc', 'published-desc', 'views-heat'],
    )
    assert.equal(document.querySelector('[aria-label="热度指标"]').value, 'views')
    await input('.advanced-filters input[type="number"]', '0')
    assert.equal(document.querySelectorAll('.favorite-card').length, 1, '真实零值能命中热度阈值')
    await input('.advanced-filters input[type="number"]', '1')
    assert.equal(document.querySelectorAll('.favorite-card').length, 0)
    await click('查看收藏添加与发布流程')
    app.unmount()
    app = undefined
    assert.equal(document.body.style.overflow, '', '离开页面后应恢复页面滚动')

    // The server only sends one page; filtering must go back to it, never hide
    // an item simply because its title does not match the current typed text.
    sessionStorage.removeItem('favorites:browse:v3')
    const queries = []
    let detailCalls = 0,
      resolveDetail
    const serverProps = reactive({
      favorites: [
        {
          ...favorites[0],
          aiSummary: undefined,
          hasSummary: true,
          detailRef: 'a'.repeat(64),
          summaryMeta: { sourceKind: 'article-text' },
        },
      ],
      tip: props.tip,
      version: 'b'.repeat(64),
      total: 105,
      pagination: { page: 1, pages: 9, total: 105, pageSize: 12 },
      facets: {
        categories: ['技术', '服务端分类'],
        tags: ['前端', '服务端标签'],
        platforms: ['GitHub'],
        authors: [],
        metrics: [],
      },
      onQuery: (value) => queries.push(value),
      loadDetail: async () => {
        detailCalls++
        return new Promise((resolve) => {
          resolveDetail = resolve
        })
      },
    })
    app = createApp({ setup: () => () => h(Favorites, serverProps) })
    app.mount(document.querySelector('#app'))
    await settle()
    assert.match(document.querySelector('.collection-count').textContent, /105/)
    assert.equal(detailCalls, 0, '首屏不下载总结')
    await input('[aria-label="搜索收藏"]', '服务端查询')
    assert.equal(document.querySelectorAll('.favorite-card').length, 1, '输入期间保留旧卡片')
    await new Promise((resolve) => setTimeout(resolve, 280))
    await settle()
    assert.equal(queries.at(-1).query, '服务端查询')
    assert.equal(queries.at(-1).page, 1)
    await click('AI 总结：文章0')
    assert.equal(detailCalls, 1)
    assert.match(document.querySelector('.dialog-content').textContent, /正在加载/)
    serverProps.favorites = []
    await settle()
    assert.equal(
      document.querySelector('.summary-dialog').open,
      false,
      '翻页移除活动卡片时关闭弹窗',
    )
    assert.equal(document.body.style.overflow, '')
    resolveDetail({ aiSummary: favorites[0].aiSummary })
    await settle()
    assert.equal(document.querySelector('.summary-dialog').open, false, '迟到总结不重新打开弹窗')
  } finally {
    app?.unmount()
    dom.window.close()
    await rm(moduleFile, { force: true })
    await rm(guideModuleFile, { force: true })
    for (const [key, descriptor] of Object.entries(old)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    }
  }
})
