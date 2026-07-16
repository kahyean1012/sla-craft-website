# SLA CRAFT 昇珑艺创官方网站

这是一个使用 Next.js、TypeScript 与 Tailwind CSS 建立的 SLA CRAFT 昇珑艺创官方网站原型。

网站内容以中文为主，并预留中 / EN 语言切换位置。当前版本使用本地静态资料与原创占位视觉，不连接数据库、不包含付款系统，也没有任何 API key 或私人资料。

## 页面

- 首页
- 产品系列
- 产品详情页
- 关于我们
- 订购流程
- 常见问题
- 联系我们

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- 本地静态产品资料
- 本地原创 SVG 占位图片

## 安装

```bash
npm install
```

## 本地运行

```bash
npm run dev
```

打开：

```text
http://localhost:3000
```

## 正式构建

```bash
npm run build
```

## 内容维护

产品资料集中在：

```text
data/products.ts
```

品牌链接与常见问题集中在：

```text
data/site.ts
```

占位图片位于：

```text
public/placeholders
```

日后可直接替换为品牌真实产品照片，并更新 WhatsApp、Facebook、Instagram 的正式链接。
