import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://md.crssrds.jp',
  output: 'static',
  // CSP がインラインスクリプトを禁止しているため、開発用ツールバーは初期化できない
  devToolbar: { enabled: false },
});
