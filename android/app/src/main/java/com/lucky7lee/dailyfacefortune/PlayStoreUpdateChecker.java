package com.lucky7lee.dailyfacefortune;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.util.Log;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.IntentSenderRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.gms.tasks.Task;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

/**
 * [필수 유지 기능 - 삭제 금지]
 * 앱 실행(onCreate) 및 복귀(onResume) 시 Google Play 스토어에 새 버전이 있는지 확인하고,
 * 업데이트가 존재하면 Google Play 공식 즉시 업데이트(AppUpdateType.IMMEDIATE)를
 * 완료한 뒤 앱을 실행하도록 보장하는 클래스입니다.
 */
public class PlayStoreUpdateChecker {
    private static final String TAG = "PlayStoreUpdateChecker";

    private final AppCompatActivity activity;
    private final AppUpdateManager appUpdateManager;
    private final ActivityResultLauncher<IntentSenderRequest> updateLauncher;

    private boolean isUpdateFlowInProgress = false;
    private boolean isRequiredDialogShowing = false;

    public PlayStoreUpdateChecker(AppCompatActivity activity) {
        this.activity = activity;
        this.appUpdateManager = AppUpdateManagerFactory.create(activity);
        this.updateLauncher = activity.registerForActivityResult(
            new ActivityResultContracts.StartIntentSenderForResult(),
            result -> {
                isUpdateFlowInProgress = false;
                int resultCode = result.getResultCode();
                if (resultCode == Activity.RESULT_OK) {
                    Log.i(TAG, "Google Play immediate update completed.");
                } else if (resultCode == Activity.RESULT_CANCELED) {
                    Log.w(TAG, "User cancelled required Google Play update.");
                    showUpdateRequiredDialog(false);
                } else {
                    Log.e(TAG, "Google Play update flow failed with resultCode=" + resultCode);
                    // 스토어 네트워크/저장공간 오류 시 앱이 먹통이 되지 않도록 재시도 안내 표시
                    showUpdateRequiredDialog(true);
                }
            }
        );
    }

    /**
     * 앱 최초 실행 시(onCreate) 호출: Google Play 최신 버전 여부 확인 후 즉시 업데이트 시작.
     */
    public void checkForUpdatesOnLaunch() {
        checkAndTriggerUpdate(false);
    }

    /**
     * 앱 복귀 시(onResume) 호출: 진행 중이던 즉시 업데이트가 있으면 중단 없이 이어서 완료.
     */
    public void checkForUpdatesOnResume() {
        checkAndTriggerUpdate(true);
    }

    private void checkAndTriggerUpdate(boolean isResume) {
        if (activity.isFinishing() || activity.isDestroyed()) {
            return;
        }
        if (isUpdateFlowInProgress || isRequiredDialogShowing) {
            return;
        }

        Task<AppUpdateInfo> appUpdateInfoTask = appUpdateManager.getAppUpdateInfo();
        appUpdateInfoTask.addOnSuccessListener(appUpdateInfo -> {
            if (activity.isFinishing() || activity.isDestroyed()) {
                return;
            }

            int availability = appUpdateInfo.updateAvailability();

            // 1. 이미 진행 중이던 즉시 업데이트가 백그라운드 전환 등으로 멈춘 경우 즉시 재개
            if (availability == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) {
                startImmediateFlow(appUpdateInfo);
                return;
            }

            // 2. Google Play에 새 버전이 등록된 경우
            if (availability == UpdateAvailability.UPDATE_AVAILABLE) {
                if (appUpdateInfo.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
                    startImmediateFlow(appUpdateInfo);
                } else if (!isResume) {
                    // 일부 기기/구버전 Play 스토어에서 인앱 즉시 업데이트가 허용되지 않는 경우 스토어 이동 안내
                    showUpdateRequiredDialog(true);
                }
            }
        });

        appUpdateInfoTask.addOnFailureListener(error -> {
            // 직접 APK 설치 테스트, 오프라인, Play 스토어 미설치 환경에서는 앱 실행을 막지 않음
            Log.i(TAG, "Play Store update check skipped: " + error.getMessage());
        });
    }

    private void startImmediateFlow(AppUpdateInfo appUpdateInfo) {
        if (isUpdateFlowInProgress) {
            return;
        }
        try {
            isUpdateFlowInProgress = true;
            boolean started = appUpdateManager.startUpdateFlowForResult(
                appUpdateInfo,
                updateLauncher,
                AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build()
            );
            if (!started) {
                isUpdateFlowInProgress = false;
                Log.w(TAG, "startUpdateFlowForResult returned false.");
                showUpdateRequiredDialog(true);
            }
        } catch (Exception e) {
            isUpdateFlowInProgress = false;
            Log.e(TAG, "Failed to launch Google Play immediate update flow.", e);
        }
    }

    private void showUpdateRequiredDialog(boolean openStoreDirectly) {
        if (activity.isFinishing() || activity.isDestroyed() || isRequiredDialogShowing) {
            return;
        }
        isRequiredDialogShowing = true;

        new AlertDialog.Builder(activity)
            .setTitle(R.string.update_required_title)
            .setMessage(R.string.update_required_message)
            .setCancelable(false)
            .setPositiveButton(R.string.update_now_button, (dialog, which) -> {
                isRequiredDialogShowing = false;
                dialog.dismiss();
                if (openStoreDirectly) {
                    openPlayStoreListing();
                } else {
                    checkAndTriggerUpdate(false);
                }
            })
            .setNegativeButton(R.string.update_exit_button, (dialog, which) -> {
                isRequiredDialogShowing = false;
                dialog.dismiss();
                activity.finish();
            })
            .show();
    }

    private void openPlayStoreListing() {
        String packageName = activity.getPackageName();
        try {
            Intent marketIntent = new Intent(
                Intent.ACTION_VIEW,
                Uri.parse("market://details?id=" + packageName)
            );
            marketIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(marketIntent);
        } catch (Exception e) {
            try {
                Intent webIntent = new Intent(
                    Intent.ACTION_VIEW,
                    Uri.parse("https://play.google.com/store/apps/details?id=" + packageName)
                );
                webIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(webIntent);
            } catch (Exception ignored) {
                Log.e(TAG, "Could not open Play Store listing.", ignored);
            }
        }
    }
}
