import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lucky7lee.dailyfacefortune',
  appName: '매일 관상 운세',
  webDir: 'dist',
  server: {
    // HTTPS 스킴을 사용해야 Android WebView에서 카메라(getUserMedia / WebRTC)가 정상 작동합니다.
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#0b0d17',
  },
};

export default config;
