// Pionek: katalog gier tworzony z danych (dane.js), filtry, sortowanie i localStorage
const katalog = document.querySelector("#katalog");
const filtrGraczy = document.querySelector("#filtr-graczy");
const filtrCzasu = document.querySelector("#filtr-czasu");
const szukaj = document.querySelector("#szukaj");
const sortuj = document.querySelector("#sortuj");
const licznik = document.querySelector("#licznik");

const KLUCZ_FILTROW = "pionek-katalog-filtry";

function kartaGry(gra) {
  let linkHtml = "";
  if (gra.link) {
    linkHtml = `<p><a href="${gra.link}">Dlaczego polecamy ${gra.nazwa}</a></p>`;
  }

  return `
    <article class="karta">
        <h2>${gra.nazwa}</h2>
        <img src="${gra.obrazek}" alt="${gra.alt}"  width="300" height="200" loading="lazy">
    <p>${gra.opis}</p>
    <ul>
        <li>gracze: ${gra.minGraczy}-${gra.maxGraczy}</li>
        <li>czas gry: ${gra.czas} minut</li>
        <li>wiek: od ${gra.wiek} lat</li>
    </ul>
    ${linkHtml}
    </article>`;
}

function pasujeDoGraczy(gra, liczba) {
  if (liczba === 0) {
    return true;
  }
  return gra.minGraczy <= liczba && liczba <= gra.maxGraczy;
}

function pasujeDoCzasu(gra, minuty) {
  if (minuty === 0) {
    return true;
  }
  return gra.czas <= minuty;
}

function pasujeDoNazwy(gra, tekst) {
  const fraza = tekst.trim().toLowerCase();
  return gra.nazwa.toLowerCase().includes(fraza);
}

function posortowaneGry(lista, kryterium) {
  if (kryterium === "nazwa") {
    return lista.toSorted(function (a, b) {
      return a.nazwa.localeCompare(b.nazwa, "pl");
    });
  }
  if (kryterium === "czas-rosnaco") {
    return lista.toSorted(function (a, b) {
      return a.czas - b.czas;
    });
  }
  if (kryterium === "czas-malejaco") {
    return lista.toSorted(function (a, b) {
      return b.czas - a.czas;
    });
  }
  return lista.toSorted();
}

function zapiszFiltry() {
  try {
    const stan = {
      gracze: filtrGraczy.value,
      czas: filtrCzasu.value,
      szukaj: szukaj.value,
      sortuj: sortuj.value,
    };
    localStorage.setItem(KLUCZ_FILTROW, JSON.stringify(stan));
  } catch (blad) {
    // ignorujemy brak dostępu do localStorage (np. tryb prywatny)
  }
}

function wczytajFiltry() {
  try {
    const zapisane = localStorage.getItem(KLUCZ_FILTROW);
    if (!zapisane) {
      return;
    }
    const stan = JSON.parse(zapisane);
    if (stan.gracze !== undefined) filtrGraczy.value = stan.gracze;
    if (stan.czas !== undefined) filtrCzasu.value = stan.czas;
    if (stan.szukaj !== undefined) szukaj.value = stan.szukaj;
    if (stan.sortuj !== undefined) sortuj.value = stan.sortuj;
  } catch (blad) {
    // ignorujemy błędny JSON w localStorage
  }
}

function pokazKatalog() {
  const liczba = Number(filtrGraczy.value);
  const minuty = Number(filtrCzasu.value);
  const tekst = szukaj.value;
  const kierunek = sortuj.value;
  const lista = posortowaneGry(gry, kierunek);

  let html = "";
  let znalezione = 0;

  for (const gra of lista) {
    if (
      pasujeDoGraczy(gra, liczba) &&
      pasujeDoCzasu(gra, minuty) &&
      pasujeDoNazwy(gra, tekst)
    ) {
      html += kartaGry(gra);
      znalezione++;
    }
  }

  katalog.innerHTML = html;
  if (znalezione === 0) {
    licznik.textContent =
      "Nie mamy gry dla takiej liczby osób. Zapytaj obsługę, coś wymyślimy!";
  } else {
    licznik.textContent = `Pasujące gry: ${znalezione}`;
  }

  zapiszFiltry();
}

filtrGraczy.addEventListener("change", pokazKatalog);
filtrCzasu.addEventListener("change", pokazKatalog);
szukaj.addEventListener("input", pokazKatalog);
sortuj.addEventListener("change", pokazKatalog);

wczytajFiltry();
pokazKatalog();
