import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'fe-bluetooth-challenge',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  loggingBehavior: "debug",
};

export default config;
