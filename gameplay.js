let gambarDoro = document.querySelector("#gambarDoro");
let gambarEndmin = document.querySelector("#gambarEndmin");
let bgScorePemain1 = document.querySelector("#bgScorePemain1");
let bgScorePemain2 = document.querySelector("#bgScorePemain2");
let bgTimer = document.querySelector("#bgTimer");
let textTimer = document.querySelector("#textTimer");
let textScorePemain1 = document.querySelector("#textScorePemain1");
let textScorePemain2 = document.querySelector("#textScorePemain2");

let bgPemenang1 = "bg-green-500";
let bgPemenang2 = "bg-yellow-500";

let timerGame = 60;
let scorePemain1 = 0;
let scorePemain2 = 0;
let isGameActive = true;

let waktuBerkurang = () => {
  if (timerGame > 0) {
    timerGame -= 1;
    textTimer.innerText = timerGame;
  } else {
    isGameActive = false;
    clearInterval(waktuGameBerjalan);

    if (scorePemain1 > scorePemain2) {
      bgScorePemain1.classList.add(bgPemenang1);
    } else {
      bgScorePemain2.classList.add(bgPemenang2);
    }
  }
};

let waktuGameBerjalan = setInterval(waktuBerkurang, 1000);

document.addEventListener("keydown", (event) => {
  if (!isGameActive) {
    return;
  }

  if (event.key === "Shift" && event.location === 1) {
    scorePemain1 += 1;
    textScorePemain1.innerText = scorePemain1;
    gambarDoro.src = "/gambar/Doro-lompat2-removebg-preview.png";
  }
});

document.addEventListener("keydown", (event) => {
  if (!isGameActive) {
    return;
  }

  if (event.key === "Shift" && event.location === 2) {
    scorePemain2 += 1;
    textScorePemain2.innerText = scorePemain2;
    gambarEndmin.src = "/gambar/Endmin-lomlpat2-removebg-preview.png";
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "Shift" && event.location === 1) {
    gambarDoro.src = "/gambar/Doro-lompat1-removebg-preview.png";
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "Shift" && event.location === 2) {
    gambarEndmin.src = "/gambar/Endmin-lompat1-removebg-preview.png";
  }
});
