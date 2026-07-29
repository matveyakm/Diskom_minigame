const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5002;

const CASES = {
  1: {
    id: 1, type: "Неуплата", title: "Неуплата 1",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "2 478 руб" },
      { label: "Срок неуплаты", value: "2 мес." },
      { label: "Задолженность погашена", value: "Погашена" }
    ],
    explanation: "Извините. У меня были финансовые трудности. Больше не повторится.",
    reference: 0.12
  },
  2: {
    id: 2, type: "Неуплата", title: "Неуплата 2",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "4 531 руб" },
      { label: "Срок неуплаты", value: "4 мес." },
      { label: "Задолженность погашена", value: "Не погашена" }
    ],
    explanation: "Извините. У меня финансовые трудности.",
    reference: 0.92
  },
  3: {
    id: 3, type: "Неуплата", title: "Неуплата 3",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "3 054 руб" },
      { label: "Срок неуплаты", value: "3 мес." },
      { label: "Задолженность погашена", value: "Не погашена" }
    ],
    explanation: "Извините. Последние несколько месяцев я нахожусь зарубежом, оплата не проходит",
    reference: 0.35
  },
  4: {
    id: 4, type: "Неуплата", title: "Неуплата 4",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "2 240 руб" },
      { label: "Срок неуплаты", value: "3 мес." },
      { label: "Задолженность погашена", value: "Не погашена" }
    ],
    explanation: "Извините. Я столкнулся с потерей кормильца",
    reference: 0.24
  },
  5: {
    id: 5, type: "Неуплата", title: "Неуплата 5",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "2 193 руб" },
      { label: "Срок неуплаты", value: "3 мес." },
      { label: "Задолженность погашена", value: "Не погашена" }
    ],
    explanation: "Извините. Я столкнулся с потерей кормильца. Сам не могу работать из-за серьёзной болезни",
    reference: 0.15
  },
  6: {
    id: 6, type: "Неуплата", title: "Неуплата 6",
    description: "У студента выявлена задолженность по оплате общежития.",
    fields: [
      { label: "Сумма задолженности", value: "15 581 руб" },
      { label: "Срок неуплаты", value: "4 мес." },
      { label: "Задолженность погашена", value: "Не погашена" }
    ],
    explanation: "Извините.",
    reference: 1.38
  },
  7: {
    id: 7, type: "Пропуск", title: "Пропуск 1",
    description: "Студент провёл по своему пропуску другого человека на территорию университета.",
    fields: [
      { label: "Куда провели", value: "студгород" },
      { label: "Статус человека", value: "сосед по комнате" }
    ],
    explanation: "Извините. Мы с соседом переносили холодильник, из-за чего достать свой пропуск соседу было проблематично. Больше не повторится.",
    reference: 0.3
  },
  8: {
    id: 8, type: "Пропуск", title: "Пропуск 2",
    description: "Студент провёл по своему пропуску другого человека на территорию университета.",
    fields: [
      { label: "Куда провели", value: "студгород" },
      { label: "Статус человека", value: "друг не из СПбГУ" }
    ],
    explanation: "Извините. У меня был день рождения, я провёл своего товарища, чтобы отпраздновать.",
    reference: 0.87
  },
  9: {
    id: 9, type: "Пропуск", title: "Пропуск 3",
    description: "Студент провёл по своему пропуску другого человека на территорию университета.",
    fields: [
      { label: "Куда провели", value: "факультет" },
      { label: "Статус человека", value: "жена" }
    ],
    explanation: "Извините. Необходимо было срочно решить вопрос о восстановлении в университет в учебном отделе.",
    reference: 0.42
  },
  10: {
    id: 10, type: "Пропуск", title: "Пропуск 4",
    description: "Студент провёл по своему пропуску другого человека на территорию университета.",
    fields: [
      { label: "Куда провели", value: "факультет" },
      { label: "Статус человека", value: "одногруппник" }
    ],
    explanation: "Извините. Был день экзамена. Одногруппник забыл пропуск дома. Он живет в нескольких часах езды. Хотел выручить товарища. Больше не повторится.",
    reference: 0.24
  },
  11: {
    id: 11, type: "Пропуск", title: "Пропуск 5",
    description: "Студент провёл по своему пропуску другого человека на территорию университета, распивал спиртные напитки.",
    fields: [
      { label: "Куда провели", value: "студгородок" },
      { label: "Статус человека", value: "друг из СПбГУ" }
    ],
    extra: "Пропущенный на территорию человек в состоянии алкогольного опьянения сломал дверь, ругался матом.",
    explanation: "Извините. Позвал друга, чтобы культурно посидеть. Планировали немного выпить, но, к сожалению, не вышло. Больше не повторится.",
    reference: 1.54
  },
  12: {
    id: 12, type: "Распитие алкоголя", title: "Распитие алкоголя 1",
    description: "Студент распивал алкогольные напитки на территории университета, повредил имущество, некультурно выражался.",
    fields: [
      { label: "Где распивал", value: "студгородок" }
    ],
    explanation: "Извините. Больше не повторится.",
    reference: 2.01
  },
  13: {
    id: 13, type: "Распитие алкоголя", title: "Распитие алкоголя 2",
    description: "Студент распивал алкогольные напитки на территории университета.",
    fields: [
      { label: "Где распивал", value: "студгородок" }
    ],
    explanation: "Извините. Я пил немного, для вкуса. Никаких неудобств другим обучающимся не создал.",
    reference: 0.56
  },
  14: {
    id: 14, type: "Курение", title: "Курение 1",
    description: "Студент курил на территории университета.",
    fields: [
      { label: "Где курил", value: "за общежитием" }
    ],
    explanation: "Извините. Я не знал, что там нельзя курить.",
    reference: 0.84
  },
  15: {
    id: 15, type: "Курение", title: "Курение 2",
    description: "Студент курил на территории университета.",
    fields: [
      { label: "Где курил", value: "в комнате общежития" }
    ],
    explanation: "Извините. Трудный период в жизни.",
    reference: 1.15
  },
  16: {
    id: 16, type: "Антисанитария", title: "Антисанитария 1",
    description: "Студент содержит свою комнату в общежитии в антисанитарных условиях.",
    fields: [
      { label: "Анализ фотофиксации", value: "Три пакета, полных бытовыми отходами" }
    ],
    explanation: "Извините. Я выкидываю мусор по средам и субботам. С субботы до вторника слишком много накопилось. Всё убрано. Больше не повторится.",
    reference: 0.16
  },
  17: {
    id: 17, type: "Антисанитария", title: "Антисанитария 2",
    description: "Студент содержит свою комнату в общежитии в антисанитарных условиях.",
    fields: [
      { label: "Анализ фотофиксации", value: "Захламлённость стола и полки" }
    ],
    explanation: "Извините. Мои вещи не создают угрозы появления тараканов и плохого запаха.",
    reference: 0.15
  },
  18: {
    id: 18, type: "Антисанитария", title: "Антисанитария 3",
    description: "Студент содержит свою комнату в общежитии в антисанитарных условиях.",
    fields: [
      { label: "Анализ фотофиксации", value: "Грязная посуда в раковине и на столах, жир на плите, остатки еды на полу" }
    ],
    explanation: "Извините. В период сессии сложно найти время для уборки. Уберу, когда она закончится.",
    reference: 1.2
  },
  19: {
    id: 19, type: "Антисанитария", title: "Антисанитария 4",
    description: "Студент содержит свою комнату в общежитии в антисанитарных условиях.",
    fields: [
      { label: "Характер загрязнений", value: "Грязная посуда в раковине и на столах, жир на плите, остатки еды на полу, сигаретные бычки, запах сигарет" }
    ],
    extra: "Студенту ранее объявлены 2 выговора за нарушения того же рода",
    explanation: "Извините.",
    reference: 2.75
  },
  20: {
    id: 20, type: "Шум", title: "Шум 1",
    description: "Студент нарушал режим тишины в ночное время.",
    extra: "Студент громко слушал музыку в период с 22:04 по 05:10. На просьбы снизить громкость не реагировал.",
    fields: [],
    explanation: "Извините. Я не могу без музыки.",
    reference: 1.31
  },
  21: {
    id: 21, type: "Шум", title: "Шум 2",
    description: "Студенты нарушали режим тишины в ночное время.",
    fields: [],
    explanation: "Извините. В 00:00 ко мне пришли друзья, чтобы поздравить с днём рождения. В 00:17 уже было тихо.",
    reference: 0.31
  },
  22: {
    id: 22, type: "Поведение", title: "Поведение 1",
    description: "Произошла драка. Медицинская помощь не потребовалась.",
    fields: [
      { label: "Участники", value: "соседи по комнате" }
    ],
    explanation: "Извините. Не сошлись в бытовом вопросе.",
    reference: 1.44
  },
  23: {
    id: 23, type: "Поведение", title: "Поведение 2",
    description: "Произошла драка. Потребовалась госпитализация.",
    fields: [
      { label: "Участники", value: "одногруппники" }
    ],
    explanation: "Извините. Он говорил очень плохие слова про мою семью.",
    reference: 2.41
  }
};

const CASE_ORDER = [1, 2, 3, 7, 8, 14, 4, 15, 5, 9, 13, 16, 18, 10, 20, 17, 11, 12, 21, 22, 6, 19, 23];

const HTML = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Мини-игра ДК</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: linear-gradient(135deg, #eaf2ef 0%, #dce8e3 100%);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    color: #3a3a3a;
    padding: 80px 20px 20px;
  }

  .social-card {
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    background: #fff;
    border-radius: 16px;
    padding: 14px 20px;
    max-width: 520px;
    width: calc(100% - 32px);
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
  }

  .social-card:hover {
    transform: translateX(-50%) translateY(-1px);
    box-shadow: 0 6px 24px rgba(0,0,0,0.1);
  }

  .social-card:active {
    transform: translateX(-50%) scale(0.98);
  }

  .social-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    flex-shrink: 0;
  }

  .social-text {
    font-size: 15px;
    font-weight: 600;
    color: #1e4b49;
  }

  .social-arrow {
    margin-left: auto;
    color: #3a7a72;
    font-size: 18px;
    flex-shrink: 0;
  }

  .card {
    background: #fff;
    border-radius: 20px;
    padding: 32px 36px;
    max-width: 520px;
    width: 100%;
    box-shadow: 0 8px 40px rgba(0,0,0,0.08);
    position: relative;
    overflow: hidden;
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg, #1e4b49, #3a7a72, #1e4b49);
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .header-title {
    font-size: 18px;
    font-weight: 700;
    color: #1e4b49;
    letter-spacing: 0.5px;
  }

  .header-counter {
    font-size: 15px;
    font-weight: 600;
    color: #999;
    background: #e8f0ef;
    padding: 4px 14px;
    border-radius: 20px;
  }

  .progress-bar {
    width: 100%;
    height: 4px;
    background: #d5e0de;
    border-radius: 2px;
    margin-bottom: 24px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #1e4b49, #3a7a72);
    border-radius: 2px;
    transition: width 0.5s ease;
  }

  .case-type {
    font-size: 13px;
    font-weight: 600;
    color: #1e4b49;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 4px;
  }

  h2 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  .case-desc {
    font-size: 15px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 16px;
  }

  .data-block {
    background: #f1f6f5;
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 16px;
  }

  .data-row {
    display: flex;
    justify-content: space-between;
    padding: 5px 0;
    font-size: 14px;
    border-bottom: 1px solid #dce5e3;
    gap: 12px;
  }

  .data-row:last-child { border-bottom: none; }
  .data-label { color: #888; flex-shrink: 0; }
  .data-value { font-weight: 600; text-align: right; }

  .extra-block {
    background: #eaf2f1;
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 16px;
    font-size: 14px;
    color: #163a39;
    border-left: 3px solid #3a7a72;
  }

  .extra-label {
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #1e4b49;
    margin-bottom: 4px;
  }

  .explanation-block {
    background: #f1f6f5;
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 20px;
  }

  .explanation-label {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #999;
    margin-bottom: 6px;
  }

  .explanation-text {
    font-style: italic;
    color: #555;
    font-size: 14px;
    line-height: 1.5;
  }

  .slider-section {
    margin-bottom: 20px;
  }

  .slider-value-display {
    text-align: center;
    font-size: 32px;
    font-weight: 800;
    color: #1e4b49;
    margin-bottom: 8px;
    transition: color 0.3s;
  }

  input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    background: linear-gradient(to right, #c8d6b9, #f0d87a, #e8a44a, #d45d5d);
    border-radius: 3px;
    outline: none;
  }

  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    border: 3px solid #1e4b49;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    transition: transform 0.2s;
  }

  input[type="range"]::-webkit-slider-thumb:hover {
    transform: scale(1.1);
  }

  input[type="range"]::-moz-range-thumb {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    border: 3px solid #1e4b49;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  }

  .slider-ticks {
    position: relative;
    height: 40px;
    margin-top: 4px;
  }

  .tick {
    position: absolute;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 11px;
    color: #999;
    white-space: nowrap;
  }

  .tick-mark {
    width: 2px;
    height: 8px;
    background: #ccc;
    margin-bottom: 4px;
  }

  .submit-btn {
    width: 100%;
    padding: 16px 20px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, #1e4b49, #2a6058);
    font-size: 17px;
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.5px;
  }

  .submit-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(30,75,73,0.3);
  }

  .submit-btn:active {
    transform: scale(0.98);
  }

  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  .result-overlay {
    position: absolute;
    top: 4px; left: 0; right: 0; bottom: 0;
    background: rgba(255,255,255,0.97);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 36px;
    border-radius: 20px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s ease;
    z-index: 10;
    overflow-y: auto;
  }

  .result-overlay.show {
    opacity: 1;
    pointer-events: auto;
  }

  .result-emoji {
    font-size: 48px;
    margin-bottom: 12px;
    flex-shrink: 0;
  }

  .result-title {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 16px;
    color: #3a3a3a;
    flex-shrink: 0;
  }

  .result-values {
    display: flex;
    gap: 24px;
    margin-bottom: 16px;
    flex-shrink: 0;
  }

  .result-value-box {
    text-align: center;
  }

  .result-value-label {
    font-size: 12px;
    color: #999;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
  }

  .result-value-number {
    font-size: 28px;
    font-weight: 800;
    color: #3a3a3a;
  }

  .result-value-number.ref {
    color: #1e4b49;
  }

  .accuracy-ring {
    width: 120px;
    height: 120px;
    flex-shrink: 0;
    position: relative;
    margin: 0 auto 12px;
  }

  .accuracy-ring svg {
    position: absolute;
    top: 0; left: 0;
    transform: rotate(-90deg);
  }

  .ring-text {
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1;
  }

  .accuracy-percent {
    font-size: 36px;
    font-weight: 800;
    line-height: 1;
  }

  .accuracy-label {
    font-size: 12px;
    color: #999;
    margin-top: 2px;
  }

  .result-verdict {
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    margin-top: 4px;
    flex-shrink: 0;
  }

  .result-next-hint {
    font-size: 13px;
    color: #bbb;
    margin-top: 12px;
    flex-shrink: 0;
  }

  /* Final results screen */
  .final-screen {
    text-align: center;
    padding: 20px 0;
  }

  .final-emoji {
    font-size: 64px;
    margin-bottom: 12px;
  }

  .final-title {
    font-size: 24px;
    font-weight: 800;
    margin-bottom: 6px;
    color: #3a3a3a;
  }

  .final-subtitle {
    font-size: 15px;
    color: #888;
    margin-bottom: 24px;
  }

  .final-ring {
    width: 160px;
    height: 160px;
    flex-shrink: 0;
    position: relative;
    margin: 0 auto 24px;
  }

  .final-ring svg {
    position: absolute;
    top: 0; left: 0;
    transform: rotate(-90deg);
  }

  .final-ring-text {
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1;
  }

  .final-percent {
    font-size: 48px;
    font-weight: 800;
    line-height: 1;
  }

  .final-percent-label {
    font-size: 14px;
    color: #999;
    margin-top: 4px;
  }

  .final-stats {
    display: flex;
    justify-content: center;
    gap: 32px;
    margin-bottom: 24px;
  }

  .final-stat {
    text-align: center;
  }

  .final-stat-value {
    font-size: 22px;
    font-weight: 700;
    color: #3a3a3a;
  }

  .final-stat-label {
    font-size: 12px;
    color: #999;
    margin-top: 2px;
  }

  .final-verdict {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 24px;
    line-height: 1.5;
  }

  .final-breakdown {
    background: #f1f6f5;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 24px;
    text-align: left;
  }

  .final-breakdown-title {
    font-size: 13px;
    font-weight: 600;
    color: #999;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
    text-align: center;
  }

  .breakdown-row {
    display: flex;
    justify-content: space-between;
    padding: 4px 0;
    font-size: 13px;
    border-bottom: 1px solid #dce5e3;
  }

  .breakdown-row:last-child { border-bottom: none; }

  .breakdown-label {
    color: #666;
  }

  .breakdown-bar-wrap {
    width: 100px;
    height: 8px;
    background: #d5e0de;
    border-radius: 4px;
    overflow: hidden;
    margin-top: 3px;
  }

  .breakdown-bar-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 1s ease;
  }

  .restart-btn {
    width: 100%;
    padding: 14px 20px;
    border: 2px solid #1e4b49;
    border-radius: 12px;
    background: transparent;
    font-size: 16px;
    font-weight: 600;
    color: #1e4b49;
    cursor: pointer;
    transition: all 0.2s;
  }

  .restart-btn:hover {
    background: #1e4b49;
    color: #fff;
  }

  .hidden { display: none; }

  .fade-in {
    animation: fadeIn 0.4s ease forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }

  @keyframes countUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .animate-pulse {
    animation: pulse 1.5s ease infinite;
  }

  .stagger-1 { animation-delay: 0.1s; }
  .stagger-2 { animation-delay: 0.3s; }
  .stagger-3 { animation-delay: 0.5s; }
  .stagger-4 { animation-delay: 0.7s; }

  .disclaimer {
    max-width: 520px;
    width: 100%;
    margin: 12px auto 0;
    text-align: center;
    font-size: 11px;
    line-height: 1.4;
    color: #8a9a97;
    opacity: 0.6;
    padding: 0 20px;
  }

  @media (max-width: 480px) {
    body { padding: 76px 12px 12px; }
    .card { padding: 20px 14px; }
    .social-card { width: calc(100% - 24px); padding: 12px 16px; }
    .social-text { font-size: 14px; }
    .social-icon { width: 36px; height: 36px; }
    .slider-ticks { height: auto; min-height: 36px; }
    .tick { font-size: 9px; white-space: normal; max-width: 33.33%; }
    .tick:nth-child(2) { align-items: flex-start; transform: none; left: 33.33%; }
    .tick:nth-child(3) { align-items: flex-end; transform: none; right: 33.33%; left: auto; }
    .data-row { gap: 4px; }
    .data-label { font-size: 13px; }
    .data-value { font-size: 13px; }
    .explanation-text { font-size: 13px; }
    .slider-value-display { font-size: 26px; }
    .result-overlay { padding: 24px 16px; }
    .disclaimer { font-size: 10px; padding: 0 12px; }
  }

  @media (max-width: 380px) {
    .card { padding: 16px 10px; }
    .tick { font-size: 8px; }
  }
</style>
</head>
<body>

<a class="social-card" href="https://vk.ru/diskom_spbu" target="_blank" rel="noopener">
    <img class="social-icon" src="/icon.jpg" alt="ДК">
    <span class="social-text">Дисциплинарный комитет в ВК</span>
    <span class="social-arrow">↗</span>
  </a>

<div class="card" id="app">
  <div class="header">
    <span class="header-title">🎮 Мини-игра ДК</span>
    <span class="header-counter" id="counter">1/23</span>
  </div>
  <div class="progress-bar">
    <div class="progress-fill" id="progress-fill" style="width:0%"></div>
  </div>

  <div id="screen-game">
    <div class="case-type" id="case-type"></div>
    <div class="case-desc" id="case-desc"></div>

    <div class="data-block" id="data-block"></div>
    <div class="extra-block hidden" id="extra-block">
      <div class="extra-label">Доп. информация</div>
      <div id="extra-text"></div>
    </div>

    <div class="explanation-block">
      <div class="explanation-label">Объяснительная</div>
      <div class="explanation-text" id="explanation-text"></div>
    </div>

    <div class="slider-section">
      <div class="slider-value-display" id="slider-display">1.50</div>
      <div class="slider-container">
        <input type="range" id="slider" min="0" max="3" step="0.01" value="1.5" oninput="updateSlider()">
      </div>
      <div class="slider-ticks">
        <div class="tick" style="left:0%;transform:none;align-items:flex-start;"><div class="tick-mark"></div><span>Без взыскания</span></div>
        <div class="tick" style="left:33.33%"><div class="tick-mark"></div><span>Замечание</span></div>
        <div class="tick" style="left:66.67%"><div class="tick-mark"></div><span>Выговор</span></div>
        <div class="tick" style="left:100%;transform:translateX(-100%);align-items:flex-end;"><div class="tick-mark"></div><span>Отчисление</span></div>
      </div>
    </div>

    <button class="submit-btn" id="submit-btn" onclick="submitAnswer()">Отправить</button>
  </div>

  <div class="result-overlay" id="result-overlay">
    <div class="result-emoji" id="result-emoji"></div>
    <div class="result-title" id="result-title">Результат</div>
    <div class="result-values">
      <div class="result-value-box">
        <div class="result-value-label">Ваша оценка</div>
        <div class="result-value-number" id="result-user"></div>
      </div>
      <div class="result-value-box">
        <div class="result-value-label">Комитет</div>
        <div class="result-value-number ref" id="result-ref"></div>
      </div>
    </div>
    <div class="accuracy-ring" id="accuracy-ring">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#d5e0de" stroke-width="8"/>
        <circle cx="60" cy="60" r="52" fill="none" stroke="#1e4b49" stroke-width="8"
          stroke-dasharray="326.7" stroke-dashoffset="326.7" id="accuracy-arc"
          stroke-linecap="round"/>
      </svg>
      <div class="ring-text">
        <div class="accuracy-percent" id="accuracy-percent">0%</div>
        <div class="accuracy-label">совпадение</div>
      </div>
    </div>
    <div class="result-verdict" id="result-verdict"></div>
    <div class="result-next-hint" id="result-next-hint"></div>
    <button class="submit-btn" id="continue-btn" onclick="continueToNext()" style="margin-top:16px;">Продолжить</button>
  </div>

  <div id="screen-final" class="hidden">
    <div class="final-screen fade-in">
      <div class="final-emoji" id="final-emoji"></div>
      <div class="final-title">Итоговый результат</div>
      <div class="final-subtitle">Вы прошли все 23 кейса дисциплинарного комитета</div>

      <div class="final-ring" id="final-ring">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill="none" stroke="#d5e0de" stroke-width="10"/>
          <circle cx="80" cy="80" r="70" fill="none" stroke="#1e4b49" stroke-width="10"
            stroke-dasharray="439.8" stroke-dashoffset="439.8" id="final-arc"
            stroke-linecap="round"/>
        </svg>
        <div class="final-ring-text">
          <div class="final-percent" id="final-percent">0%</div>
          <div class="final-percent-label">средняя точность</div>
        </div>
      </div>

      <div class="final-stats">
        <div class="final-stat">
          <div class="final-stat-value" id="final-min">0%</div>
          <div class="final-stat-label">Лучший</div>
        </div>
        <div class="final-stat">
          <div class="final-stat-value" id="final-max">0%</div>
          <div class="final-stat-label">Худший</div>
        </div>
      </div>

      <div class="final-verdict" id="final-verdict"></div>

      <div class="final-breakdown hidden" id="final-breakdown">
        <div class="final-breakdown-title">Разбор по категориям</div>
        <div id="breakdown-list"></div>
      </div>

      <button class="restart-btn" onclick="restartGame()">🔄 Пройти заново</button>
    </div>
  </div>
</div>

<script>
  let cases = [];
  let currentIndex = 0;
  let answers = [];
  let isSubmitting = false;

  async function init() {
    try {
      const res = await fetch('/api/cases');
      cases = await res.json();
      showCase(0);
    } catch (e) {
      document.getElementById('app').innerHTML = '<p style="color:red;text-align:center;">Ошибка загрузки кейсов</p>';
    }
  }

  function showCase(index) {
    const c = cases[index];
    document.getElementById('counter').textContent = (index + 1) + '/' + cases.length;
    document.getElementById('progress-fill').style.width = ((index) / cases.length * 100) + '%';

    document.getElementById('case-type').textContent = c.type;
    document.getElementById('case-desc').textContent = c.description;

    const dataBlock = document.getElementById('data-block');
    dataBlock.innerHTML = '';
    if (c.fields && c.fields.length > 0) {
      c.fields.forEach(f => {
        const row = document.createElement('div');
        row.className = 'data-row';
        row.innerHTML = '<span class="data-label">' + f.label + ':</span><span class="data-value">' + f.value + '</span>';
        dataBlock.appendChild(row);
      });
    } else {
      dataBlock.style.display = 'none';
    }

    const extraBlock = document.getElementById('extra-block');
    const extraText = document.getElementById('extra-text');
    if (c.extra) {
      extraBlock.classList.remove('hidden');
      extraText.textContent = c.extra;
    } else {
      extraBlock.classList.add('hidden');
    }

    document.getElementById('explanation-text').textContent = c.explanation || '—';

    document.getElementById('slider').value = 1.5;
    updateSlider();
    document.getElementById('submit-btn').disabled = false;

    document.getElementById('screen-game').classList.remove('hidden');
    document.getElementById('screen-final').classList.add('hidden');
    document.getElementById('result-overlay').classList.remove('show');

    document.getElementById('screen-game').classList.remove('fade-in');
    void document.getElementById('screen-game').offsetWidth;
    document.getElementById('screen-game').classList.add('fade-in');
  }

  function updateSlider() {
    const val = parseFloat(document.getElementById('slider').value);
    document.getElementById('slider-display').textContent = val.toFixed(2);
  }

  function submitAnswer() {
    if (isSubmitting) return;
    isSubmitting = true;
    document.getElementById('submit-btn').disabled = true;

    const userValue = parseFloat(document.getElementById('slider').value);
    const c = cases[currentIndex];
    const ref = c.reference;
    const diff = Math.abs(userValue - ref);
    const accuracy = Math.max(0, Math.round((1 - diff / 3) * 100));
    answers.push({ userValue, reference: ref, accuracy, caseId: c.id, type: c.type });

    // Show result overlay
    const emoji = accuracy >= 90 ? '🌟' : accuracy >= 70 ? '👍' : accuracy >= 50 ? '🤔' : '😬';
    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('result-user').textContent = userValue.toFixed(2);
    document.getElementById('result-ref').textContent = ref.toFixed(2);
    document.getElementById('accuracy-percent').textContent = accuracy + '%';

    // Animate arc
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (accuracy / 100) * circumference;
    const arc = document.getElementById('accuracy-arc');
    arc.style.strokeDasharray = circumference;
    arc.style.strokeDashoffset = circumference;
    void arc.offsetWidth;
    arc.style.transition = 'stroke-dashoffset 0.8s ease';
    arc.style.strokeDashoffset = offset;

    const color = accuracy >= 80 ? '#6a8a5a' : accuracy >= 60 ? '#c9a83a' : accuracy >= 40 ? '#d47a4a' : '#d45d5d';
    arc.style.stroke = color;
    document.getElementById('accuracy-percent').style.color = color;

    const verdicts = [
      'Почти идеально! Вы настоящий дисциплинарный эксперт!',
      'Хороший результат! Вы отлично разбираетесь в ситуации.',
      'Неплохо! Интуиция вас не подводит.',
      'Стоит больше погрузиться в дисциплинарную практику.'
    ];
    const vi = accuracy >= 85 ? 0 : accuracy >= 65 ? 1 : accuracy >= 45 ? 2 : 3;
    document.getElementById('result-title').textContent = 'Результат';
    document.getElementById('result-verdict').textContent = verdicts[vi];

    const isLast = currentIndex + 1 >= cases.length;
    document.getElementById('result-next-hint').textContent = 'Нажмите «Продолжить» или подождите 10 сек';
    document.getElementById('continue-btn').textContent = isLast ? 'Итоги' : 'Продолжить';

    document.getElementById('result-overlay').classList.add('show');

    if (window._timeoutId) clearTimeout(window._timeoutId);
    window._timeoutId = setTimeout(continueToNext, 10000);
  }

  function continueToNext() {
    if (!isSubmitting) return;
    if (window._timeoutId) { clearTimeout(window._timeoutId); window._timeoutId = null; }
    document.getElementById('result-overlay').classList.remove('show');
    const isLast = currentIndex + 1 >= cases.length;
    if (isLast) {
      showFinalResults();
    } else {
      currentIndex++;
      showCase(currentIndex);
    }
    isSubmitting = false;
  }

  function showFinalResults() {
    document.getElementById('screen-game').classList.add('hidden');
    document.getElementById('screen-final').classList.remove('hidden');
    document.getElementById('progress-fill').style.width = '100%';
    document.getElementById('counter').textContent = '\u2705';

    const totalAcc = answers.reduce((s, a) => s + a.accuracy, 0);
    const avgAcc = Math.round(totalAcc / answers.length);
    const bestCase = Math.max(...answers.map(a => a.accuracy));
    const worstCase = Math.min(...answers.map(a => a.accuracy));

    // Animate arc
    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (avgAcc / 100) * circumference;
    const arc = document.getElementById('final-arc');
    arc.style.strokeDasharray = circumference;
    arc.style.strokeDashoffset = circumference;
    void arc.offsetWidth;
    arc.style.transition = 'stroke-dashoffset 1.5s ease';
    setTimeout(() => { arc.style.strokeDashoffset = offset; }, 200);

    const color = avgAcc >= 80 ? '#6a8a5a' : avgAcc >= 60 ? '#c9a83a' : avgAcc >= 40 ? '#d47a4a' : '#d45d5d';
    arc.style.stroke = color;
    document.getElementById('final-percent').textContent = avgAcc + '%';
    document.getElementById('final-percent').style.color = color;
    document.getElementById('final-min').textContent = worstCase + '%';
    document.getElementById('final-max').textContent = bestCase + '%';

    let emoji, verdict;
    if (avgAcc >= 85) {
      emoji = '🏆';
      verdict = 'Ты настоящий профессионал ДК!<br>Чувство справедливости у тебя в крови!';
    } else if (avgAcc >= 70) {
      emoji = '🎯';
      verdict = 'Отличный результат!<br>Ты хорошо понимаешь дисциплинарную практику!';
    } else if (avgAcc >= 55) {
      emoji = '📊';
      verdict = 'Неплохо!<br>Уже есть база, но есть куда расти.';
    } else if (avgAcc >= 40) {
      emoji = '📚';
      verdict = 'Средний результат.<br>Стоит ознакомиться с практикой ДК поближе.';
    } else {
      emoji = '🤯';
      verdict = 'Ну, дисциплинарка — это не твоё!<br>Но ты хотя бы попробовал!';
    }
    document.getElementById('final-emoji').textContent = emoji;
    document.getElementById('final-verdict').innerHTML = verdict;

    // Category breakdown
    const byType = {};
    answers.forEach(a => {
      if (!byType[a.type]) byType[a.type] = { count: 0, sum: 0, color: color };
      byType[a.type].count++;
      byType[a.type].sum += a.accuracy;
    });

    const typeColors = {
      'Неуплата': '#2a6058',
      'Пропуск': '#3a7a72',
      'Распитие алкоголя': '#1e4b49',
      'Курение': '#4a8a82',
      'Антисанитария': '#163a39',
      'Шум': '#5a9a8a',
      'Поведение': '#0d2a29'
    };

    const breakdownList = document.getElementById('breakdown-list');
    breakdownList.innerHTML = '';
    Object.entries(byType).forEach(([type, data]) => {
      const avg = Math.round(data.sum / data.count);
      const tc = typeColors[type] || '#1e4b49';
      const row = document.createElement('div');
      row.className = 'breakdown-row';
      row.innerHTML = '<span class="breakdown-label">' + type + ' <span style="color:#bbb;">(' + data.count + ')</span></span>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
        '<div class="breakdown-bar-wrap"><div class="breakdown-bar-fill" style="width:0%;background:' + tc + ';" data-target="' + avg + '"></div></div>' +
        '<span style="font-weight:600;font-size:13px;min-width:30px;text-align:right;">' + avg + '%</span></div>';
      breakdownList.appendChild(row);
    });
    document.getElementById('final-breakdown').classList.remove('hidden');
    document.getElementById('final-breakdown').classList.add('fade-in');

    // Animate breakdown bars
    setTimeout(() => {
      document.querySelectorAll('.breakdown-bar-fill').forEach(bar => {
        bar.style.transition = 'width 1s ease';
        bar.style.width = bar.dataset.target + '%';
      });
    }, 500);
  }

  function restartGame() {
    currentIndex = 0;
    answers = [];
    isSubmitting = false;
    document.getElementById('screen-final').classList.add('hidden');
    showCase(0);
  }

  init();
</script>
<div class="disclaimer">Игра носит развлекательный характер. Приведённые ситуации выдуманы. Указанные оценки комитета могут не коррелировать с мерами, предлагаемыми при рассмотрении дисциплинарных дел.</div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(HTML);
    return;
  }

  if (req.method === 'GET' && req.url === '/icon.jpg') {
    const iconPath = path.join(__dirname, 'icon.jpg');
    if (fs.existsSync(iconPath)) {
      const stream = fs.createReadStream(iconPath);
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=86400' });
      stream.pipe(res);
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/api/cases') {
    const orderedCases = CASE_ORDER.map(id => CASES[id]);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(orderedCases));
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log('🎮 Мини-игра ДК запущена: http://localhost:' + PORT);
});
