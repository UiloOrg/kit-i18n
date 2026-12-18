import '../../../../commons/tokens/src/styles/tokens.css';
import { formatTemplate, getByPath, hasIcuParams } from '@uilo/kit-i18n';

import { createVueI18n } from '../../src/vue';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app');

root.innerHTML = `
  <section id="i18n-demo" class="demo">
    <h1>i18n</h1>
    <p class="demo__hint">在真实浏览器中验证重新导出、对象访问、ICU 格式化、语言切换与远程加载。</p>
    <button id="i18n-run" type="button">运行国际化场景</button>
    <pre id="i18n-log" class="demo__log">ready</pre>
  </section>
`;

const log = document.querySelector<HTMLPreElement>('#i18n-log');
const runButton = document.querySelector<HTMLButtonElement>('#i18n-run');
if (!log || !runButton) throw new Error('Missing i18n demo nodes');

type Recorder = (key: string, value: string) => void;

interface Messages {
  launcher: {
    title: string;
    installed: (params: { version: string }) => string;
    nested?: { count: (params: { count: number }) => string };
  };
}

const messages = {
  'zh-CN': {
    launcher: {
      title: '应用中心',
      installed: '已安装 {version}',
      nested: { count: '{count} 个应用' },
    },
  },
  'en-US': {
    launcher: {
      title: 'App Center',
      installed: 'Installed {version}',
    },
  },
};

const entries: string[] = [];
const record: Recorder = (key, value) => {
  entries.push(`${key}=${value}`);
  log.textContent = entries.join('\n');
};

const captured = () => createVueI18n<Messages>({ messages, locale: 'zh-CN' });

const runRootScenario = (write: Recorder): void => {
  write('icu', `${hasIcuParams('{name}')}|${hasIcuParams('plain')}`);
  write('path', String(getByPath(messages['zh-CN'], ['launcher', 'title'])));
  write('format', formatTemplate('已安装 {version}', { version: '1.0.0' }, 'zh-CN'));
};

const runAccessScenario = (write: Recorder): void => {
  const app = createVueI18n<Messages>({
    messages,
    locale: 'zh-CN',
    fallbackLocale: 'zh-CN',
  });
  const nested = app.i18n.launcher.nested?.count({ count: 3 });
  const missing = (app.i18n as unknown as Record<string, unknown>).missing;
  const symbolValue = (app.i18n as unknown as Record<PropertyKey, unknown>)[Symbol('probe')];
  write(
    'zh',
    [
      app.i18n.launcher.title,
      app.i18n.launcher.installed({ version: '2.0.0' }),
      String(nested),
      String(missing),
      String(symbolValue),
    ].join('|'),
  );
  app.setLocale('en-US');
  const fallbackNested = app.i18n.launcher.nested?.count({ count: 2 });
  write(
    'en',
    [
      app.i18n.launcher.title,
      app.i18n.launcher.installed({ version: '2.1.0' }),
      String(fallbackNested),
    ].join('|'),
  );
  const snapshot = app.messages.value;
  write('snapshot', `${app.locale.value}|${Boolean(snapshot?.launcher)}`);
};

const runFallbackScenario = (write: Recorder): void => {
  const defaultFallback = createVueI18n<Messages>({ messages, locale: 'zh-CN' });
  defaultFallback.setLocale('fr-FR');
  write('defaultFallback', defaultFallback.i18n.launcher.title);
};

const runLoaderScenario = async (write: Recorder): Promise<void> => {
  const noLoader = captured();
  await noLoader.loadLocale('ja-JP');
  write('noLoader', noLoader.locale.value);

  let loaderCalls = 0;
  const loaded = createVueI18n<Messages>({
    messages,
    locale: 'zh-CN',
    loader: async (locale) => {
      loaderCalls += 1;
      return {
        launcher: {
          title: `Loaded ${locale}`,
          installed: 'Loaded {version}',
          nested: { count: '{count} loaded' },
        },
      } as unknown as Messages;
    },
  });
  await loaded.loadLocale('fr-FR');
  loaded.setLocale('fr-FR');
  write(
    'loaded',
    [
      String(loaderCalls),
      loaded.i18n.launcher.title,
      loaded.i18n.launcher.installed({ version: '3.0.0' }),
      String(loaded.messages.value?.launcher),
    ].join('|'),
  );
};

const runScenarios = async (): Promise<void> => {
  runRootScenario(record);
  runAccessScenario(record);
  runFallbackScenario(record);
  await runLoaderScenario(record);
};

const runAll = async (): Promise<void> => {
  runButton.disabled = true;
  log.dataset.done = 'false';
  try {
    await runScenarios();
    log.dataset.done = 'true';
  } catch (error) {
    record('fatal', error instanceof Error ? error.message : String(error));
  } finally {
    runButton.disabled = false;
  }
};

runButton.addEventListener('click', () => {
  void runAll();
});
