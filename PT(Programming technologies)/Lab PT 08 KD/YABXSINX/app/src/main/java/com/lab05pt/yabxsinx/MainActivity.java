package com.lab05pt.yabxsinx;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.RadioButton;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import java.util.Locale;

public class MainActivity extends AppCompatActivity {

    private EditText etA, etB, etX;
    private RadioButton rbDegrees;
    private CheckBox cbRound;
    private TextView tvError;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        etA = findViewById(R.id.etA);
        etB = findViewById(R.id.etB);
        etX = findViewById(R.id.etX);
        rbDegrees = findViewById(R.id.rbDegrees);
        cbRound = findViewById(R.id.cbRound);
        tvError = findViewById(R.id.tvError);
        Button btnCalculate = findViewById(R.id.btnCalculate);
        Spinner spinnerPresets = findViewById(R.id.spinnerPresets);

        // Настройка выпадающего списка (ComboBox)
        String[] presets = {
                "Свой ввод",
                "Пример 1: a=2, b=3, x=1.57",
                "Пример 2: a=5, b=4, x=30",
                "Тест ошибки: a=0, b=-2, x=1"
        };
        ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item, presets);
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerPresets.setAdapter(adapter);

        spinnerPresets.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
                if (position == 1) {
                    etA.setText("2"); etB.setText("3"); etX.setText("1.57");
                } else if (position == 2) {
                    etA.setText("5"); etB.setText("4"); etX.setText("30");
                    rbDegrees.setChecked(true);
                } else if (position == 3) {
                    etA.setText("0"); etB.setText("-2"); etX.setText("1");
                }
            }

            @Override
            public void onNothingSelected(AdapterView<?> parent) {}
        });

        // Обработка нажатия на кнопку
        btnCalculate.setOnClickListener(v -> calculateAndNavigate());
    }

    private void calculateAndNavigate() {
        tvError.setText("");

        String strA = etA.getText().toString().trim();
        String strB = etB.getText().toString().trim();
        String strX = etX.getText().toString().trim();

        if (strA.isEmpty() || strB.isEmpty() || strX.isEmpty()) {
            showError("Заполните все поля!");
            return;
        }

        try {
            double a = Double.parseDouble(strA);
            double b = Double.parseDouble(strB);
            double x = Double.parseDouble(strX);

            // Проверка на 0 и отрицательные числа (требование задания)
            if (a <= 0 || b <= 0) {
                showError("Недопустимый ввод: параметры a и b должны быть строго больше 0!");
                return;
            }

            // Вычисление sin(x) с учётом RadioButton
            double angle = rbDegrees.isChecked() ? Math.toRadians(x) : x;
            double y = a * b + x * Math.sin(angle);

            // Форматирование с учётом CheckBox
            String formattedResult;
            if (cbRound.isChecked()) {
                formattedResult = String.format(Locale.US, "%.2f", y);
            } else {
                formattedResult = String.valueOf(y);
            }

            // Переход на вторую Activity
            Intent intent = new Intent(MainActivity.this, ResultActivity.class);
            intent.putExtra("RESULT_Y", formattedResult);
            intent.putExtra("FORMULA_DETAILS", String.format(Locale.US, "a=%.2f, b=%.2f, x=%.2f", a, b, x));
            startActivity(intent);

        } catch (NumberFormatException e) {
            showError("Некорректный формат числа!");
        }
    }

    private void showError(String message) {
        tvError.setText(message);
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show();
    }
}
