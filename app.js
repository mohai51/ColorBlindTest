// ১৮টি টেস্ট প্লেটের কনফিগারেশন
const ishiharaPlates = [
  // 1. Control Plates (সবাই সঠিকভাবে দেখার কথা)
  { id: 1, image: "control-1.png", correctAnswer: "12", category: "control" },
  { id: 2, image: "control-2.png", correctAnswer: "45", category: "control" },

  // 2. Red-Green Test Plates
  { id: 3, image: "rg-1.png", correctAnswer: "8", category: "red-green" },
  { id: 4, image: "rg-2.png", correctAnswer: "6", category: "red-green" },
  { id: 5, image: "rg-3.png", correctAnswer: "29", category: "red-green" },
  { id: 6, image: "rg-4.png", correctAnswer: "57", category: "red-green" },
  { id: 7, image: "rg-5.png", correctAnswer: "5", category: "red-green" },
  { id: 8, image: "rg-6.png", correctAnswer: "3", category: "red-green" },
  { id: 9, image: "rg-7.png", correctAnswer: "15", category: "red-green" },
  { id: 10, image: "rg-8.png", correctAnswer: "97", category: "red-green" },

  // 3. Blue-Yellow Test Plates (HRR / Tritan Plates)
  { id: 11, image: "by-1.png", correctAnswer: "56", category: "blue-yellow" },
  { id: 12, image: "by-2.png", correctAnswer: "3", category: "blue-yellow" },
  { id: 13, image: "by-3.png", correctAnswer: "18", category: "blue-yellow" },
  { id: 14, image: "by-4.png", correctAnswer: "7", category: "blue-yellow" },
  { id: 15, image: "by-5.png", correctAnswer: "42", category: "blue-yellow" },
  { id: 16, image: "by-6.png", correctAnswer: "9", category: "blue-yellow" },

  // 4. Hidden Plates (শুধুমাত্র কালার ব্লাইন্ডরা দেখতে পাবে, সাধারণ ইউজার কিছু দেখবে না)
  { id: 17, image: "hidden-1.png", correctAnswer: "nothing", category: "hidden" },
  { id: 18, image: "hidden-2.png", correctAnswer: "nothing", category: "hidden" }
];

let currentIndex = 0;
let scores = {
  control: 0,
  redGreen: 0,
  blueYellow: 0,
  hiddenCount: 0
};

// Enter key press event
document.getElementById('user-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    submitAnswer();
  }
});

function startTest() {
  currentIndex = 0;
  scores = { control: 0, redGreen: 0, blueYellow: 0, hiddenCount: 0 };
  
  switchScreen('test-screen');
  loadPlate();
}

function loadPlate() {
  const currentPlate = ishiharaPlates[currentIndex];
  const total = ishiharaPlates.length;
  const progressPercent = Math.round(((currentIndex) / total) * 100);
  
  document.getElementById('progress-text').innerText = `প্লেট ${currentIndex + 1} / ${total}`;
  document.getElementById('progress-percent').innerText = `${progressPercent}%`;
  document.getElementById('progress-bar-fill').style.width = `${progressPercent}%`;

  document.getElementById('plate-image').src = currentPlate.image;
  document.getElementById('user-input').value = "";
  document.getElementById('user-input').focus();
}

function submitAnswer() {
  const inputVal = document.getElementById('user-input').value.trim();
  if (inputVal === "") {
    alert("একটি সংখ্যা লিখুন অথবা 'কিছুই দেখা যাচ্ছে না' বাটনে চাপ দিন।");
    return;
  }
  handleAnswer(inputVal);
}

function handleAnswer(answer) {
  const currentPlate = ishiharaPlates[currentIndex];

  // Scoring logic based on category
  if (currentPlate.category === "control" && answer === currentPlate.correctAnswer) {
    scores.control++;
  } else if (currentPlate.category === "red-green" && answer === currentPlate.correctAnswer) {
    scores.redGreen++;
  } else if (currentPlate.category === "blue-yellow" && answer === currentPlate.correctAnswer) {
    scores.blueYellow++;
  } else if (currentPlate.category === "hidden" && answer !== "nothing") {
    scores.hiddenCount++; // যদি হিডেন প্লেটে কোনো সংখ্যা দেখে ফেলে
  }

  currentIndex++;

  if (currentIndex < ishiharaPlates.length) {
    loadPlate();
  } else {
    showDiagnosticResult();
  }
}

function showDiagnosticResult() {
  switchScreen('result-screen');

  document.getElementById('control-score').innerText = `${scores.control}/2`;
  document.getElementById('rg-score').innerText = `${scores.redGreen}/8`;
  document.getElementById('by-score').innerText = `${scores.blueYellow}/6`;

  const title = document.getElementById('result-title');
  const desc = document.getElementById('result-description');
  const badge = document.getElementById('result-badge');

  // Diagnostic Algorithm
  
  // ১. Total Color Blindness Check
  if (scores.control === 0 || (scores.redGreen === 0 && scores.blueYellow === 0)) {
    setBadge(badge, "#fee2e2", "#991b1b");
    title.innerText = "Total Color Blind";
    desc.innerText = "আপনার চোখে কোনো রঙ চিহ্নিত করার কোষ সক্রিয় নেই (Monochromacy / Achromatopsia)। আপনি সবকিছু সাদা-কালো বা ধূসর দেখছেন।";
  }
  // ২. Red-Green Color Blindness Check
  else if (scores.redGreen <= 4 && scores.blueYellow >= 4) {
    setBadge(badge, "#ffedd5", "#c2410c");
    title.innerText = "Red-Green Color Blind";
    desc.innerText = "আপনার চোখে লাল এবং সবুজ রঙের পার্থক্য চিহ্নিত করতে সমস্যা রয়েছে (Protanopia / Deuteranopia)।";
  }
  // ৩. Blue-Yellow Color Blindness Check
  else if (scores.blueYellow <= 3 && scores.redGreen >= 5) {
    setBadge(badge, "#fef3c7", "#b45309");
    title.innerText = "Blue-Yellow Color Blind";
    desc.innerText = "আপনার চোখে নীল এবং হলুদ রঙ চিনতে সমস্যা রয়েছে (Tritanopia / Tritanomaly)।";
  }
  // ৪. No Problem (Normal Vision)
  else if (scores.redGreen >= 6 && scores.blueYellow >= 5 && scores.control >= 1) {
    setBadge(badge, "#dcfce7", "#15803d");
    title.innerText = "No Problem (Normal Color Vision)";
    desc.innerText = "অভিনন্দন! আপনার রঙ চেনার দৃষ্টিশক্তি সম্পূর্ণ স্বাভাবিক এবং নির্ভুল।";
  }
  // ৫. Inconclusive Result
  else {
    setBadge(badge, "#f3e8ff", "#6b21a8");
    title.innerText = "Inconclusive Result";
    desc.innerText = "আপনার ফলাফলে কিছু অস্পষ্টতা রয়েছে। সুনির্দিষ্ট ডায়াগনোসিসের জন্য একজন চক্ষু বিশেষজ্ঞ বা Ophthalmologist-এর শরণাপন্ন হন।";
  }
}

function setBadge(element, bgColor, textColor) {
  element.style.backgroundColor = bgColor;
  element.style.color = textColor;
}

function restartTest() {
  switchScreen('welcome-screen');
}

function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}