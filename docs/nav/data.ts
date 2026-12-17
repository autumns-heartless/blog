import type { NavLink } from '../.vitepress/theme/types'

type NavData = {
  title: string
  items: NavLink[]
}

export const NAV_DATA: NavData[] = [
  /* 关注博客 */
  {
    title: '关注博客',
    items: [
      {
        icon: 'https://maomao1996.github.io/mm-notes/favicon.ico',
        title: '茂神的博客',
        desc: '知识是进步的阶梯，争取每天都有知识点更新',
        link: 'https://maomao1996.github.io/mm-notes/',
      },
      {
        icon: 'https://blog.goalonez.site/logo.ico',
        title: 'Goalonez 的博客',
        desc: '万变不离其宗',
        link: 'https://blog.goalonez.site',
      },
      {
        icon: 'https://blog.code520.com.cn/medias/logo.png',
        title: 'jokereven的博客',
        desc: '酷炫的博客',
        link: 'https://blog.code520.com.cn/',
      },
      {
        icon: 'https://docs.ffffee.com/logo.png',
        title: '李钟意讲前端',
        desc: '关于前端技术的各种干货',
        link: 'https://docs.ffffee.com/',
      },
      {
        icon: 'https://aiyo.space/my1.png',
        title: '叁聖涅的博客',
        desc: 'vitepress教程',
        link: 'https://aiyo.space/',
      },
      {
        icon: 'https://images.bddxg.top/blog/logo.webp',
        title: '冰冻大西瓜的博客',
        desc: '前端的一些技术知识点',
        link: 'https://bddxg.top/',
      },
      {
        icon: 'https://vitepress.yiov.top/logo.png',
        title: 'vitepress快速上手',
        desc: 'vitepress快速上手中文教程 ',
        link: 'https://vitepress.yiov.top/',
      },
      {
        icon: 'https://maomao1996.github.io/mm-notes/icons/mqyqingfeng.jpeg',
        title: '冴羽的博客',
        desc: '四个系列：JavaScript深入系列、JavaScript专题系列、ES6系列、React系列',
        link: 'https://github.com/mqyqingfeng/Blog',
      },
      {
        icon: 'https://theme.sugarat.top/logo.png',
        title: '粥里有勺糖的博客',
        desc: '你的指尖,拥有改变世界的力量',
        link: 'https://sugarat.top/',
      },
      {
        icon: 'https://oml2d.com/favicon.ico',
        title: 'OhMyLive2D',
        desc: '高可自定义且开箱即用的 Live2D For Web 组件, 快速为您的个人网站加入Live2D看板娘',
        link: 'https://oml2d.com/',
      },
      {
        icon: 'https://mondaylab.github.io/mondaylab-blog/common/avatar.png',
        title: '周一同学的博客',
        desc: '大厂程序媛',
        link: 'https://mondaylab.github.io/mondaylab-blog/',
        badge: '干货',
      },
      {
        icon: 'https://www.stucoding.com/wp-content/uploads/2024/09/千城资源网logonew.png',
        title: '千城资源网',
        desc: '全网高质量资源整合首发站',
        link: 'https://www.stucoding.com/',
        badge: '全能',
      },
      {
        icon: 'https://liubing.me/logo.svg',
        title: 'Bing🐣 个人博客',
        desc: '一个基于 VuePress 的个人博客，主要记录日常开发问题和一些代码笔记',
        link: 'https://liubing.me/',
      },
      {
        icon: 'https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/1726724566892%E5%89%8D%E7%AB%AF%E8%80%81%E9%81%93.ico',
        title: '前端老道的CSDN博客',
        desc: '一个写代码有点嘚儿的程序猿~，希望和大家一起学习，一起进步',
        link: 'https://blog.csdn.net/weixin_44991965?type=blog',
      },
      {
        icon: 'https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/1726724800557chengpeiquan.jpg',
        title: '程沛权的博客',
        desc: '养了3支🐱会做饭的广东人',
        link: 'https://chengpeiquan.com/category/tech',
      },
      {
        icon: 'https://www.haiweilian.com/logo.png',
        title: 'HaiWeiLian的博客',
        desc: '记录了好多项目和笔记📒',
        link: 'https://www.haiweilian.com/',
      },
      {
        icon: 'https://www.91temaichang.com/img/logo.png',
        title: 'online阳光的博客',
        desc: '专注于大前端行业领域',
        link: 'https://www.91temaichang.com/',
      },
      {
        icon: 'https://maomao.ink/usr/headico.png',
        title: '毛大姑娘的博客',
        desc: '90后程序媛，写代码，也写软文',
        link: 'https://maomao.ink/',
      },
      {
        icon: 'https://loyer.wang/docs/favicon.ico',
        title: '巨人之踵的博客',
        desc: '记录了日常总结、面试总结等各种实用干货',
        link: 'https://loyer.wang/docs/',
      },
      {
        icon: 'https://example.zbwer.work/logo.svg',
        title: '格温小姐的博客',
        desc: '轻松构建你的个人博客',
        link: 'https://example.zbwer.work/',
      },
      {
        icon: 'https://www.appbeebee.com/favicon.ico',
        title: 'APP比比',
        desc: '能够播放音乐、创意十足的个人博客',
        link: 'https://www.appbeebee.com/',
      },
      {
        icon: 'https://theme.sugarat.top/logo.png',
        title: '@sugarat/theme',
        desc: '粥里有勺糖的博客主题',
        link: 'https://theme.sugarat.top/',
      },
      {
        icon: 'https://taozuidesongshu.github.io/LonelyCityHallucination/logo.jpg',
        title: '陶醉的松鼠的博客',
        desc: '记录了很多前端常用知识点以及浏览器的相关内容',
        link: 'https://taozuidesongshu.github.io/LonelyCityHallucination/',
      },
      {
        icon: 'https://www.liuzepeng.com/favicon.ico',
        title: '刘泽鹏的博客',
        desc: '采用Vue3 + element-plus、next.js做的个人博客',
        link: 'https://www.liuzepeng.com/home',
        badge: '推荐',
      },
      {
        icon: 'https://blog.imsyy.top/favicon.ico',
        title: '無名小栈',
        desc: '个性化十足、配置高大上的博客网站',
        link: 'https://blog.imsyy.top/',
      },
      {
        icon: 'https://www.yuzaicn.com/logo.png',
        title: 'Yuzai Blog',
        desc: '记录了博客的搭建流程、提升办公效率的一些内容及开发干货知识',
        link: 'https://www.yuzaicn.com/',
      },
      {
        icon: 'https://oss.justin3go.com/justin3goAvatar.ico',
        title: 'Justin3go Blog-🖊',
        desc: '喜欢折腾一些效率工具，尝试各种工具软件和工具网站，热爱开源、分享、探索、用代码创造价值',
        link: 'https://justin3go.com/',
        badge: '开场炸裂',
      },
    ],
  },
]
