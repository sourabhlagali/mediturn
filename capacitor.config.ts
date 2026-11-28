import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl = process.env.CAPACITOR_SERVER_URL;

const config: CapacitorConfig = {
  appId: 'app.mediturn.queue',
  appName: 'MediTurn',
  webDir: 'capacitor-web',
  server: {
    url: serverUrl || 'http://localhost:3000',
    cleartext: !serverUrl,
  },
  android: {
    allowMixedContent: !serverUrl,
  },
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
