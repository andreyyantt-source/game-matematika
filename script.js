// Inisialisasi Variabel
let currentPositionIndex = 0; // Dimulai di batu index 0
let score = 0;
let level = 1;
let currentAnswer = 0;

// Posisi kiri (left) batu dalam % (sesuai HTML)
const stonePositions = [10, 25, 40, 55, 70, 85]; 

// Elemen DOM
const frog = document.getElementById('frog');
const questionText = document.getElementById('question-text');
const inputJawaban = document.getElementById('user-answer');
const feedbackMsg = document.getElementById('feedback-msg');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');

// Daftar Operasi
const operations = ['+', '-', '*', '/'];

// Mulai Game
generateQuestion();

// Fungsi Mengacak Soal
function generateQuestion() {
    // Reset input
    inputJawaban.value = '';
    inputJawaban.focus();

    // Tentukan level kesulitan berdasarkan skor
    let num1, num2, op;

    if (score < 5) {
        // Level 1: Penjumlahan & Pengurangan kecil
        num1 = Math.floor(Math.random() * 10);
        num2 = Math.floor(Math.random() * 10);
        op = Math.random() > 0.5 ? '+' : '-';
    } else if (score < 15) {
        // Level 2: Perkalian & Penjumlahan
        num1 = Math.floor(Math.random() * 10);
        num2 = Math.floor(Math.random() * 10);
        op = Math.random() > 0.5 ? '*' : '+';
    } else {
        // Level 3: Semua operasi
        op = operations[Math.floor(Math.random() * operations.length)];
        if (op === '/') {
            // Khusus pembagian harus hasil bulat
            num2 = Math.floor(Math.random() * 5) + 1; // Pembagi 1-5
            currentAnswer = Math.floor(Math.random() * 5) + 1; // Hasil 1-5
            num1 = num2 * currentAnswer; // Jadi num1 / num2 = num3
        } else if (op === '*') {
            num1 = Math.floor(Math.random() * 9) + 1;
            num2 = Math.floor(Math.random() * 9) + 1;
        } else {
            num1 = Math.floor(Math.random() * 20);
            num2 = Math.floor(Math.random() * 20);
        }
    }

    // Hitung Jawaban Benar
    if (op === '+') currentAnswer = num1 + num2;
    else if (op === '-') currentAnswer = num1 - num2;
    else if (op === '*') currentAnswer = num1 * num2;
    else if (op === '/') currentAnswer = currentAnswer; // Sudah dihitung di blok pembagian

    // Tampilkan soal
    questionText.innerText = `${num1} ${op} ${num2} = ?`;
}

// Fungsi Cek Jawaban
function checkAnswer() {
    let userAns = parseInt(inputJawaban.value);

    if (userAns === currentAnswer) {
        // Jawaban Benar
        feedbackMsg.style.color = 'green';
        feedbackMsg.innerText = "Benar! Lompat!";
        
        // Tambahkan skor
        score++;
        scoreDisplay.innerText = score;
        
        // Pindah Kodok
        moveFrog();
    } else {
        // Jawaban Salah
        feedbackMsg.style.color = 'red';
        feedbackMsg.innerText = "Salah! Coba lagi.";
        
        // Animasi shake (opsional)
        frog.style.transform = "translateX(-5px)";
        setTimeout(() => frog.style.transform = "scaleX(-1)", 100);
    }
}

// Fungsi Gerakkan Kodok
function moveFrog() {
    currentPositionIndex++;

    // Cek apakah sudah Finish
    if (currentPositionIndex >= stonePositions.length) {
        alert("Selamat! Anda Menang! \nSkor Akhir: " + score);
        resetGame();
        return;
    }

    // Gerakkan frog ke posisi batu berikutnya
    let newLeft = stonePositions[currentPositionIndex];
    
    // CSS Transition akan menangani gerakannya secara halus
    frog.style.left = newLeft + '%';
    
    // Delay sebentar sebelum muncul soal baru
    setTimeout(() => {
        generateQuestion();
        feedbackMsg.innerText = "";
    }, 600);
}

// Fungsi Reset Game
function resetGame() {
    currentPositionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    frog.style.left = stonePositions[0] + '%';
    generateQuestion();
    feedbackMsg.innerText = "Mulai lagi!";
}

// Fitur: Tekan Enter untuk submit
inputJawaban.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
});