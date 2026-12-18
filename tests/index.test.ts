import { describe, expect, it } from 'vitest';

import { createI18nCore, formatTemplate, getByPath, hasIcuParams } from '../src';

describe('入口导出', () => {
  it('重新导出纯格式化与语言包核心', () => {
    expect(hasIcuParams('已安装 {version}')).toBe(true);
    expect(hasIcuParams('纯文本')).toBe(false);
    expect(getByPath({ launcher: { title: '应用中心' } }, ['launcher', 'title'])).toBe('应用中心');
    expect(formatTemplate('已安装 {version}', { version: '1.0.0' }, 'zh-CN')).toBe('已安装 1.0.0');
    const core = createI18nCore({
      messages: { 'zh-CN': { title: '应用中心' } },
      locale: 'zh-CN',
    });
    expect(core.format('title')).toBe('应用中心');
  });
});
