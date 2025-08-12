document.addEventListener('DOMContentLoaded', () => {
    // جلب العناصر من صفحة HTML
    const playerForm = document.getElementById('player-form');
    const startScreen = document.getElementById('start-screen');
    const gameScene = document.getElementById('game-scene');
    const gateScene = document.getElementById('gate-scene');
    const gateOptionsContainer = document.querySelector('.gate-options');
    const gateFeedbackElement = document.getElementById('gate-feedback');
    const welcomeModal = document.getElementById('welcome-modal');
    const welcomeMessage = document.getElementById('welcome-message');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const playerStats = document.getElementById('player-stats');
    const playerNameSpan = document.getElementById('player-name');
    const playerScoreSpan = document.getElementById('player-score');
    const transitionScreen = document.getElementById('transition-screen-gate-library');
    const goToLibraryBtn = document.getElementById('go-to-library-btn');
    const libraryScene = document.getElementById('library-scene');
    const libraryQuiz1 = document.getElementById('library-quiz-1');
    const libraryOptions1 = document.querySelector('.library-options-1');
    const libraryFeedback1 = document.getElementById('library-feedback-1');
    const libraryQuiz2 = document.getElementById('library-quiz-2');
    const libraryOptions2 = document.querySelector('.library-options-2');
    const libraryFeedback2 = document.getElementById('library-feedback-2');
    const libraryQuiz3 = document.getElementById('library-quiz-3');
    const libraryOptions3 = document.querySelector('.library-options-3');
    const libraryFeedback3 = document.getElementById('library-feedback-3');
    const libraryQuiz4 = document.getElementById('library-quiz-4');
    const libraryOptions4 = document.querySelector('.library-options-4');
    const libraryFeedback4 = document.getElementById('library-feedback-4');


    let playerPoints = 0;
    let playerName = '';
    let hasAnsweredGateQuestion = false;
    let hasAnsweredLibraryQuestion1 = false;
    let hasAnsweredLibraryQuestion2 = false;
    let hasAnsweredLibraryQuestion3 = false;
    let hasAnsweredLibraryQuestion4 = false;

    playerForm.addEventListener('submit', (event) => {
        event.preventDefault();

        playerName = document.getElementById('name').value.trim();
        const playerPhone = document.getElementById('phone').value.trim();
        const tawjihiYear = document.getElementById('tawjihi-year').value.trim();

        if (playerName === '' || playerPhone === '' || tawjihiYear === '') {
            alert('الرجاء تعبئة جميع الحقول لبدء الرحلة!');
            return;
        }

        welcomeMessage.textContent = `أهلاً بك يا ${playerName}!`;
        welcomeModal.classList.remove('hidden');

        closeModalBtn.addEventListener('click', () => {
            welcomeModal.classList.add('hidden');
            startScreen.classList.add('hidden');
            gameScene.classList.remove('hidden');
            playerStats.style.display = 'block';
            playerNameSpan.textContent = `اللاعب: ${playerName}`;
            playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;
            
            gateScene.classList.remove('hidden');
        }, { once: true });
    });

    // معالج حدث الإجابة على سؤال الحارس
    gateOptionsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && !hasAnsweredGateQuestion) {
            hasAnsweredGateQuestion = true;
            const selectedAnswer = e.target.dataset.answer;
            const correctAnswer = '1978';

            if (selectedAnswer === correctAnswer) {
                playerPoints += 1;
                playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;

                gateFeedbackElement.classList.add('correct');
                gateFeedbackElement.classList.remove('incorrect');
                gateFeedbackElement.textContent = 'رائع! لقد حصلت على 1 جنيه فلسطيني. خطوة ذكية نحو الإسلامية، هيا بنا!';
                gateFeedbackElement.style.display = 'block';
                e.target.style.backgroundColor = '#28a745';
                e.target.style.color = '#fff';

                setTimeout(() => {
                    gateScene.classList.add('hidden');
                    transitionScreen.classList.remove('hidden');
                }, 1500);
            } else {
                gateFeedbackElement.classList.add('incorrect');
                gateFeedbackElement.classList.remove('correct');
                gateFeedbackElement.textContent = 'حاول مرة أخرى!';
                gateFeedbackElement.style.display = 'block';
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = '#fff';
                hasAnsweredGateQuestion = false;
            }
        }
    });

    // معالج حدث الانتقال إلى المكتبة
    goToLibraryBtn.addEventListener('click', () => {
        transitionScreen.classList.add('hidden');
        libraryScene.classList.remove('hidden');
        libraryQuiz1.classList.remove('hidden');
    });
    
    // معالج حدث الإجابة على السؤال الأول في المكتبة
    libraryOptions1.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && !hasAnsweredLibraryQuestion1) {
            hasAnsweredLibraryQuestion1 = true;
            const selectedAnswer = e.target.dataset.answer;
            const correctAnswer = '100';

            if (selectedAnswer === correctAnswer) {
                playerPoints += 1;
                playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;

                libraryFeedback1.classList.add('correct');
                libraryFeedback1.classList.remove('incorrect');
                libraryFeedback1.textContent = 'إجابة صحيحة! حصلت على جنيه آخر. لننتقل إلى التحدي التالي في المكتبة.';
                libraryFeedback1.style.display = 'block';
                e.target.style.backgroundColor = '#28a745';
                e.target.style.color = '#fff';

                setTimeout(() => {
                  libraryQuiz1.classList.add('hidden');
                  libraryQuiz2.classList.remove('hidden');
                }, 1500);
            } else {
                libraryFeedback1.classList.add('incorrect');
                libraryFeedback1.classList.remove('correct');
                libraryFeedback1.textContent = 'حاول مرة أخرى!';
                libraryFeedback1.style.display = 'block';
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = '#fff';
                hasAnsweredLibraryQuestion1 = false;
            }
        }
    });
    
    // معالج حدث الإجابة على السؤال الثاني في المكتبة
    libraryOptions2.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && !hasAnsweredLibraryQuestion2) {
            hasAnsweredLibraryQuestion2 = true;
            const selectedAnswer = e.target.dataset.answer;
            const correctAnswer = 'yes-quiet-rooms';

            if (selectedAnswer === correctAnswer) {
                playerPoints += 1;
                playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;

                libraryFeedback2.classList.add('correct');
                libraryFeedback2.classList.remove('incorrect');
                libraryFeedback2.textContent = 'إجابة رائعة! لقد حصلت على جنيه آخر. لننتقل للتحدي الأخير.';
                libraryFeedback2.style.display = 'block';
                e.target.style.backgroundColor = '#28a745';
                e.target.style.color = '#fff';

                setTimeout(() => {
                    libraryQuiz2.classList.add('hidden');
                    libraryQuiz3.classList.remove('hidden');
                }, 1500);

            } else {
                libraryFeedback2.classList.add('incorrect');
                libraryFeedback2.classList.remove('correct');
                libraryFeedback2.textContent = 'حاول مرة أخرى!';
                libraryFeedback2.style.display = 'block';
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = '#fff';
                hasAnsweredLibraryQuestion2 = false;
            }
        }
    });

    // معالج حدث الإجابة على السؤال الثالث في المكتبة
    libraryOptions3.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && !hasAnsweredLibraryQuestion3) {
            hasAnsweredLibraryQuestion3 = true;
            const selectedAnswer = e.target.dataset.answer;
            const correctAnswer = 'provide-resources';

            if (selectedAnswer === correctAnswer) {
                playerPoints += 1;
                playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;

                libraryFeedback3.classList.add('correct');
                libraryFeedback3.classList.remove('incorrect');
                libraryFeedback3.textContent = 'أحسنت! هذه إجابة صحيحة. لقد حصلت على جنيه آخر. لننتقل للسؤال الأخير.';
                libraryFeedback3.style.display = 'block';
                e.target.style.backgroundColor = '#28a745';
                e.target.style.color = '#fff';

                setTimeout(() => {
                    libraryQuiz3.classList.add('hidden');
                    libraryQuiz4.classList.remove('hidden');
                }, 1500);

            } else {
                libraryFeedback3.classList.add('incorrect');
                libraryFeedback3.classList.remove('correct');
                libraryFeedback3.textContent = 'حاول مرة أخرى!';
                libraryFeedback3.style.display = 'block';
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = '#fff';
                hasAnsweredLibraryQuestion3 = false;
            }
        }
    });

    // معالج حدث الإجابة على السؤال الرابع في المكتبة
    libraryOptions4.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && !hasAnsweredLibraryQuestion4) {
            hasAnsweredLibraryQuestion4 = true;
            const selectedAnswer = e.target.dataset.answer;
            const correctAnswer = 'yes-ebooks';

            if (selectedAnswer === correctAnswer) {
                playerPoints += 1;
                playerScoreSpan.textContent = `الجنيهات: ${playerPoints}`;

                libraryFeedback4.classList.add('correct');
                libraryFeedback4.classList.remove('incorrect');
                libraryFeedback4.textContent = 'إجابة ممتازة! لقد حصلت على جنيه آخر.';
                libraryFeedback4.style.display = 'block';
                e.target.style.backgroundColor = '#28a745';
                e.target.style.color = '#fff';

                setTimeout(() => {
                    alert('تهانينا! لقد أكملت جميع تحديات المكتبة بنجاح.');
                    // هنا ننتقل إلى المرحلة التالية
                }, 3000);

            } else {
                libraryFeedback4.classList.add('incorrect');
                libraryFeedback4.classList.remove('correct');
                libraryFeedback4.textContent = 'حاول مرة أخرى!';
                libraryFeedback4.style.display = 'block';
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.color = '#fff';
                hasAnsweredLibraryQuestion4 = false;
            }
        }
    });
});