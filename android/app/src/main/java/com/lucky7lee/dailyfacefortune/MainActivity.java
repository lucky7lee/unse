package com.lucky7lee.dailyfacefortune;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    // [필수 유지] Google Play 최신 버전 확인 및 즉시 업데이트 매니저
    private PlayStoreUpdateChecker playStoreUpdateChecker;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // [필수 유지] 앱 실행 시 구글 플레이 업데이트 확인 및 진행
        playStoreUpdateChecker = new PlayStoreUpdateChecker(this);
        playStoreUpdateChecker.checkForUpdatesOnLaunch();

        // 한지 아이보리 배경(#F5EFE3)에 맞춰 상태바/내비게이션바 아이콘을 어두운 먹색으로 설정
        getWindow().getDecorView().setBackgroundColor(Color.parseColor("#F5EFE3"));
        WindowInsetsControllerCompat controller =
            new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
        controller.setAppearanceLightStatusBars(true);
        controller.setAppearanceLightNavigationBars(true);

        // Android 15/16 Edge-to-Edge 환경에서 상태바/내비게이션바/키보드가 앱 UI를 가리지 않도록 안전 여백 적용
        View rootView = findViewById(android.R.id.content);
        if (rootView != null) {
            ViewCompat.setOnApplyWindowInsetsListener(rootView, (v, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars()
                        | WindowInsetsCompat.Type.displayCutout()
                        | WindowInsetsCompat.Type.ime()
                );
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        // [필수 유지] 백그라운드 복귀 시 중단된 업데이트가 있거나 새 버전이 있으면 즉시 업데이트 진행
        if (playStoreUpdateChecker != null) {
            playStoreUpdateChecker.checkForUpdatesOnResume();
        }
    }
}
