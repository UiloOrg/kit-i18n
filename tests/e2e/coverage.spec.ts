import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('国际化：重新导出、对象访问、回退与远程加载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#i18n-demo')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#i18n-demo', kind: 'focus' });

  await page.locator('#i18n-run').click();
  const log = page.locator('#i18n-log');
  await expect(log).toHaveAttribute('data-done', 'true');
  await expect(log).toContainText('icu=true|false');
  await expect(log).toContainText('path=应用中心');
  await expect(log).toContainText('format=已安装 1.0.0');
  await expect(log).toContainText('zh=应用中心|已安装 2.0.0|3 个应用|undefined|undefined');
  await expect(log).toContainText('en=App Center|Installed 2.1.0|2 个应用');
  await expect(log).toContainText('snapshot=en-US|true');
  await expect(log).toContainText('defaultFallback=应用中心');
  await expect(log).toContainText('noLoader=zh-CN');
  await expect(log).toContainText('loaded=1|Loaded fr-FR|Loaded 3.0.0|[object Object]');
  await captureStep(page, testInfo, '02-result', { selector: '#i18n-log', kind: 'after' });

  expect(errors).toEqual([]);
});
