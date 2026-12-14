// Pionek: strona główna, czyli losowanie gry i informacja o otwarciu
// console.log("Pionek: JavaScript działa!");
// 1. Losowanie gry na wieczór
const gry = [
  "Carcassonne",
  "Dixit",
  "Tajniacy",
  "Splendor",
  "Pandemia",
  "Dobble",
  "Murdle",
];
const przyciskLosuj = document.querySelector("#losuj");
const wynikLosowania = document.querySelector("#wylosowana");
let poprzedniaGra = "";

function losujGre() {
  const numer = Math.floor(Math.random() * gry.length);
  return gry[numer];
}

przyciskLosuj.addEventListener("click", function () {
  let gra = losujGre();
  while (gra === poprzedniaGra) {
    gra = losujGre();
  }
  poprzedniaGra = gra;
  wynikLosowania.textContent = `Dziś gracie w: ${gra}!`;
});

// 2. Czy Pionek jest teraz otwarty?


const teraz = new Date();
const statusOtwarcia = document.querySelector("#status-otwarcia");

if (czyOtwarte(teraz.getDay(), teraz.getHours())) {
  statusOtwarcia.textContent = "Teraz jest otwarte. Zapraszamy!";
  statusOtwarcia.classList.add("otwarte");
} else {
  statusOtwarcia.textContent =
    "Teraz jest zamknięte. Sprawdź godziny otwarcia poniżej.";
  statusOtwarcia.classList.add("zamkniete");
}

