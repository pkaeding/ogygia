import { defineConfig } from '@playwright/test';
/** Set E2E_PORT to run beside another checkout. */
const port = Number(process.env.E2E_PORT ?? 4181);
export default defineConfig({
  testDir: 'e2e',
  timeout: 120_000,
  workers: 2,
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${port}`, viewport: { width: 1280, height: 800 },
    launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] },
  },
  webServer: { command: `npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --port ${port} --strictPort --bypass-lock`, port, reuseExistingServer: false },
});
