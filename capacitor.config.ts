import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.prepwise.app',
  appName: 'PrepWise',
  webDir: 'out',
  server: {
    url: 'https://the-prepwise.vercel.app/',
    cleartext: true
  }

};

export default config;

