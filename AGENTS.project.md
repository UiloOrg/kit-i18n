# @uilo/kit-i18n — 函数库子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 服务端语言包、错误文案与 `uilo-i18n` CLI 在 `@uilo/i18n`。
- 本包只使用浏览器可用 API；禁止 `node:*`、`process`、`fs`。
