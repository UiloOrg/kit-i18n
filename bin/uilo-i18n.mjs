#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = path.resolve(
  path.dirname(fileURLToPath(import.meta.resolve('@uilo/i18n'))),
  '../src/cli.mjs',
);

if (!existsSync(cli)) {
  console.error('未找到 @uilo/i18n CLI：请先安装 @uilo/i18n');
  process.exit(1);
}

const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
