# WeldRose – strona internetowa

Oficjalna strona firmy **WeldRose** (usługi spawalnicze, Michał Matysiak). Statyczna, lekka i w pełni darmowa: czyste HTML, CSS i JavaScript, bez frameworka, bez kroku budowania i bez zewnętrznych zależności. Publikowana przez **GitHub Pages**.

- Dane firmy: WeldRose, Michał Matysiak, Gródek 9, 26-720 Policzna, NIP 8111779373, REGON 544551233
- Kontakt: tel. [799 944 263](tel:+48799944263), e-mail [weldrose.matysiak@gmail.com](mailto:weldrose.matysiak@gmail.com)

## Zakres strony

| Plik | Zawartość |
| --- | --- |
| `index.html` | Strona główna: hero z animacją iskier, pasek przewijany, statystyki, 6 usług, 7 realizacji, materiały, proces współpracy, karta właściciela, CTA |
| `realizacje.html` | Galeria 7 materiałów (5 zdjęć i 2 filmy) z filtrami według usługi i lightboxem (zdjęcia oraz odtwarzacz wideo, nawigacja strzałkami, klawiatura, swipe) |
| `o-nas.html` | Informacje o firmie, wartościach (Funkcjonalność, Estetyka, Solidność) i dane rejestrowe |
| `kontakt.html` | Dane kontaktowe, linki do map, formularz z walidacją otwierający nową wiadomość w Gmailu, FAQ |
| `polityka-prywatnosci.html` | Polityka prywatności (RODO), data dokumentu: 30 grudnia 2026 r. |
| `polityka-cookies.html` | Polityka cookies i pamięci lokalnej, data dokumentu: 30 grudnia 2026 r. |
| `404.html` | Strona błędu 404 (ścieżki absolutne od katalogu głównego `/`) |
| `assets/` | Style (`css/`), skrypty (`js/`), fonty (`fonts/`), zdjęcia i ikony (`img/`), filmy (`video/`) |
| `robots.txt`, `site.webmanifest`, `.nojekyll` | Pliki techniczne i konfiguracyjne |

## Najważniejsze funkcje

- **Animacje i efekt „na bogato”**: preloader z różą, pasek postępu przewijania, menu mobilne z animacją, iskry spawalnicze rysowane na `<canvas>` w sekcji hero, parallax i pochylenie kart 3D, świetlna plama kursora, animacje wejścia, liczniki, rysowana oś czasu, przewijany pasek z hasłami.
- **Galeria**: 7 pionowych kafelków 3:4 (5 zdjęć i 2 filmy), filtrowanie po kategorii, lightbox ze zdjęciami i filmami MP4 (sterowanie odtwarzaniem, pauza przy zmianie i zamknięciu), podpisami, licznikiem materiałów, obsługą klawiatury (`Esc`, strzałki, `Tab`), przesuwaniem palcem i linkami do konkretnych realizacji (np. `realizacje.html#balustrady-balkonowe`, `realizacje.html#balustrady-film`).
- **Formularz kontaktowy**: działa w całości w przeglądarce. Waliduje pola, a po wysłaniu otwiera w nowej karcie Gmaila gotową wiadomość (adresat, temat i treść w parametrach `to`, `su`, `body` adresu `https://mail.google.com/mail/?view=cm&fs=1`). Do wysłania potrzebne jest konto Google. Na stronie pozostaje status z przyciskiem „Otwórz w Gmailu” i kopiowaniem treści. Formularz nie wysyła niczego na serwer WeldRose. Parametr `?usluga=` (np. `kontakt.html?usluga=balustrady`) wstępnie wybiera usługę.
- **Cookies**: wyłącznie jeden niezbędny wpis `localStorage` (`weldrose_cookie_consent`, wersja 1, ważność 12 miesięcy). Baner z przyciskami „Akceptuję” i „Tylko niezbędne”, okno „Ustawienia cookies” z nieaktywnymi kategoriami opcjonalnymi (strona nie ma analityki ani reklam). Brak zewnętrznych skryptów, fontów i osadzonych map.
- **Dostępność**: semantyczne nagłówki, „Przejdź do treści”, widoczny fokus, atrybuty ARIA, obsługa klawiatury, blokada przewijania pod nakładkami, pełne wsparcie dla `prefers-reduced-motion`.
- **SEO**: unikalne tytuły i opisy, Open Graph i Twitter Card, dane strukturalne JSON-LD (LocalBusiness na stronie głównej, FAQPage na stronie kontaktu), `robots.txt`, `site.webmanifest`. Pliki strony nie zawierają absolutnego adresu produkcyjnego ani nazwy konta GitHub, dlatego zrezygnowano z `canonical`, `og:url` i `sitemap.xml`, a obrazy Open Graph i dane JSON-LD używają ścieżek względnych.

## Struktura katalogów

```
.
├── index.html
├── realizacje.html
├── o-nas.html
├── kontakt.html
├── polityka-prywatnosci.html
├── polityka-cookies.html
├── 404.html
├── .nojekyll
├── robots.txt
├── site.webmanifest
├── README.md
└── assets
    ├── css
    │   ├── fonts.css
    │   ├── core.css
    │   ├── home.css
    │   ├── pages.css
    │   └── responsive.css
    ├── fonts
    │   └── (pliki .woff2: Barlow Condensed, Manrope, Caveat)
    ├── img
    │   └── (zdjęcia realizacji i materiałów .webp, miniatury i postery filmów .webp, logo, ikony, grafiki społecznościowe)
    ├── js
    │   └── main.js
    └── video
        ├── film-balustrady-balkonowe.mp4
        └── film-drabina-dachowa.mp4
```

## Uruchomienie lokalne

Wystarczy dowolny serwer plików statycznych uruchomiony w katalogu projektu, na przykład:

```bash
npx serve .
# albo
python -m http.server 8080
```

Strona używa ścieżek względnych i działa lokalnie oraz pod adresem `https://weldrose.github.io/`. Plik `404.html` używa ścieżek absolutnych od katalogu głównego (`/`), dzięki czemu jego zasoby i linki działają dla błędnych adresów o dowolnej głębokości.

## Jak edytować treści

- **Teksty i sekcje**: bezpośrednio w plikach `.html`. Nagłówek, menu mobilne, stopka, baner cookies i okno ustawień powtarzają się na każdej stronie, więc zmianę np. numeru telefonu wprowadź we wszystkich plikach (możesz użyć „Znajdź i zamień” w edytorze).
- **Dane firmy**: telefon `799 944 263`, e-mail `weldrose.matysiak@gmail.com`, adres `Gródek 9, 26-720 Policzna`, NIP `8111779373`, REGON `544551233`. Występują w nagłówku, stopce, na podstronach oraz w pliku `site.webmanifest`.
- **Zdjęcia**: katalog `assets/img`. Zdjęcia realizacji mają format 3:4 (900 × 1200 px, WebP) i można je podmienić, zachowując nazwy plików lub aktualizując ścieżki w HTML.
- **Filmy**: katalog `assets/video` (MP4, pion 9:16). Miniatury kafelków 3:4 i postery 9:16 znajdują się w `assets/img` (`film-*-thumb.webp`, `film-*-poster.webp`).
- **Kolory, typografia, animacje**: `assets/css/core.css` (zmienne, nagłówek, stopka, cookies, lightbox), `home.css` (strona główna, portfolio i CTA), `pages.css` (podstrony, galeria i polityki), `responsive.css` (RWD i ograniczony ruch).
- **Logika**: `assets/js/main.js` (preloader, menu, animacje, iskry, filtry, lightbox zdjęć i filmów, formularz, cookies, spis treści polityk). Plik nie wymaga kompilacji ani bibliotek.

## Publikacja na GitHub Pages

1. Repozytorium organizacji WeldRose musi być publiczne, aby GitHub Pages pozostał bezpłatny.
2. Repozytorium organizacji powinno mieć nazwę `WeldRose.github.io`.\r\n3. Wejdź w **Settings → Pages**.
4. W sekcji **Build and deployment** wybierz **Source: Deploy from a branch**.
5. Ustaw **Branch: `main`** oraz folder **`/ (root)`** i zapisz.
6. Po chwili strona będzie dostępna pod adresem `https://weldrose.github.io/`.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll, a wszystkie ścieżki są statyczne. Po zmianach wystarczy wypchnąć commit do gałęzi `main`. Plik `404.html` jest automatycznie używany przez GitHub Pages dla nieistniejących adresów.

## Formularz, prywatność i cookies

- Formularz kontaktowy nie korzysta z backendu ani płatnych usług. Po poprawnym wypełnieniu otwiera w nowej karcie Gmaila kompozycję nowej wiadomości z gotowym tematem i treścią; wysyłka odbywa się ręcznie w Gmailu i wymaga konta Google. Na stronie pojawia się status z przyciskiem „Otwórz w Gmailu”, linkiem awaryjnym i kopiowaniem treści. Bezpośrednie linki `mailto:` w stopce, karcie kontaktowej i danych kontaktowych działają niezależnie.
- Strona nie prowadzi analityki, nie wyświetla reklam, nie osadza map ani zewnętrznych fontów. Jedyne dane zapisywane lokalnie to wpis `weldrose_cookie_consent` w `localStorage`. Zewnętrzne połączenie z Gmailem następuje dopiero po wysłaniu formularza.
- Aby zresetować baner cookies w przeglądarce, usuń wpis `weldrose_cookie_consent` (DevTools → Application → Local Storage) lub wywołaj `localStorage.removeItem('weldrose_cookie_consent')`.
- Polityki mają datę **30 grudnia 2026 r.** Przy zmianie zakresu usług, dostawców (np. hostingu, poczty) lub dodaniu nowych narzędzi (analityka, mapy, formularz z backendem) zaktualizuj polityki i dokument cookies. Warto, aby przed publikacją przejrzał je specjalista od RODO.

## Źródła, materiały i licencje

- Zdjęcia i filmy realizacji (5 zdjęć JPG i 2 filmy MP4) pochodzą od właściciela firmy i zostały przygotowane na potrzeby galerii WeldRose. Opisy realizacji dotyczą wyłącznie tego, co widać na przekazanych materiałach.
- Zdjęcia materiałów, baner, róża i hasła pochodzą z materiałów promocyjnych WeldRose przekazanych przez właściciela.
- Fonty `Barlow Condensed`, `Manrope` i `Caveat` są hostowane lokalnie i rozpowszechniane na licencji SIL Open Font License 1.1.
- Ikony SVG, układ, style i skrypty zostały przygotowane na potrzeby tej strony.

## Kontakt

WeldRose, Michał Matysiak
Gródek 9, 26-720 Policzna
tel. 799 944 263, e-mail: weldrose.matysiak@gmail.com
