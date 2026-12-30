# WeldRose – strona internetowa

Oficjalna strona firmy **WeldRose** (usługi spawalnicze, Michał Matysiak). Statyczna, lekka i w pełni darmowa: czyste HTML, CSS i JavaScript, bez frameworka, bez kroku budowania i bez zewnętrznych zależności. Publikowana przez **GitHub Pages** pod adresem `https://weldrose.github.io/`.

- Dane firmy: WeldRose (Michał Matysiak WeldRose), Gródek 9, 26-720 Policzna, NIP 8111779373, REGON 544551233
- Kontakt: tel. [799 944 263](tel:+48799944263), e-mail [weldrose.matysiak@gmail.com](mailto:weldrose.matysiak@gmail.com)
- Godziny pracy: Pn–Pt 7:00–17:00, Sob 8:00–14:00
- Metody spawania: MIG/MAG, TIG; naprawy i spawanie u klienta, montaż u klienta, cynkowanie lub malowanie proszkowe, bramy pod automatykę
- Obszar działania: Policzna, Kozienice, Zwoleń, Pionki i sąsiednie gminy (do ok. 30 km), Radom i Puławy (do ok. 50 km), większe zlecenia dalej po ustaleniu
- Profile: [Wizytówka Google](https://share.google/REni9Chu2zuiaXeP1), [Instagram](https://www.instagram.com/weld_rose)

## Zakres strony

| Plik | Zawartość |
| --- | --- |
| `index.html` | Strona główna: hero z animacją iskier, pasek przewijany, statystyki, 6 usług, 7 realizacji, materiały, proces współpracy, sekcja **Obszar działania** z mapą poglądową, CTA |
| `ogrodzenia-i-bramy.html` | Dedykowana podstrona ofertowa: ogrodzenia, furtki, bramy pod automatykę, cynkowanie i malowanie proszkowe, porównanie materiałów, FAQ |
| `spawacz-kozienice.html` | Podstrona lokalna: spawacz i ogrodzenia Kozienice |
| `spawacz-zwolen.html` | Podstrona lokalna: spawacz i ogrodzenia Zwoleń |
| `spawacz-pionki.html` | Podstrona lokalna: spawacz i ogrodzenia Pionki |
| `spawacz-policzna.html` | Podstrona lokalna: spawacz i ogrodzenia Policzna (Gródek 9) |
| `realizacje.html` | Galeria 7 materiałów (5 zdjęć i 2 filmy) z filtrami według usługi i lightboxem |
| `o-nas.html` | Informacje o firmie, metodach spawania, obszarze działania, godzinach pracy i dane rejestrowe |
| `kontakt.html` | Dane kontaktowe, godziny pracy, linki do map, Wizytówki Google i Instagrama, formularz Gmail, lokalne FAQ |
| `polityka-prywatnosci.html` | Polityka prywatności (RODO), data dokumentu: 30 grudnia 2026 r. |
| `polityka-cookies.html` | Polityka cookies i pamięci lokalnej, data dokumentu: 30 grudnia 2026 r. |
| `404.html` | Strona błędu 404 (`noindex, follow`, ścieżki absolutne od `/`) |
| `sitemap.xml`, `robots.txt` | Mapa witryny (11 indeksowalnych podstron + rozszerzenie image) i dyrektywa dla wyszukiwarek |
| `assets/` | Style (`css/`), skrypty (`js/`), fonty (`fonts/`), zdjęcia i ikony (`img/`), filmy (`video/`) |

## SEO lokalne i dane strukturalne

- Produkcja: `https://weldrose.github.io/` (canonical, `og:url`, absolutne adresy `og:image` i `twitter:image`, tagi geograficzne dla Gródka 9 / Policznej).
- JSON-LD `@graph`: `WebSite`, `LocalBusiness` (dokładne współrzędne `51.4527424, 21.6818694`, godziny pracy, `areaServed`, `sameAs`, `hasMap`, katalog usług), `Service`, `CollectionPage` + `ImageObject` / `VideoObject`, `AboutPage`, `ContactPage`, `FAQPage`, `BreadcrumbList`.
- Google Search Console: po publikacji warto dodać właściwość `https://weldrose.github.io/` i przesłać mapę `https://weldrose.github.io/sitemap.xml`.
- W Wizytówce Google warto ustawić adres strony internetowej na `https://weldrose.github.io/`.

## Publikacja na GitHub Pages

1. Repozytorium organizacji WeldRose: `WeldRose/WeldRose.github.io` (publiczne, darmowy GitHub Pages).
2. **Settings → Pages**: Branch `main`, folder `/ (root)`.
3. Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll.
