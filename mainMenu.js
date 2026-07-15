let bgPemenang1 = document.querySelector("#bgPemenang1");
let bgPemenang2 = document.querySelector("#bgPemenang2");

let textPemenang1 = document.querySelector("#textPemenang1");
let textPemenang2 = document.querySelector("#textPemenang2");

let warnaBgPemenang1 = "bg-pink-500";
let warnaBgPemenang2 = "bg-cyan-500";

let namaPemenang = ["aydin", "alif"];

if (namaPemenang[0] !== "Rahasia") {
  textPemenang1.innerText = namaPemenang[0];
  bgPemenang1.classList.add(warnaBgPemenang1);
}

if (namaPemenang[1] !== "Rahasia") {
  textPemenang2.innerText = namaPemenang[1];
  bgPemenang2.classList.add(warnaBgPemenang2);
}
