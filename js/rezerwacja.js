// Pionek: sprawdzanie formularza rezerwacji przed wysłaniem

const formularz = document.querySelector("#formularz-rezerwacji");
const poleData = document.querySelector("#data");
const poleGodzina = document.querySelector("#godzina");
const poleGra = document.querySelector("#gra");
const potwierdzenie = document.querySelector("#potwierdzenie");

// dzisiejsza data w zapisie pola date, np. "2026-11-06"
function dzisiaj() {
  const d = new Date();
  const miesiac = String(d.getMonth() + 1).padStart(2, "0");
  const dzien = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${miesiac}-${dzien}`;
}

// "2026-11-07" -> "7.11.2026"
function dataPoPolsku(tekst) {
  const czesci = tekst.split("-");
  return `${Number(czesci[2])}.${Number(czesci[1])}.${czesci[0]}`;
}

// pokazuje komunikat pod polem albo go czyści (pusty tekst)
function ustawBlad(pole, komunikat) {
  const miejsce = document.querySelector(`#blad-${pole.id}`);
  miejsce.textContent = komunikat;
  if (komunikat === "") {
    pole.removeAttribute("aria-invalid");
  } else {
    pole.setAttribute("aria-invalid", "true");
  }
}

// w kalendarzu nie da się wybrać dnia z przeszłości
poleData.min = dzisiaj();

// lista gier powstaje z tych samych danych co katalog (dane.js)
for (const gra of gry) {
  const opcja = document.createElement("option");
  opcja.value = gra.nazwa;
  opcja.textContent = `${gra.nazwa} (${gra.minGraczy}-${gra.maxGraczy} os.)`;
  poleGra.append(opcja);
}

formularz.addEventListener("submit", function (zdarzenie) {
  // bez serwera nie ma dokąd wysłać danych: zatrzymujemy wysyłanie
  zdarzenie.preventDefault();
  potwierdzenie.textContent = "";
  let poprawny = true;

  // 1. data nie może być w przeszłości
  if (poleData.value < dzisiaj()) {
    ustawBlad(poleData, "Wybierz dzisiejszą lub późniejszą datę.");
    poprawny = false;
  } else {
    ustawBlad(poleData, "");
  }

  // 2. o tej godzinie Pionek musi być otwarty
  const dzien = new Date(`${poleData.value}T12:00`).getDay();
  const godzina = Number(poleGodzina.value.split(":")[0]);
  if (!czyOtwarte(dzien, godzina)) {
    ustawBlad(
      poleGodzina,
      "O tej godzinie Pionek jest zamknięty. Sprawdź godziny otwarcia.",
    );
    poprawny = false;
  } else {
    ustawBlad(poleGodzina, "");
  }

  // 3. gra (jeśli wybrana) musi pasować do liczby osób
  const osoby = Number(document.querySelector("#osoby").value);
  const wybranaGra = gry.find(function (g) {
    return g.nazwa === poleGra.value;
  });

  if (
    wybranaGra &&
    (osoby < wybranaGra.minGraczy || osoby > wybranaGra.maxGraczy)
  ) {
    ustawBlad(
      poleGra,
      `${wybranaGra.nazwa} jest dla ${wybranaGra.minGraczy}-${wybranaGra.maxGraczy} osób. Wybierz inną grę albo zmień liczbę osób.`,
    );
    poprawny = false;
  } else {
    ustawBlad(poleGra, "");
  }

  if (!poprawny) {
    return;
  }

  const imie = document.querySelector("#imie").value.trim();
  const email = document.querySelector("#email").value;
  const slowo = osoby === 1 ? "osoby" : "osób";

  let tekst = `Dziękujemy, ${imie}! Rezerwacja na ${dataPoPolsku(poleData.value)}, godz. ${poleGodzina.value}, dla ${osoby} ${slowo} została przyjęta. Potwierdzenie wyślemy na ${email}.`;

  if (wybranaGra) {
    tekst += ` Przygotujemy dla Was grę ${wybranaGra.nazwa}.`;
  }

  potwierdzenie.textContent = tekst;
  formularz.reset();
});
