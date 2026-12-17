---
layout: home
layoutClass: 'm-home-layout'

hero:
  name: 秋天没有心的
  text: 个人博客
  tagline: 所谓秋天没有心，希望所有的前端工程师没有忧愁
  image:
    src: /images/logo-hero.webp
    alt: 秋天没有心
    width: 640
    height: 640
    fetchpriority: high
features:
  - icon: 📚
    title: 文章
    details: 按主题浏览 AI、前端开发、工程实践与工具使用文章
    link: /articles/
    linkText: 浏览文章
  - icon: 🔖
    title: 我的收藏夹
    details: 值得留住的文章、工具与灵感
    link: /favorites/
    linkText: 打开收藏夹
  - icon: 🧰
    title: 装机中心
    details: 查找装机软件与环境配置
    link: /install/
    linkText: 进入装机中心
  - icon: 🎮
    title: Steam 榜单
    details: 查看 Steam 游戏在线人数榜单
    link: /steam/
    linkText: 查看榜单
  - icon: 💯
    title: 秋天没有心，即没有忧愁
    details: '<small class="bottom-small">永远会被技术所折服</small>'
    link: /me/
    linkText: 关于我
---

<!-- 纸屑效果 -->
<Confetti />

<style>
/*爱的魔力转圈圈*/
.m-home-layout .image-src:hover {
  transform: translate(-50%, -50%) rotate(666turn);
  transition: transform 59s 1s cubic-bezier(0.3, 0, 0.8, 1);
}

.m-home-layout .details small {
  opacity: 0.8;
}

.m-home-layout .bottom-small {
  display: block;
  margin-top: 2em;
  text-align: right;
}
</style>
