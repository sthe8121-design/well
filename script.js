let currentSlide = 1;
const totalSlides = 10;

function showSlide(index) {
    if (index < 1) index = 1;
    if (index > totalSlides) index = totalSlides;

    currentSlide = index;
    document.querySelectorAll('.slide').forEach((slide, i) => {
        slide.classList.toggle('active', (i + 1) === currentSlide);
    });

    document.getElementById('slide-num').innerText = `${currentSlide} / ${totalSlides}`;
    window.scrollTo(0, 0);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function selectOption(btn, slideNum) {
    const parent = document.getElementById(`quiz-options-${slideNum}`);
    parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    
    const feedback = document.getElementById(`feedback-${slideNum}`);
    if (feedback) {
        feedback.innerHTML = "<p class='feedback-good'>✅ Jawaban berhasil tersimpan!</p>";
    }
}

function checkAnswer(btn, isCorrect, slideNum) {
    selectOption(btn, slideNum);
    const feedback = document.getElementById(`feedback-${slideNum}`);
    if (isCorrect) {
        feedback.innerHTML = "<p class='feedback-good'>🎉 Tepat sekali! Menyapa guru adalah contoh Norma Kesopanan.</p>";
    } else {
        feedback.innerHTML = "<p class='feedback-retry'>❌ Kurang tepat, coba lagi ya!</p>";
    }
}

function selectReflection(card) {
    document.querySelectorAll('.reflection-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
}

// Slide 7: match each behaviour with its effect
let matchPick = null;

function pickMatch(btn) {
    const feedback = document.getElementById('feedback-7');
    const clearPick = () => {
        if (matchPick) {
            matchPick.classList.remove('selected');
            matchPick.setAttribute('aria-pressed', 'false');
        }
        matchPick = null;
    };

    if (btn === matchPick) {
        clearPick();
        return;
    }

    // First choice, or a different choice from the same group
    if (!matchPick || matchPick.dataset.side === btn.dataset.side) {
        clearPick();
        matchPick = btn;
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
        feedback.innerHTML = '';
        return;
    }

    const first = matchPick;
    clearPick();
    if (first.dataset.pair !== btn.dataset.pair) {
        feedback.innerHTML = "<p class='feedback-retry'>❌ Belum cocok, coba lagi ya!</p>";
        return;
    }

    const number = document.querySelectorAll('#match-game .matched').length / 2 + 1;
    [first, btn].forEach(item => {
        item.classList.add('matched');
        item.dataset.number = number;
        item.disabled = true;
    });
    feedback.innerHTML = number === 3
        ? "<p class='feedback-good'>🎉 Hebat! Semua pasangan sudah tepat.</p>"
        : "<p class='feedback-good'>✅ Tepat! Lanjutkan ke pasangan berikutnya.</p>";
}

// Slide 10: finish, then offer to start again
let finished = false;

function finishLesson() {
    if (finished) {
        resetLesson();
        return;
    }
    finished = true;
    document.getElementById('finish-note').innerText = 'Pembelajaran selesai. Kamu boleh menutup halaman ini.';
    document.getElementById('btn-finish').innerText = 'ULANGI DARI AWAL';
}

function resetLesson() {
    finished = false;
    matchPick = null;
    document.getElementById('finish-note').innerText = '';
    document.getElementById('btn-finish').innerText = 'SELESAI';
    document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.feedback').forEach(el => { el.innerHTML = ''; });
    document.querySelectorAll('#match-game .match-item').forEach(el => {
        el.classList.remove('matched');
        el.disabled = false;
        el.setAttribute('aria-pressed', 'false');
        delete el.dataset.number;
    });
    showSlide(1);
}

// Keyboard arrow key navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});
