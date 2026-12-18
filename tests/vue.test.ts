import { effect } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import { createVueI18n } from '../src/vue';

interface Messages {
  launcher: { title: string; installed: (params: { version: string }) => string };
}

const messages = {
  'zh-CN': {
    launcher: {
      title: '应用中心',
      installed: '已安装 {version}',
    },
  },
  'en-US': {
    launcher: {
      title: 'App Center',
      installed: 'Installed {version}',
    },
  },
};

describe('createVueI18n', () => {
  it('对象访问与函数叶子', () => {
    const { i18n } = createVueI18n<Messages>({
      messages,
      locale: 'zh-CN',
      fallbackLocale: 'zh-CN',
    });
    expect(i18n.launcher.title).toBe('应用中心');
    expect(i18n.launcher.installed({ version: '1.0.0' })).toBe('已安装 1.0.0');
  });

  it('切换语言后响应式更新', () => {
    const { i18n, setLocale } = createVueI18n<Messages>({
      messages,
      locale: 'zh-CN',
      fallbackLocale: 'zh-CN',
    });
    let value = '';
    const stop = effect(() => {
      value = String(i18n.launcher.title);
    });
    expect(value).toBe('应用中心');
    setLocale('en-US');
    expect(value).toBe('App Center');
    stop();
  });

  it('缺失 key 与符号 key 安全返回，缺失语言回退兜底语言', () => {
    const { i18n, setLocale } = createVueI18n<Messages>({
      messages,
      locale: 'zh-CN',
    });
    expect((i18n as unknown as Record<string, unknown>).missing).toBeUndefined();
    expect((i18n as unknown as Record<PropertyKey, unknown>)[Symbol('probe')]).toBeUndefined();
    setLocale('fr-FR');
    expect(i18n.launcher.title).toBe('应用中心');
  });

  it('loadLocale 无 loader 时直接返回', async () => {
    const { loadLocale, locale } = createVueI18n<Messages>({
      messages,
      locale: 'zh-CN',
    });
    await expect(loadLocale('en-US')).resolves.toBeUndefined();
    expect(locale.value).toBe('zh-CN');
  });

  it('loadLocale 通过 loader 加载语言包并切换', async () => {
    const loader = vi.fn(async (locale: string) => ({
      launcher: {
        title: `载入 ${locale}`,
        installed: `已安装 {version}`,
      },
    }));
    const {
      i18n,
      setLocale,
      loadLocale,
      messages: current,
    } = createVueI18n<Messages>({
      messages,
      locale: 'zh-CN',
      fallbackLocale: 'zh-CN',
      loader: loader as unknown as (locale: string) => Promise<Messages>,
    });
    await loadLocale('ja-JP');
    expect(loader).toHaveBeenCalledWith('ja-JP');
    setLocale('ja-JP');
    expect(i18n.launcher.title).toBe('载入 ja-JP');
    expect(i18n.launcher.installed({ version: '2.0.0' })).toBe('已安装 2.0.0');
    expect(current.value?.launcher).toBeTruthy();
  });
});
