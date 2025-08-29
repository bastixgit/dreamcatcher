import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.5d702c23668c4a1084ed1e9700ee1be4',
  appName: 'DreamCatcher - A Lovable project',
  webDir: 'dist',
  server: {
    url: 'https://5d702c23-668c-4a10-84ed-1e9700ee1be4.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#8B5CF6',
      showSpinner: false
    }
  }
};

export default config;