// Pionek: godziny otwarcia, wspólne dla strony głównej i rezerwacji

// dzien: 0 = niedziela, 1 = poniedziałek, ..., 6 = sobota; godzina: 0‐23
function czyOtwarte(dzien, godzina) {
  if (dzien >= 1 && dzien <= 4) {
    return godzina >= 14 && godzina < 22;
  } else if (dzien === 5 || dzien === 6) {
    return godzina >= 12;
  } else {
    return godzina >= 12 && godzina < 20; // niedziela
  }
}
