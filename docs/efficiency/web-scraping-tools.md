---
title: 网页采集工具怎么选？10 个 GitHub 项目和一个 Crawlee 实例
description: 从网页转 Markdown、列表提取到浏览器操作，按任务对比 10 个 GitHub 项目。用 Node.js 和 Crawlee 演示如何按卡片提取 JSON，避免商品价格错位。
date: 2026/12/13
categories:
  - 提效工具
tags:
  - 网页采集
  - Crawlee
  - Node.js
  - Python
  - Markdown
---

# 网页采集工具怎么选？10 个 GitHub 项目和一个 Crawlee 实例

一页有三件商品，只有两件标了价。把商品名和价格分别抓下来，再按下标拼起来，第二件商品就可能用上第三件的价格。程序全程没报错，导出的表格却错了。

这也是我挑采集工具时会先问的一个问题：**最后交付的是一篇能读的文章，还是一张每行都要对得上的表？**

读完半格儿电在小红书分享的 [《10 个 GitHub 仓库帮你爬取整个互联网》](https://www.xiaohongshu.com/discovery/item/6b0849c8000000002a01064b)，我把这十个项目按任务重新分了组。想直接动手，可以跳到[本地实战](#demo)，只用 Node.js 就能跑。

## 一、先看你手里有什么

| 手里的材料                     | 想得到什么                 | 先看哪个工具             |
| ------------------------------ | -------------------------- | ------------------------ |
| 一批技术文档网址               | 每页一份 Markdown          | Firecrawl、Crawl4AI      |
| 已下载的 PDF、Word、PPT        | 可检索的文本和标题         | MarkItDown               |
| 一批结构相似的列表页           | 每条记录一行 JSON          | Crawlee、Scrapy          |
| 一个已知的标题或价格           | 页面上其他同类字段         | AutoScraper              |
| 经常调整布局的详情页           | 改版后仍能定位的字段       | Scrapling                |
| 要选条件、点按钮才能看到的页面 | 完成一段浏览器操作         | Browser Use              |
| 安卓设备或 HTTP 客户端         | 观察操作过程或排查请求差异 | scrcpy、curl-impersonate |

如果网站已经提供合适的公开 API 或 CSV 导出，先用它。比如做一个每天更新的榜单，能拿到带有稳定 ID 的数据，后面处理重名、改名和排名变化都会简单很多。博客里的 [rae 网站接口抓取实战](/efficiency/rae-api) 就以 Steam 榜单为例，讲了如何把取数过程接到页面上。

## 二、把资料整理成 Markdown

假设要把一个组件库的文档交给 AI 检索。先挑一篇含有参数表、代码块和侧边栏的文档做样本，再决定怎么批量处理。

- **[Firecrawl](https://github.com/firecrawl/firecrawl)** 适合希望直接调用 API 的项目。先用 `scrape` 处理一个页面，检查正文质量，再用 `crawl` 扩展到文档目录。使用托管服务时，记得核对额度和抓取范围。
- **[Crawl4AI](https://github.com/unclecode/crawl4ai)** 适合想用 Python 在本地控制渲染和清洗过程的人。比如文档的左侧菜单比正文还长，可以先限定正文区域，再生成 Markdown。基础的网页转 Markdown 可以在本地完成，无需调用大模型。
- **[MarkItDown](https://github.com/microsoft/markitdown)** 适合处理已经拿到的文件。比如组件文档里还附着一份 PDF 规范和一张 Excel 参数表，就用它把附件转成 Markdown。遇到扫描件，先抽查一页能否读到文字，必要时补做 OCR。

怎么验收？在转换结果里搜一个参数名，看它的类型、默认值和说明是否还在同一行。再复制一段示例代码，检查缩进和换行。两项都过了，再批量跑剩下的页面。

## 三、把网页整理成一条条记录

拿商品列表来说，先在浏览器里打开网页源代码，搜索一件商品的完整名称。能在对应的 HTML 标签里找到，就可以从静态解析开始。只在页面渲染后才出现时，再检查是否需要浏览器执行 JavaScript。

| 项目                                                      | 适合怎么用                                                                   | 容易漏掉的检查                           |
| --------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------- |
| [Crawlee](https://github.com/apify/crawlee)               | 在 Node.js 里用 CheerioCrawler 解析 HTML，遇到动态页面可换 PlaywrightCrawler | 翻页后有没有重复记录                     |
| [Scrapy](https://github.com/scrapy/scrapy)                | 用 Python 编写 Spider 跟进详情页，再用 Pipeline 校验、清洗字段               | 同一条记录从多个入口进来时如何去重       |
| [AutoScraper](https://github.com/alirezamika/autoscraper) | 给出页面里真实存在的示例值，让程序推断同类元素的提取规则                     | 侧边栏的推荐商品是否也被选中了           |
| [Scrapling](https://github.com/D4Vinci/Scrapling)         | 保存目标元素的特征，页面调整后尝试重新定位                                   | 找到的到底是成交价、划线价，还是分期金额 |

前端开发者可以从 Crawlee 开始。熟悉 `querySelectorAll` 的话，下面例子里先找到卡片、再到卡片里找字段的写法会很眼熟。

## 四、本地实战：少一个价格，怎么避免整列错位？ {#demo}

先看原始数据。鼠标暂时没有报价。

| 商品 | 页面标价 | 按两列下标拼接的结果 |
| ---- | -------- | -------------------- |
| 键盘 | 299      | 299                  |
| 鼠标 | 暂无     | 199（错）            |
| 耳机 | 199      | 缺失（错）           |

问题出在选择器的范围。全页查找 `.price` 只会得到两个元素，中间缺的那个位置已经丢了。**先遍历每个 `article`，在当前卡片里找价格，找不到就填 `null`。** 这样既保留了位置，也能区分「没有报价」和「价格为 0」。

### 1. 准备环境

本例用 Node.js 22.18.0 和 `@crawlee/cheerio` 3.18.3 验证。打开 PowerShell，在一个空目录里执行：

```powershell
npm init -y
npm install @crawlee/cheerio@3.18.3
notepad demo.mjs
```

### 2. 粘贴代码，保存文件

脚本在本机临时启动一个网页，采集一次后关闭服务。端口由系统分配，不需要准备外部网站。

```js
import { createServer } from 'node:http'
import { CheerioCrawler } from '@crawlee/cheerio'

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end(`
    <article><h2>键盘</h2><span class="price">299</span></article>
    <article><h2>鼠标</h2></article>
    <article><h2>耳机</h2><span class="price">199</span></article>
  `)
})

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
try {
  const crawler = new CheerioCrawler({
    async requestHandler({ $ }) {
      const items = $('article')
        .toArray()
        .map((card) => ({
          name: $(card).find('h2').text().trim(),
          price: $(card).find('.price').text().trim() || null,
        }))
      console.log(JSON.stringify(items, null, 2))
    },
  })
  await crawler.run(['http://127.0.0.1:' + server.address().port])
} finally {
  server.close()
}
```

### 3. 运行并检查结果

回到刚才的 PowerShell，执行 `node demo.mjs`。在运行日志中能看到下面三条记录：

```json
[
  { "name": "键盘", "price": "299" },
  { "name": "鼠标", "price": null },
  { "name": "耳机", "price": "199" }
]
```

可以再做个小实验。给鼠标的 `</h2>` 后面加上 `<span class="price">0</span>`，重新运行。第二条记录的价格会变成字符串 `"0"`，耳机依然是 `"199"`。这里先保留网页原文，等确认币种和小数位后再转成数字。

换成自己的页面时，需要一起改三处：传给 `crawler.run` 的网址、表示一条记录的 `article`，以及卡片里的字段选择器。确定不再使用本地示例页后，就可以删掉创建和关闭 `server` 的代码。

## 五、需要操作页面或设备时

剩下三个项目经常出现在同一份工具清单里，但它们处理的任务差别很大。

**[Browser Use](https://github.com/browser-use/browser-use)** 可以让 AI 操作浏览器。例如在自己的测试后台里选月份、切换地区、查看统计结果。流程还在探索时，可以先让它走一遍。要每天定时跑，就把选中的月份、地区和返回的行数一起校验，避免把默认月份的数据当成目标结果。

**[scrcpy](https://github.com/Genymobile/scrcpy)** 把安卓设备画面投到电脑上，也能用键鼠操作。排查移动端页面时，可以用它复现筛选过程、录下异常。要把屏幕里的列表导出成表格，还得另找数据来源。注意它与前面只差一个字母的 **Scrapy** 分工完全不同。

**[curl-impersonate](https://github.com/lwthiker/curl-impersonate)** 用于模拟特定浏览器的部分网络连接特征，例如 TLS 握手和 HTTP/2 设置。它适合在自己的服务上对比不同客户端的响应。它不会执行页面里的 JavaScript，也不会替你点击「加载更多」。

## 六、批量运行前，先用三种样本验收

我会给列表采集留三份小样本：正常的一页、缺字段的一页，以及确实没有记录的一页。每次调整提取规则，都拿它们检查三个问题。

1. 正常页的记录数和唯一 ID 数对得上吗？
2. 缺字段时，后一条记录的价格还属于原来的商品吗？
3. 空列表是页面明确提示「暂无数据」，还是请求失败、页面改版导致没找到卡片？

第三项尤其重要。如果榜单昨天还有一百条，今天突然变成零条，先保留上一次成功的结果，查清原因再更新。实际采集时只处理获准访问的内容，遵守站点规则，限制请求频率，能复用的数据尽量缓存。

---

工具清单来自小红书作者「半格儿电」的原笔记。文中各项目名称链接到对应的 GitHub 仓库。示例使用本地模拟页面，验证的是字段提取逻辑，未对十个项目做性能排名。
