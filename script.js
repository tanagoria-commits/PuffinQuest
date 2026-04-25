// --- ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ---
// Правильные ответы для задания на аудирование (приведены к нижнему регистру для удобства проверки)
const listeningAnswers = {
    gap1: "skomer",      // Island Name
    gap2: "43,626",      // Number (можно также добавить "43626" без запятой в логику проверки, если нужно)
    gap3: "march",       // Month
    gap4: "free"         // Adjective
};

// --- ФУНКЦИИ НАВИГАЦИИ ---

/**
 * Переключает экраны.
 * @param {string} screenId - ID следующего экрана (например, 'screen-listening')
 */
function nextScreen(screenId) {
    // 1. Скрываем все экраны
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // 2. Показываем нужный экран
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        targetScreen.classList.add('active');
    }
}

// --- ЛОГИКА ЭКРАНА 2: АУДИРОВАНИЕ ---

/**
 * Проверяет ответы в задании на заполнение пропусков.
 */
function checkListening() {
    let correctCount = 0;
    const totalGaps = 4;
    const feedbackEl = document.getElementById('listening-feedback');
    
    // Получаем значения из полей ввода и убираем лишние пробелы
    const userGap1 = document.getElementById('gap1').value.trim().toLowerCase();
    const userGap2 = document.getElementById('gap2').value.trim().replace(/,/g, ''); // Убираем запятые для числа
    const userGap3 = document.getElementById('gap3').value.trim().toLowerCase();
    const userGap4 = document.getElementById('gap4').value.trim().toLowerCase();

    // Проверка каждого поля
    // Для gap2 проверяем и с запятой, и без, так как пользователи могут ввести по-разному
    if (userGap1 === listeningAnswers.gap1) {
        markInputCorrect('gap1');
        correctCount++;
    } else {
        markInputWrong('gap1');
    }

    // Для числа допускаем вариант "43626" и "43,626"
    if (userGap2 === "43626" || userGap2 === "43626") { 
        markInputCorrect('gap2');
        correctCount++;
    } else {
        markInputWrong('gap2');
    }

    if (userGap3 === listeningAnswers.gap3) {
        markInputCorrect('gap3');
        correctCount++;
    } else {
        markInputWrong('gap3');
    }

    if (userGap4 === listeningAnswers.gap4) {
        markInputCorrect('gap4');
        correctCount++;
    } else {
        markInputWrong('gap4');
    }

    // Обратная связь
    if (correctCount === totalGaps) {
        feedbackEl.textContent = "Excellent! All facts are correct. Ready for the next step?";
        feedbackEl.style.color = "var(--success-color)";
        // Показываем кнопку Next
        document.getElementById('btn-next-listening').classList.remove('hidden');
    } else {
        feedbackEl.textContent = `You got ${correctCount} out of ${totalGaps} correct. Check the audio again!`;
        feedbackEl.style.color = "var(--error-color)";
        document.getElementById('btn-next-listening').classList.add('hidden');
    }
}

/**
 * Визуально помечает поле ввода как правильное.
 */
function markInputCorrect(inputId) {
    const input = document.getElementById(inputId);
    input.style.borderColor = "var(--success-color)";
    input.style.backgroundColor = "#e6fffa";
}

/**
 * Визуально помечает поле ввода как неправильное.
 */
function markInputWrong(inputId) {
    const input = document.getElementById(inputId);
    input.style.borderColor = "var(--error-color)";
    input.style.backgroundColor = "#ffe5e5";
}
// --- ЛОГИКА ЭКРАНА 3: ЛЕКСИКА (VOCABULARY) ---

// Данные для задания: слова и их определения
const vocabData = [
    { id: 1, word: "remote", def: "Far away from other places." },
    { id: 2, word: "population", def: "The number of people or animals in an area." },
    { id: 3, word: "extinction", def: "When a type of animal no longer exists." },
    { id: 4, word: "conservationist", def: "A person who protects nature and wildlife." },
    { id: 5, word: "monitor", def: "To watch and check something over time." }
];

let selectedWord = null; // Хранит выбранное слово
let selectedDef = null;  // Хранит выбранное определение
let matchedPairsCount = 0; // Счетчик совпадений

/**
 * Инициализирует задание на лексику при загрузке страницы (или переходе на экран).
 * Лучше вызвать эту функцию один раз при старте или динамически при показе экрана.
 */
function initVocabTask() {
    const wordsContainer = document.getElementById('vocab-words');
    const defsContainer = document.getElementById('vocab-defs');
    
    // Очищаем контейнеры (на случай перезапуска)
    wordsContainer.innerHTML = '';
    defsContainer.innerHTML = '';
    matchedPairsCount = 0;
    selectedWord = null;
    selectedDef = null;

    // Перемешиваем определения для сложности
    const shuffledDefs = [...vocabData].sort(() => Math.random() - 0.5);

    // Создаем элементы для слов
    vocabData.forEach(item => {
        const wordEl = document.createElement('div');
        wordEl.classList.add('vocab-item');
        wordEl.textContent = item.word;
        wordEl.dataset.id = item.id;
        wordEl.onclick = () => handleWordClick(wordEl);
        wordsContainer.appendChild(wordEl);
    });

    // Создаем элементы для определений
    shuffledDefs.forEach(item => {
        const defEl = document.createElement('div');
        defEl.classList.add('vocab-item');
        defEl.textContent = item.def;
        defEl.dataset.id = item.id;
        defEl.onclick = () => handleDefClick(defEl);
        defsContainer.appendChild(defEl);
    });
}

/**
 * Обработка клика по слову
 */
function handleWordClick(element) {
    // Если уже найдено или уже выбрано другое слово, игнорируем или сбрасываем
    if (element.classList.contains('matched')) return;

    // Снимаем выделение с предыдущего слова, если было
    if (selectedWord) selectedWord.classList.remove('selected');
    
    selectedWord = element;
    selectedWord.classList.add('selected');

    checkMatch();
}

/**
 * Обработка клика по определению
 */
function handleDefClick(element) {
    if (element.classList.contains('matched')) return;

    if (selectedDef) selectedDef.classList.remove('selected');

    selectedDef = element;
    selectedDef.classList.add('selected');

    checkMatch();
}

/**
 * Проверяет, совпадают ли выбранные слово и определение
 */
function checkMatch() {
    if (selectedWord && selectedDef) {
        const wordId = selectedWord.dataset.id;
        const defId = selectedDef.dataset.id;

        if (wordId === defId) {
            // СОВПАДЕНИЕ!
            selectedWord.classList.add('matched');
            selectedDef.classList.add('matched');
            
            // Визуальный эффект успеха (можно добавить анимацию в CSS)
            selectedWord.style.backgroundColor = "var(--success-color)";
            selectedWord.style.color = "white";
            selectedDef.style.backgroundColor = "var(--success-color)";
            selectedDef.style.color = "white";

            matchedPairsCount++;
            
            // Сброс выбора
            selectedWord = null;
            selectedDef = null;

                        // Проверка завершения
            if (matchedPairsCount === vocabData.length) {
                // 1. Показываем сообщение об успехе
                const feedbackEl = document.getElementById('vocab-feedback');
                feedbackEl.textContent = "Great job! All words matched.";
                feedbackEl.style.color = "var(--success-color)";

                // 2. Скрываем инструкцию и само задание
                document.getElementById('vocab-instruction').style.display = 'none';
                document.getElementById('vocab-task-box').style.display = 'none';

                // 3. ПОКАЗЫВАЕМ КАРТИНКУ
                const rewardBox = document.getElementById('reward-image-box');
                rewardBox.style.display = 'block'; // Используем block вместо removeClass для надежности

                // 4. Показываем кнопку Next
                document.getElementById('btn-next-vocab').classList.remove('hidden');
                
                console.log("Vocabulary task completed! Image should be visible."); // Для проверки в консоли браузера (F12)
            }
            
        } else {
            // ОШИБКА
            document.getElementById('vocab-feedback').textContent = "Try again! Those don't match.";
            document.getElementById('vocab-feedback').style.color = "var(--error-color)";
            
            // Подсветка ошибки на секунду
            const tempWord = selectedWord;
            const tempDef = selectedDef;
            
            tempWord.style.backgroundColor = "var(--error-color)";
            tempDef.style.backgroundColor = "var(--error-color)";
            tempWord.style.color = "white";
            tempDef.style.color = "white";

            setTimeout(() => {
                tempWord.classList.remove('selected');
                tempDef.classList.remove('selected');
                tempWord.style.backgroundColor = ""; // Возврат к стилю из CSS
                tempDef.style.backgroundColor = "";
                tempWord.style.color = "";
                tempDef.style.color = "";
            }, 800);

            selectedWord = null;
            selectedDef = null;
        }
    }
}

// ВАЖНО: Нужно вызвать инициализацию лексики, когда пользователь переходит на этот экран.
// Добавим вызов в функцию nextScreen или сделаем отдельный слушатель.
// Самый простой способ: модифицируем функцию nextScreen, чтобы она запускала инициализацию нужного экрана.

// --- ОБНОВЛЕННАЯ ФУНКЦИЯ НАВИГАЦИИ (ЗАМЕНИ СТАРУЮ ВЕРСИЮ НА ЭТУ) ---
function nextScreen(screenId) {
    // Скрываем все экраны
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Показываем нужный экран
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        targetScreen.classList.add('active');
        
        // Специфичная логика для каждого экрана при открытии
        if (screenId === 'screen-vocab') {
            initVocabTask(); // Запускаем генерацию карточек
        }
        // В будущем здесь можно добавить инициализацию для других экранов
    }
}
// --- ЛОГИКА ЭКРАНА 4: TRUE/FALSE ---

const tfAnswers = {
    1: true,
    2: true,
    3: false   // ← ВАЖНО: здесь должно быть false!
};

const tfExplanations = {
    1: "Correct! Although they are not 'paid' a salary, they receive $275-$550 for their stay.",
    2: "Correct! Volunteers live on the island for free.",
    3: "Correct! Puffins ARE on the Red List — so saying they are 'not' on it is FALSE."
};

let tfCorrectCount = 0;
const totalTFQuestions = 3;

/**
 * Проверяет ответ True/False
 * @param {number} questionId - ID вопроса (1, 2 или 3)
 * @param {boolean} userAnswer - Ответ пользователя (true или false)
 * @param {HTMLElement} btnElement - Кнопка, на которую нажали
 */
function checkTF(questionId, userAnswer, btnElement) {
    const correctAnswer = tfAnswers[questionId];
    const itemContainer = document.getElementById(`tf-item-${questionId}`);
    const feedbackSpan = itemContainer.querySelector('.tf-feedback');
    const buttons = itemContainer.querySelectorAll('.btn-tf');

    // Блокируем кнопки после выбора, чтобы нельзя было изменить ответ
    buttons.forEach(btn => btn.disabled = true);

    if (userAnswer === correctAnswer) {
        // ПРАВИЛЬНО
        btnElement.classList.add('correct');
        feedbackSpan.textContent = "✅ Correct!";
        feedbackSpan.style.color = "var(--success-color)";
        tfCorrectCount++;
    } else {
        // НЕПРАВИЛЬНО
        btnElement.classList.add('wrong');
        // Подсветим правильную кнопку зеленым, чтобы пользователь знал ответ
        buttons.forEach(btn => {
            // Определяем, какая кнопка была правильной
            // Если правильная True, то первая кнопка (индекс 0) должна быть зеленой
            // Если правильная False, то вторая кнопка (индекс 1) должна быть зеленой
            if ((correctAnswer && btn.textContent === 'True') || (!correctAnswer && btn.textContent === 'False')) {
                btn.classList.add('correct');
            }
        });
        feedbackSpan.textContent = "❌ Incorrect. " + tfExplanations[questionId];
        feedbackSpan.style.color = "var(--error-color)";
    }

    // Проверка завершения всех вопросов
    // Мы проверяем, сколько всего вопросов уже отвечено (независимо от правильности)
    // Но кнопку Next показываем только если ВСЕ ответы верны? 
    // Давай сделаем так: кнопка Next появляется, когда пользователь ответил на все 3 вопроса, 
    // но если есть ошибки, можно добавить кнопку "Try Again" или просто разрешить идти дальше с ошибками.
    // Для учебного квеста лучше требовать 100% правильности.
    
    // Считаем, сколько вопросов уже имеет класс .correct или .wrong у своих кнопок (т.е. отвечено)
    let answeredCount = 0;
    for (let i = 1; i <= 3; i++) {
        const item = document.getElementById(`tf-item-${i}`);
        if (item.querySelector('.btn-tf:disabled')) {
            answeredCount++;
        }
    }

    if (answeredCount === totalTFQuestions) {
        if (tfCorrectCount === totalTFQuestions) {
            document.getElementById('reading-feedback').textContent = "Perfect! You know the facts well.";
            document.getElementById('reading-feedback').style.color = "var(--success-color)";
            document.getElementById('btn-next-reading').classList.remove('hidden');
        } else {
            document.getElementById('reading-feedback').textContent = `You got ${tfCorrectCount} out of ${totalTFQuestions} correct. Please review the text and try again.`;
            document.getElementById('reading-feedback').style.color = "var(--error-color)";
            
            // Кнопка "Try Again" для перезагрузки этого экрана
            const retryBtn = document.createElement('button');
            retryBtn.textContent = "Try Again";
            retryBtn.className = "btn-small";
            retryBtn.style.marginLeft = "10px";
            retryBtn.onclick = () => resetTFTask();
            document.getElementById('reading-feedback').appendChild(retryBtn);
        }
    }
}

/**
 * Сбрасывает задание True/False для повторной попытки
 */
function resetTFTask() {
    tfCorrectCount = 0;
    document.getElementById('reading-feedback').innerHTML = ""; // Очищаем фидбек и кнопку Retry
    
    for (let i = 1; i <= 3; i++) {
        const item = document.getElementById(`tf-item-${i}`);
        const buttons = item.querySelectorAll('.btn-tf');
        const feedbackSpan = item.querySelector('.tf-feedback');
        
        buttons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'wrong');
        });
        feedbackSpan.textContent = "";
    }
}
// --- ЛОГИКА ЭКРАНА 5: КОНСТРУКТОР ВОПРОСОВ ---

// Данные для 5 вопросов (слова + правильный порядок)
const speakingQuestions = [
    {
        targetWord: "remote",
        scrambled: ["was", "it", "difficult", "to", "live", "in", "such", "a", "remote", "place?"],
        correct: ["Was", "it", "difficult", "to", "live", "in", "such", "a", "remote", "place?"]
    },
    {
        targetWord: "monitor",
        scrambled: ["what", "animals", "did", "you", "have", "to", "monitor", "every", "day?"],
        correct: ["What", "animals", "did", "you", "have", "to", "monitor", "every", "day?"]
    },
    {
        targetWord: "population",
        scrambled: ["did", "the", "puffin", "population", "change", "during", "your", "stay?"],
        correct: ["Did", "the", "puffin", "population", "change", "during", "your", "stay?"]
    },
    {
        targetWord: "conservationist",
        scrambled: ["what", "advice", "would", "you", "give", "to", "a", "young", "conservationist?"],
        correct: ["What", "advice", "would", "you", "give", "to", "a", "young", "conservationist?"]
    },
    {
        targetWord: "extinction",
        scrambled: ["are", "you", "afraid", "that", "puffins", "face", "extinction", "in", "the", "future?"],
        correct: ["Are", "you", "afraid", "that", "puffins", "face", "extinction", "in", "the", "future?"]
    }
];

let currentQuestionIndex = 0;
let constructedWords = []; // Текущее собранное предложение
let completedQuestions = []; // Список успешно собранных вопросов

/**
 * Инициализирует первый вопрос при переходе на экран говорения.
 */
function initSpeakingTask() {
    currentQuestionIndex = 0;
    constructedWords = [];
    completedQuestions = [];
    document.getElementById('final-success').classList.add('hidden');
    document.getElementById('question-builder-area').classList.remove('hidden');
    loadQuestion(currentQuestionIndex);
}

/**
 * Загружает текущий вопрос (перемешивает слова, очищает поле)
 */
function loadQuestion(index) {
    const qData = speakingQuestions[index];
    document.getElementById('target-span').textContent = qData.targetWord;
    
    // Очищаем поле сборки
    constructedWords = [];
    updateConstructedSentenceDisplay();
    
    // Перемешиваем слова для отображения
    const shuffled = [...qData.scrambled].sort(() => Math.random() - 0.5);
    renderScrambledWords(shuffled);
    
    document.getElementById('speaking-feedback').textContent = "";
}

/**
 * Отображает перемешанные слова как кнопки
 */
function renderScrambledWords(words) {
    const container = document.getElementById('scrambled-words');
    container.innerHTML = '';
    
    words.forEach(word => {
        const chip = document.createElement('div');
        chip.classList.add('word-chip');
        chip.textContent = word;
        chip.onclick = () => addWordToSentence(word, chip);
        container.appendChild(chip);
    });
}

/**
 * Добавляет слово в собранное предложение
 */
function addWordToSentence(word, chipElement) {
    if (chipElement.classList.contains('used')) return;
    
    constructedWords.push(word);
    chipElement.classList.add('used');
    updateConstructedSentenceDisplay();
}

/**
 * Обновляет отображение собранного предложения
 */
function updateConstructedSentenceDisplay() {
    const slot = document.getElementById('constructed-sentence');
    if (constructedWords.length === 0) {
        slot.innerHTML = '<em>Click words below to build your question...</em>';
    } else {
        slot.innerHTML = constructedWords.map(w => `<span class="word-chip">${w}</span>`).join(' ');
    }
}

/**
 * Сбрасывает текущее предложение (возвращает слова в пул)
 */
function resetCurrentSentence() {
    constructedWords = [];
    updateConstructedSentenceDisplay();
    
    // Восстанавливаем все слова в scrambed контейнере
    const chips = document.querySelectorAll('#scrambled-words .word-chip');
    chips.forEach(chip => chip.classList.remove('used'));
    
    document.getElementById('speaking-feedback').textContent = "";
}

/**
 * Проверяет, правильно ли собрано предложение
 */
function checkCurrentSentence() {
    const qData = speakingQuestions[currentQuestionIndex];
    const userSentence = constructedWords.join(' ');
    const correctSentence = qData.correct.join(' ');
    
    // Нормализуем для сравнения (убираем лишние пробелы, приводим к нижнему регистру)
    const normalize = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
    
    if (normalize(userSentence) === normalize(correctSentence)) {
        // ПРАВИЛЬНО!
        document.getElementById('speaking-feedback').textContent = "✅ Correct! Great question.";
        document.getElementById('speaking-feedback').style.color = "var(--success-color)";
        
        // Сохраняем вопрос в список
        completedQuestions.push(correctSentence);
        
        // Переходим к следующему вопросу или показываем финал
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < speakingQuestions.length) {
                loadQuestion(currentQuestionIndex);
            } else {
                showFinalSuccess();
            }
        }, 1500);
    } else {
        // НЕПРАВИЛЬНО
        document.getElementById('speaking-feedback').textContent = "❌ Not quite. Try again!";
        document.getElementById('speaking-feedback').style.color = "var(--error-color)";
    }
}

/**
 * Показывает финальный экран со всеми собранными вопросами
 */
function showFinalSuccess() {
    document.getElementById('question-builder-area').classList.add('hidden');
    document.getElementById('speaking-feedback').textContent = "";
    
    const finalList = document.getElementById('final-questions-list');
    finalList.innerHTML = '';
    completedQuestions.forEach(q => {
        const li = document.createElement('li');
        li.textContent = q;
        finalList.appendChild(li);
    });
    
    document.getElementById('final-success').classList.remove('hidden');
}

// ВАЖНО: Нужно вызвать инициализацию говорящего задания при переходе на этот экран.
// Модифицируем функцию nextScreen ещё раз:

// --- ОБНОВЛЕННАЯ ФУНКЦИЯ НАВИГАЦИИ (ЗАМЕНИ СТАРУЮ ВЕРСИЮ НА ЭТУ) ---
function nextScreen(screenId) {
    // Скрываем все экраны
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Показываем нужный экран
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        targetScreen.classList.add('active');
        
        // Специфичная логика для каждого экрана при открытии
        if (screenId === 'screen-vocab') {
            initVocabTask();
        } else if (screenId === 'screen-speaking') {
            initSpeakingTask(); // ← ДОБАВЛЕНО!
        }
    }
}
function toggleArticle(buttonElement) {
    // Находим блок-обёртку, в котором лежит нажатая кнопка
    const refBlock = buttonElement.closest('.reference-block');
    // Внутри этого блока находим текст статьи
    const content = refBlock.querySelector('.article-content');
    // Переключаем видимость
    content.classList.toggle('hidden');
}