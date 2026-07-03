# ZENITH Fashion - 快时尚虚拟商城

> 灵感来自 [FoodNeverComes](https://github.com/yqlyqpi/foodnevercomes) - 你可以完成购物流程，但永远收不到货。

一个模拟快时尚电商体验的趣味原型项目，核心特点是：用户可以完成完整的购物流程，但订单永远不会被送达。

![Preview](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Preview](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![Preview](https://img.shields.io/badge/TypeScript-5-white?style=flat-square&logo=typescript)
![Preview](https://img.shields.io/badge/Tailwind-3.4-cyan?style=flat-square&logo=tailwind-css)

## 特性

- 🛍️ **商品浏览** - 网格布局展示，支持分类筛选
- 🛒 **购物车** - 添加/删除/修改数量，实时计算总价
- 📦 **下单流程** - 地址表单，支付模拟（不扣款）
- 🚚 **订单追踪** - 虚拟配送进度，永远不会送达
- 🌐 **中英文切换** - 支持简体中文和英文界面
- 💾 **数据持久化** - 购物车和订单存储在 localStorage

## 截图

（待添加）

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **类型**: TypeScript

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 部署

### Vercel（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ZENITH-Fashion)

或使用 Vercel CLI：

```bash
npm i -g vercel
vercel
```

### 其他平台

构建产物在 `.next/` 目录，可部署到任何支持 Node.js 的平台：

```bash
npm run build
npm start
```

## 项目结构

```
/app
  /page.tsx              # 首页 - 商品列表
  /product/[id]/page.tsx # 商品详情页
  /cart/page.tsx         # 购物车页
  /checkout/page.tsx     # 下单页
  /orders/page.tsx       # 订单列表
  /orders/[id]/page.tsx  # 订单追踪页
/components
  /Navbar.tsx            # 导航栏
  /ProductCard.tsx       # 商品卡片
  /CartItem.tsx          # 购物车项
  /DeliveryTracker.tsx   # 虚拟配送追踪
  /LanguageSwitcher.tsx  # 语言切换
/lib
  /products.ts           # 商品数据
  /store.ts              # 状态管理
  /i18n.ts               # 国际化
/public/products         # 商品图片
```

## 商品数据

商品数据位于 `lib/products.ts`，包含 23 个虚构商品：

- T恤 (4件)
- 裤子 (3件)
- 裙子 (2件)
- 外套 (2件)
- 连衣裙 (2件)
- 卫衣 (2件)
- 衬衫 (2件)
- 配饰 (3件)
- 运动 (3件)

如需替换商品图片，将图片放入 `public/products/` 目录，命名格式为 `{category}-{序号}.jpg`，然后更新 `lib/products.ts`。

## License

MIT
