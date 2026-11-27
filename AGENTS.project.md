# @uilo/kit-i18n — functions 子项目规则

> 共用规则：`docs/agents/AGENTS.md`；前端共享规则：`docs/agents/frontend/`。
> 本文件只写本包的定位、命令与差异，不复制通用规则。

## 定位

- 包名：`@uilo/kit-i18n`，分类：`functions`
- 能力：前端运行时多语言（`createI18nCore`、`createVueI18n`、对象访问与 ICU）。
- 服务端语言包、错误文案与 `uilo-i18n` CLI 在 `@uilo/i18n`；不得把 `node:*` 引入本包。

## 命令

- `pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm format:check`。
- 全量门禁：`pnpm ci`；规则校验：`pnpm test:rules`。

## 独立开发

- 本包不依赖父仓：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint` 均可单独执行。
- 依赖从 `http://localhost:4873` 的 `@uilo` scope 安装；认证走 CI 的 `UILO_REGISTRY_TOKEN` 或用户级 `~/.npmrc`。

## 强制

- 只使用浏览器可用 API；禁止 `node:*`、`process`、`fs`。
- 公共 API 必须有 TSDoc 与测试；测试放 `tests/`。

## 规则加载（必读）

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）。
