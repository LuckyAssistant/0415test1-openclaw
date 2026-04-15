# OpenClaw Redirect

一个极简的 **Next.js** 模板，用于将站点访问者自动跳转到 Pages 平台为您创建的 **OpenClaw Sandbox** 公开访问地址。

该模板由两部分组成：
- **前端**：Next.js 静态导出（`output: "export"`），页面加载后会跳转到 `/functions/api/redirect`
- **后端**：Pages Functions（`functions/` 目录），`/functions/api/redirect` 会返回 `302` 并将 `Location` 指向 `OPENCLAW_SANDBOX_PUBLIC_URL`

页面的跳转链路为：`Browser -> /functions/api/redirect -> OPENCLAW_SANDBOX_PUBLIC_URL`。

## 运行环境

- Node.js `>= 20.9.0`
- npm

## 快速开始（本地开发）

1. 安装依赖

```bash
cd template/openclaw
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

注意：该模板依赖 Pages Functions 路径 `/functions/api/redirect`。纯 Next.js 的本地开发环境默认不会提供该路径，因此本地访问首页可能会跳转到一个不存在的地址。建议在 Pages 平台部署后验证跳转链路。

## 部署到 Pages

该模板采用“静态站点 + Functions”组合部署：
- `npm run build` 后，静态资源输出到 `out/`
- `functions/` 目录作为 Pages Functions 部署（提供 `/functions/api/redirect`）

```bash
npm run build
```

## OpenClaw 环境变量（Functions 侧）

> Note：该项目目前处于 Beta 阶段。本文档中提到的“可选注入环境变量 / 模型切换 / 第三方集成”等能力当前仅作说明，暂未对用户开放自定义配置入口，后续可能会逐步开放，目前所有环境变量均由系统默认生成，用户无法指定。

Functions 会从 **服务端环境变量**读取：
- `OPENCLAW_SANDBOX_PUBLIC_URL`：OpenClaw Sandbox 的公开访问地址（用于 `302 Location`）

在 Pages 会为您自动创建 OpenClaw Sandbox 实例，具体参考，您也可以在 Pages 控制台中查看这些环境变量。

## OpenClaw Sandbox 资源说明
1. **Sandbox 内部运行所需环境变量**：
   - `OPENCLAW_GATEWAY_TOKEN`：访问网关所需 token（若未提供会自动生成）
   - `OPENCLAW_MODEL_ID`：模型 ID（可选；未显式提供时会使用平台默认值）
   - `OPENCLAW_MODEL_API_KEY`：模型 API Key（当 `OPENCLAW_MODEL_ID` 存在时必需）

2. **对外输出给项目使用的环境变量**：
   - `OPENCLAW_SANDBOX_PUBLIC_URL`：Openclaw Dashboard 公网访问地址
   - `OPENCLAW_GATEWAY_TOKEN`：登陆 Openclaw Dashboard 使用

## 支持的模型与默认值
OpenClaw Sandbox 当前支持的模型包括：
- Volcengine
  - `volcengine/doubao-seed-1-8-251228`（Doubao Seed 1.8）
  - `volcengine/doubao-seed-code-preview-251028`
  - `volcengine/kimi-k2-5-260127`（Kimi K2.5）
  - `volcengine/glm-4-7-251222`（GLM 4.7）
  - `volcengine/deepseek-v3-2-251201`（DeepSeek V3.2 128K）
  - `volcengine-plan/ark-code-latest`
  - `volcengine-plan/doubao-seed-code`
  - `volcengine-plan/kimi-k2.5`
  - `volcengine-plan/kimi-k2-thinking`
  - `volcengine-plan/glm-4.7`

在 Pages 平台上，如果用户未显式提供模型，默认使用：
- `volcengine/doubao-seed-1-8-251228`

如需切换自定义模型，请通过 `OPENCLAW_MODEL_ID` 指定，并同时提供对应的 `OPENCLAW_MODEL_API_KEY`。

## 可选注入到 Sandbox 的环境变量（用户可提供）
除了 OpenClaw 自身参数外，OpenClaw Sandbox 还支持通过环境变量注入部分第三方集成配置：
- OpenClaw
  - `OPENCLAW_GATEWAY_TOKEN`：网关 token。用于 登陆 OpenClaw Dashboard；未提供时会自动生成一个随机 token。
  - `OPENCLAW_MODEL_ID`：模型 ID。用于指定 Openclaw内部默认调用的模型；未提供时会使用 Pages 平台默认值。
  - `OPENCLAW_MODEL_API_KEY`：模型 API Key，用于访问对应模型服务。
- 飞书（Feishu）
  - `FEISHU_APP_ID`：飞书应用 App ID。用于开启飞书相关能力；提供后需要同时提供 `FEISHU_APP_SECRET`。
  - `FEISHU_APP_SECRET`：飞书应用 App Secret。与 `FEISHU_APP_ID` 配套使用。
- Telegram
  - `TELEGRAM_BOT_TOKEN`：Telegram Bot Token。用于开启 Telegram 相关能力。

这些环境变量会被注入到 Openclaw 的运行环境中。

## 使用方式

- 访问站点首页后，页面会立即跳转到 `/functions/api/redirect`
- Function 返回 `302`，浏览器最终会跳转到 `OPENCLAW_SANDBOX_PUBLIC_URL`

## Functions API 说明

后端函数入口为 [redirect.js](functions/api/redirect.js)，路径为：
- `GET /functions/api/redirect`

行为：
- 始终返回 `302`
- `Location` 取自 `process.env.OPENCLAW_SANDBOX_PUBLIC_URL`

## 目录结构

- [app/page.tsx](app/page.tsx)：前端入口，加载后跳转到 `/functions/api/redirect`
- [functions/api/redirect.js](functions/api/redirect.js)：返回 `302` 并将 `Location` 指向 `OPENCLAW_SANDBOX_PUBLIC_URL`

## 安全与注意事项

- 如果 `OPENCLAW_SANDBOX_PUBLIC_URL` 为空，浏览器跳转行为不可预期；请确保该环境变量在 Functions 中可用。
