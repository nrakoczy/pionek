// Pionek: przełącznik trybu ciemnego, wspólny dla wszystkich stron
const przyciskMotywu = document.querySelector("#przelacznik-motywu");

function ustawMotyw(ciemny) {
  document.documentElement.classList.toggle("ciemny", ciemny);
  przyciskMotywu.setAttribute("aria-pressed", String(ciemny));
}

// po wejściu na stronę: motyw zapamiętany przy poprzedniej wizycie
ustawMotyw(localStorage.getItem("motyw") === "ciemny");

przyciskMotywu.addEventListener("click", function () {
  const ciemny = !document.documentElement.classList.contains("ciemny");
  ustawMotyw(ciemny);
  localStorage.setItem("motyw", ciemny ? "ciemny" : "jasny");
});
