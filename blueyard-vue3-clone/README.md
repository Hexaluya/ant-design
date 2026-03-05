# BlueYard 风格页面复现（Vue 3）

> 说明：当前环境无法直接访问 `https://blueyard.com/`（返回 403），因此本实现基于 BlueYard 常见视觉语言进行前端复刻，并补充了完整交互动效。

## 运行方式

```bash
cd blueyard-vue3-clone
python -m http.server 4173
```

打开 `http://127.0.0.1:4173`。

## 已实现交互

- 首屏加载动画（Loader）
- 固定顶部导航 + 菜单开关动效
- 鼠标跟随光晕
- Hero 区域轻量视差动效
- 模块滚动入场动画（IntersectionObserver）
- 无限横向跑马灯（Portfolio）
- FAQ 手风琴交互
- 响应式布局
