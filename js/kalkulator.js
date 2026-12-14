function cenaOdOsoby(godziny, weekend, student) {
  let cena = 0;

  if (godziny >= 1) {
    cena += weekend ? 12 : 10;
  }
  if (godziny >= 2) {
    cena += weekend ? 6 : 5;
  }
  if (godziny >= 3) {
    cena += weekend ? 6 : 5;
  }

  if (student && !weekend) {
    cena = cena * 0.8;
  }

  return cena;
}

const przyciskOblicz = document.querySelector("#oblicz");
const wynikElement = document.querySelector("#wynik-kalkulatora");

przyciskOblicz.addEventListener("click", function () {
  const osoby = Number(document.querySelector("#osoby").value);
  const godziny = Number(document.querySelector("#godziny").value);
  const weekend = document.querySelector("#dzien").value === "weekend";
  const student = document.querySelector("#student").checked;

  if (osoby < 1 || godziny < 1) {
    wynikElement.textContent = "Podaj co najmniej 1 osobę i 1 godzinę.";
    return;
  }

  const zaOsobe = cenaOdOsoby(godziny, weekend, student);
  const razem = zaOsobe * osoby;

  wynikElement.textContent = `Za stolik zapłacicie ${razem} zł (${zaOsobe} zł od osoby).`;
});
