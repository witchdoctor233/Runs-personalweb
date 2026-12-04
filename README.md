# 张东元 · 个人作品集

React + Vite 搭建的暗色系个人作品集网站，面向 PC 端展示，版心 1700px。

## 在线预览

```bash
npm install
npm run dev
```

默认在 http://127.0.0.1:5173 打开。

## 项目结构

```
public/
  media/
    hero-poster.svg      # 首屏 fallback 背景
    hero.mp4             # 把真实视频放这里即可启用（目前没有这个文件，会自动使用 CSS fallback）
    portrait.svg         # 人物头像占位图 → 替换为 portrait.jpg
    cover-*.svg          # 项目封面占位图 → 替换为同名的 .jpg / .png
src/
  data/site.js          # 所有文案、项目、数据
  styles/global.css     # 全局样式
  components/           # 各板块组件
  App.jsx
```

## 替换占位资源

| 当前占位 | 替换方式 |
|---|---|
| `public/media/portrait.svg` | 放同路径 `portrait.jpg`，并在 `About.jsx` 中把 `<img src="/media/portrait.svg"` 改为 `/media/portrait.jpg` |
| `public/media/cover-*.svg` | 放同名 `.jpg`/`.png`，并同步修改 `src/data/site.js` 里对应 `cover` 路径 |
| `public/media/hero.mp4` | 直接放置同名视频文件，会自动启用；没有时会使用 CSS 动态背景 |

## 修改内容

所有文本、项目、联系方式、数据都集中在 `src/data/site.js`，改这个文件即可，不需要进组件。

## 部署

```bash
npm run build
```

产物在 `dist/` 目录，可部署到任意静态托管服务。

## 技术栈

- React 19
- Vite 8
- 原生 CSS Variables（无 Tailwind / Bootstrap）
- IntersectionObserver 滚动进场动画
