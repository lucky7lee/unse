# Android 출시 및 업데이트 개발 가이드 (매일 관상 운세)

## 1. [필수 유지] Google Play 자동 업데이트 확인 기능 (절대 삭제 금지)
이 앱은 실행 시(`onCreate`) 및 백그라운드 복귀 시(`onResume`) **Google Play In-App Updates API (`AppUpdateType.IMMEDIATE`)** 를 통해 Google Play에 더 높은 버전(`versionCode`)이 출시되었는지 자동 확인하고, 새 업데이트가 있으면 즉시 업데이트를 완료한 뒤 앱을 실행합니다.

- **핵심 파일 (유지 필수)**
  - `android/app/build.gradle` — `implementation "com.google.android.play:app-update:2.1.0"`
  - `android/app/src/main/java/com/lucky7lee/dailyfacefortune/PlayStoreUpdateChecker.java`
  - `android/app/src/main/java/com/lucky7lee/dailyfacefortune/MainActivity.java`
  - `android/app/src/main/res/values*/strings.xml` — 5개 언어(`ko`, `en`, `es`, `fr`, `ru`) 업데이트 안내 문구
- **CI 자동 보호 장치**
  - `.github/workflows/android-build.yml`에 `Verify mandatory Google Play In-App Update feature` 단계가 포함되어 있어, 향후 개발 과정에서 해당 기능이 실수로 누락되면 빌드가 자동으로 중단됩니다.
- **참고 (테스트 시 동작)**
  - Google Play 스토어(비공개 테스트 포함)를 통해 설치된 앱에서 새 `versionCode`가 출시되면 즉시 업데이트 화면이 자동으로 표시됩니다.
  - PC에서 APK를 직접 복사해 설치한 경우나 오프라인 환경에서는 앱이 오류 없이 정상 실행됩니다.

## 2. 새 버전 업데이트 배포 절차
1. 웹 앱(`src/`) 또는 Android 네이티브 코드를 수정합니다.
2. `android/app/build.gradle`에서 `versionCode`를 1씩 올리고 `versionName`을 갱신합니다. (예: `versionCode 2`, `versionName "1.0.1"`)
3. `main` 브랜치에 커밋 & 푸시하면 GitHub Actions가 자동으로 웹 배포 + 서명된 `.aab`/`.apk` 빌드를 수행합니다.
4. GitHub 저장소의 **Actions → Build Android APK & AAB → `android-release-files`**에서 최신 `.aab`를 내려받아 Google Play Console에 업로드합니다.
