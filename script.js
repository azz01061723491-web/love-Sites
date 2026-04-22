let noBtn = document.getElementById("no");
let yesBtn = document.getElementById("yes");
let sound = document.getElementById("sound");

let phrases = [
  "قولي لا 😢",
  "بجد بجد قولي لا 🙄",
  "لا لا لا لا 😭",
  "بجد يعني؟ 😳",
  "لا أكيد هزعل 😭",
  "حرام عليكي 😭💔",
  "طيب فكري تاني 😔",
  "آخر فرصة 😢"
];

let count = 0;

// زرار NO بيهرب ويغير كلامه
noBtn.addEventListener("mouseover", function() {

  // تشغيل الصوت
  sound.currentTime = 0;
  sound.play();

  // تغيير الكلام
  noBtn.innerText = phrases[count % phrases.length];
  count++;

  // حركة عشوائية
  let x = Math.random() * (window.innerWidth - 100);
  let y = Math.random() * (window.innerHeight - 100);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// لما تضغط YES
yesBtn.addEventListener("click", function() {
  document.body.innerHTML = `
    <h1 style="margin-top:200px;">كنت عارف 😍❤️</h1>
    <h2>بحبك جدًا 💖</h2>
  `;
});