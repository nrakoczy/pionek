const kostki = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const przyciskKostka = document.querySelector("#rzuc-kostka");
const wynikKostki = document.querySelector("#wynik-kostki");

przyciskKostka.addEventListener("click", function () {
  const los1 = Math.floor(Math.random() * 6);
  const los2 = Math.floor(Math.random() * 6);

  const oczka1 = los1 + 1;
  const oczka2 = los2 + 1;
  const suma = oczka1 + oczka2;

  let opis = `- suma oczek: ${suma}`;
  if (oczka1 === 6 && oczka2 === 6) {
    opis += " - Dublet!";
  }

  wynikKostki.innerHTML = `<span class="symbole-kostek">${kostki[los1]} ${kostki[los2]}</span> <span class="opis-kostki">${opis}</span>`;
});
