# 海底捞 · 品牌官网概念页

一个可直接预览的海底捞火锅品牌官网前端演示，覆盖品牌故事、招牌锅底与菜品、服务亮点、门店查找与预约、页脚信息等完整单页结构。

> 本页面为品牌概念演示，非海底捞官方站点；不接入真实预约、支付或会员系统。

## 本地预览

需要 Node.js 18+。

```bash
npm install
npm run dev        # 启动开发服务器，默认 http://localhost:5173
```

生产构建与本地静态预览：

```bash
npm run build
npm run preview    # 预览 dist/ 构建产物
```

代码检查：

```bash
npm run lint
```

## 页面内容

- **沉浸式首屏**：深色红金主视觉、火焰粒子、蒸汽与视差火锅插画、预约与菜单 CTA。
- **品牌故事**：品牌理念、服务信条、发展时间线与关键数据。
- **招牌锅底 / 菜品**：8 张可筛选的视觉化卡片，点击可查看菜品详情与推荐搭配。
- **服务亮点**：贴心服务、聚会场景、生日体验。
- **门店与预约**：城市 / 门店切换，前端演示预约表单（含校验与成功反馈）。
- **页脚**：联系信息、社交入口（演示）与版权说明。

## 技术与实现

- Vite + React 18 + TypeScript，样式为原生 CSS（Tailwind 仅保留基础重置）。
- 图标使用 `lucide-react`；菜品与火锅主视觉为本地 SVG 插画，不依赖外部图片或字体链接。
- 动效包含滚动显现、粒子、蒸汽、跑马灯、卡片悬停与视差，均对 `prefers-reduced-motion` 提供降级。

## 目录

```text
src/
  App.tsx            页面入口
  site/
    Site.tsx         导航、Hero、品牌故事、服务、页脚
    MenuSection.tsx  招牌菜单筛选与详情弹窗
    ReserveSection.tsx 门店选择与预约演示表单
    art.tsx          本地 SVG 主视觉与菜品插画
    EmberField.tsx   Hero 火星粒子
    content.ts       页面文案与演示数据
    hooks.ts         滚动、显现、无障碍相关 hooks
    site.css         全站视觉与响应式样式
```
