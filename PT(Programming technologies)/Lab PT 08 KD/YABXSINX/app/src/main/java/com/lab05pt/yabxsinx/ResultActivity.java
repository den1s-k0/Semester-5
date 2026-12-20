package com.lab05pt.yabxsinx;

import android.os.Bundle;
import android.view.GestureDetector;
import android.view.MotionEvent;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.TextView;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;

public class ResultActivity extends AppCompatActivity {

    private GestureDetector gestureDetector;
    private ImageView ivIcon;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_result);

        TextView tvDetails = findViewById(R.id.tvDetails);
        TextView tvFinalResult = findViewById(R.id.tvFinalResult);
        ivIcon = findViewById(R.id.ivIcon);
        Button btnBack = findViewById(R.id.btnBack);

        // Получаем данные с первого экрана
        String resultY = getIntent().getStringExtra("RESULT_Y");
        String details = getIntent().getStringExtra("FORMULA_DETAILS");

        tvDetails.setText("Параметры: " + details);
        tvFinalResult.setText("y = " + resultY);

        // Анимация появления и масштабирования результата
        tvFinalResult.setAlpha(0f);
        tvFinalResult.setScaleX(0.5f);
        tvFinalResult.setScaleY(0.5f);
        tvFinalResult.animate()
                .alpha(1f)
                .scaleX(1f)
                .scaleY(1f)
                .setDuration(700)
                .start();

        btnBack.setOnClickListener(v -> finish());

        // Настройка детектора жестов (на 9-10 баллов)
        gestureDetector = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onFling(MotionEvent e1, @NonNull MotionEvent e2, float velocityX, float velocityY) {
                if (e1 != null) {
                    float diffX = e2.getX() - e1.getX();
                    // Свайп слева направо (возврат назад)
                    if (diffX > 150 && Math.abs(velocityX) > 150) {
                        Toast.makeText(ResultActivity.this, "Жест: возврат назад", Toast.LENGTH_SHORT).show();
                        finish();
                        return true;
                    }
                }
                return false;
            }

            @Override
            public boolean onDoubleTap(@NonNull MotionEvent e) {
                // Двойной тап по экрану запускает анимацию вращения иконки
                ivIcon.animate().rotationBy(360f).setDuration(500).start();
                Toast.makeText(ResultActivity.this, "Жест: двойное нажатие!", Toast.LENGTH_SHORT).show();
                return true;
            }
        });
    }

    // Передаём касания экрана в детектор жестов
    @Override
    public boolean onTouchEvent(MotionEvent event) {
        if (gestureDetector.onTouchEvent(event)) {
            return true;
        }
        return super.onTouchEvent(event);
    }
}
