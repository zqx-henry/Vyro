/*
 * VYRO Store — Medidor de pé (protótipo para a loja física)
 * ---------------------------------------------------------------
 * Componente: II.4 Sistemas Embarcados
 *
 * O cliente apoia o calcanhar no batente da plataforma. Um sensor
 * ultrassônico HC-SR04, preso na outra ponta (a 35 cm do batente),
 * mede a distância até a ponta do pé. Comprimento do pé = 35 - distância.
 * O LCD mostra a numeração (BR) e os LEDs indicam se há estoque.
 *
 * Materiais:
 *   - Arduino Uno
 *   - Sensor ultrassônico HC-SR04   (TRIG → pino 9, ECHO → pino 10)
 *   - Display LCD 16x2 com módulo I2C (SDA → A4, SCL → A5)
 *   - LED verde (pino 6) e LED vermelho (pino 7) com resistores de 220 Ω
 *   - Botão (pino 2) para trocar o modelo de tênis consultado
 *
 * Biblioteca: LiquidCrystal_I2C (instalar pelo Gerenciador de Bibliotecas)
 * Teste sem hardware: dá para simular no Wokwi (wokwi.com) ou no Tinkercad.
 */
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int TRIG = 9;
const int ECHO = 10;
const int LED_VERDE = 6;
const int LED_VERMELHO = 7;
const int BOTAO = 2;
const float DISTANCIA_BATENTE = 35.0;  // cm entre o batente e o sensor

LiquidCrystal_I2C lcd(0x27, 16, 2);

// Tabela comprimento do pé (cm) -> numeração BR (a mesma de js/core.js)
const int   NUMEROS[]  = {34,   35,   36,   37,   38,   39,   40,   41,   42,   43,   44};
const float MEDIDAS[]  = {22.0, 22.5, 23.5, 24.0, 25.0, 25.5, 26.5, 27.0, 28.0, 28.5, 29.5};
const int   TOTAL = 11;

// Estoque de dois modelos de exemplo (tamanhos 34 a 44). 0 = esgotado.
const char* MODELOS[] = {"AF1 Triple White", "TN Sunset"};
const int ESTOQUE[2][11] = {
  {5, 2, 7, 3, 0, 4, 6, 1, 0, 2, 3},
  {8, 6, 1, 4, 3, 0, 5, 2, 7, 0, 1},
};
int modelo = 0;

int tamanhoPorPe(float cm) {
  if (cm < 20 || cm > 32) return -1;          // leitura fora da faixa
  for (int i = 0; i < TOTAL; i++) {
    if (cm <= MEDIDAS[i]) return NUMEROS[i];
  }
  return -1;                                   // maior que 44
}

int estoqueDo(int numero) {
  for (int i = 0; i < TOTAL; i++) {
    if (NUMEROS[i] == numero) return ESTOQUE[modelo][i];
  }
  return 0;
}

float medirDistancia() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);                   // pulso de 10 µs dispara o sensor
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duracao = pulseIn(ECHO, HIGH, 30000);  // tempo de ida e volta do som (µs)
  return duracao * 0.0343 / 2.0;              // velocidade do som: 343 m/s
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED_VERDE, OUTPUT);
  pinMode(LED_VERMELHO, OUTPUT);
  pinMode(BOTAO, INPUT_PULLUP);
  Serial.begin(9600);
  lcd.init();
  lcd.backlight();
  lcd.print("VYRO Store");
  lcd.setCursor(0, 1);
  lcd.print("Apoie o pe :)");
  delay(1500);
}

void loop() {
  if (digitalRead(BOTAO) == LOW) {            // troca o modelo consultado
    modelo = (modelo + 1) % 2;
    delay(250);
  }

  // Média de 5 leituras para reduzir ruído do sensor
  float soma = 0;
  for (int i = 0; i < 5; i++) {
    soma += medirDistancia();
    delay(20);
  }
  float pe = DISTANCIA_BATENTE - (soma / 5.0);
  int numero = tamanhoPorPe(pe);

  lcd.clear();
  lcd.setCursor(0, 0);
  if (numero < 0) {
    lcd.print("Apoie o pe...");
    digitalWrite(LED_VERDE, LOW);
    digitalWrite(LED_VERMELHO, LOW);
  } else {
    int qtd = estoqueDo(numero);
    lcd.print("Pe: ");
    lcd.print(pe, 1);
    lcd.print(" cm");
    lcd.setCursor(0, 1);
    lcd.print("Tamanho BR: ");
    lcd.print(numero);
    digitalWrite(LED_VERDE, qtd > 0 ? HIGH : LOW);
    digitalWrite(LED_VERMELHO, qtd > 0 ? LOW : HIGH);

    // Envia para o computador (Monitor Serial) — poderia ir para o app via Bluetooth
    Serial.print("{\"pe\":");
    Serial.print(pe, 1);
    Serial.print(",\"tamanho\":");
    Serial.print(numero);
    Serial.print(",\"modelo\":\"");
    Serial.print(MODELOS[modelo]);
    Serial.print("\",\"estoque\":");
    Serial.print(qtd);
    Serial.println("}");
  }
  delay(500);
}
