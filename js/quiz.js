const odpowiedzi = document.querySelectorAll(".odpowiedz");
const komunikat = document.querySelector("#komunikat-quizu");

let proby = 0;

for (const przycisk of odpowiedzi) {
  przycisk.addEventListener("click", function () {
    proby += 1;

    if (przycisk.dataset.poprawna === "tak") {
      komunikat.textContent = `Brawo! Dobra odpowiedź za ${proby}. razem.`;

      for (const p of odpowiedzi) {
        p.disabled = true;
      }
    } else {
      komunikat.textContent = "Niestety nie. Spróbuj jeszcze raz.";
    }
  });
}
