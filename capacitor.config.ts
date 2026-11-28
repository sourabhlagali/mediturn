import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl =
  process.env.CAPACITOR_SERVER_URL ||
  'https://mediturn-gcughgtj4-sourabhlagali.vercel.app';

const config: CapacitorConfig = {
  appId: 'app.mediturn.queue',
  appName: 'MediTurn',
  webDir: 'capacitor-web',
  server: {
    url: serverUrl,
    cleartext: serverUrl.startsWith('http://'),
  },
  android: {
    allowMixedContent: serverUrl.startsWith('http://'),
  },
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
