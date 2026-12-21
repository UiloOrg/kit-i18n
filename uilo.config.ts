import { defineUiloConfig } from '@uilo/config/docs';
import { functions } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: functions,
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-i18n',
      slug: 'kit-i18n',
      siteId: 'kit',
      sitePath: 'components/kit-i18n',
      category: { 'zh-CN': '函数', 'en-US': 'Functions' },
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
