# WeldRose – strona internetowa

Oficjalna strona firmy **WeldRose** (usługi spawalnicze, Michał Matysiak). Statyczna, lekka i w pełni darmowa: czyste HTML, CSS i JavaScript, bez frameworka, bez kroku budowania i bez zewnętrznych zależności. Publikowana przez **GitHub Pages**.

- Adres strony: https://olekdeja.github.io/weldrose/
- Repozytorium: https://github.com/OlekDeja/weldrose
- Dane firmy: WeldRose, Michał Matysiak, Gródek 9, 26-720 Policzna, NIP 8111779373, REGON 544551233
- Kontakt: tel. [799 944 263](tel:+48799944263), e-mail [weldrose.matysiak@gmail.com](mailto:weldrose.matysiak@gmail.com)

## Zakres strony

| Plik | Zawartość |
| --- | --- |
| `index.html` | Strona główna: hero z animacją iskier, pasek przewijany, statystyki, 6 usług, realizacje, materiały, proces współpracy, karta właściciela, CTA |
| `realizacje.html` | Galeria 6 zdjęć z filtrami według usługi i lightboxem (nawigacja strzałkami, klawiatura, swipe) |
| `o-nas.html` | Informacje o firmie, wartościach (Funkcjonalność, Estetyka, Solidność) i dane rejestrowe |
| `kontakt.html` | Dane kontaktowe, linki do map, formularz `mailto` z walidacją, FAQ |
| `polityka-prywatnosci.html` | Polityka prywatności (RODO), data dokumentu: 29 grudnia 2026 r. |
| `polityka-cookies.html` | Polityka cookies i pamięci lokalnej, data dokumentu: 29 grudnia 2026 r. |
| `404.html` | Strona błędu 404 (ścieżki absolutne `/weldrose/`) |
| `assets/` | Style (`css/`), skrypty (`js/`), fonty (`fonts/`), zdjęcia i ikony (`img/`) |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.nojekyll` | Pliki techniczne i SEO |

## Najważniejsze funkcje

- **Animacje i efekt „na bogato”**: preloader z różą, pasek postępu przewijania, menu mobilne z animacją, iskry spawalnicze rysowane na `<canvas>` w sekcji hero, parallax i pochylenie kart 3D, świetlna plama kursora, animacje wejścia, liczniki, rysowana oś czasu, przewijany pasek z hasłami.
- **Galeria**: filtrowanie po kategorii, lightbox z podpisami, licznikiem zdjęć, obsługą klawiatury (`Esc`, strzałki, `Tab`), przesuwaniem palcem i linkami do konkretnych realizacji (`realizacje.html#brama`).
- **Formularz kontaktowy**: działa w całości w przeglądarce. Waliduje pola, a po wysłaniu otwiera program pocztowy z gotowym tematem i treścią (`mailto:`). Nie wysyła niczego na serwer. Parametr `?usluga=` (np. `kontakt.html?usluga=balustrady`) wstępnie wybiera usługę.
- **Cookies**: wyłącznie jeden niezbędny wpis `localStorage` (`weldrose_cookie_consent`, wersja 1, ważność 12 miesięcy). Baner z przyciskami „Akceptuję” i „Tylko niezbędne”, okno „Ustawienia cookies” z nieaktywnymi kategoriami opcjonalnymi (strona nie ma analityki ani reklam). Brak zewnętrznych skryptów, fontów i osadzonych map.
- **Dostępność**: semantyczne nagłówki, „Przejdź do treści”, widoczny fokus, atrybuty ARIA, obsługa klawiatury, blokada przewijania pod nakładkami, pełne wsparcie dla `prefers-reduced-motion`.
- **SEO**: unikalne tytuły i opisy, canonical, Open Graph i Twitter Card, dane strukturalne JSON-LD (LocalBusiness na stronie głównej, FAQPage na stronie kontaktu), `sitemap.xml`, `robots.txt`, `site.webmanifest`.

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
├── sitemap.xml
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
    │   └── (zdjęcia .webp, logo, ikony, grafiki społecznościowe)
    └── js
        └── main.js
```

## Uruchomienie lokalne

Wystarczy dowolny serwer plików statycznych uruchomiony w katalogu projektu, na przykład:

```bash
npx serve .
# albo
python -m http.server 8080
```

Strona używa ścieżek względnych, więc działa też z podkatalogu (jak GitHub Pages pod `/weldrose/`). Plik `404.html` celowo używa ścieżek absolutnych `/weldrose/`, żeby poprawnie działał dla błędnych adresów o dowolnej głębokości na GitHub Pages.

## Jak edytować treści

- **Teksty i sekcje**: bezpośrednio w plikach `.html`. Nagłówek, menu mobilne, stopka, baner cookies i okno ustawień powtarzają się na każdej stronie, więc zmianę np. numeru telefonu wprowadź we wszystkich plikach (możesz użyć „Znajdź i zamień” w edytorze).
- **Dane firmy**: telefon `799 944 263`, e-mail `weldrose.matysiak@gmail.com`, adres `Gródek 9, 26-720 Policzna`, NIP `8111779373`, REGON `544551233`. Występują w nagłówku, stopce, na podstronach oraz w plikach `sitemap.xml` i `site.webmanifest`.
- **Zdjęcia**: katalog `assets/img`. Zdjęcia realizacji można podmienić, zachowując nazwy plików lub aktualizując ścieżki w HTML.
- **Kolory, typografia, animacje**: `assets/css/core.css` (zmienne, nagłówek, stopka, cookies, lightbox), `home.css` (strona główna i CTA), `pages.css` (podstrony i polityki), `responsive.css` (RWD i ograniczony ruch).
- **Logika**: `assets/js/main.js` (preloader, menu, animacje, iskry, filtry, lightbox, formularz, cookies, spis treści polityk). Plik nie wymaga kompilacji ani bibliotek.

## Publikacja na GitHub Pages

1. Repozytorium musi być publiczne (darmowy GitHub Pages).
2. Wejdź w **Settings → Pages**.
3. W sekcji **Build and deployment** wybierz **Source: Deploy from a branch**.
4. Ustaw **Branch: `main`** oraz folder **`/ (root)`** i zapisz.
5. Po chwili strona będzie dostępna pod adresem https://olekdeja.github.io/weldrose/.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll, a wszystkie ścieżki są statyczne. Po zmianach wystarczy wypchnąć commit do gałęzi `main`. Adres `404.html` jest automatycznie używany przez GitHub Pages dla nieistniejących adresów.

## Formularz, prywatność i cookies

- Formularz kontaktowy nie korzysta z backendu ani płatnych usług. Tworzy link `mailto:` z gotową wiadomością i pokazuje instrukcję awaryjną (otwarcie ponownie, skopiowanie treści, bezpośredni e-mail/telefon).
- Strona nie prowadzi analityki, nie wyświetla reklam, nie osadza map ani zewnętrznych fontów. Jedyne dane zapisywane lokalnie to wpis `weldrose_cookie_consent` w `localStorage`.
- Aby zresetować baner cookies w przeglądarce, usuń wpis `weldrose_cookie_consent` (DevTools → Application → Local Storage) lub wywołaj `localStorage.removeItem('weldrose_cookie_consent')`.
- Polityki mają datę **29 grudnia 2026 r.** Przy zmianie zakresu usług, dostawców (np. hostingu, poczty) lub dodaniu nowych narzędzi (analityka, mapy, formularz z backendem) zaktualizuj polityki i dokument cookies. Warto, aby przed publikacją przejrzał je specjalista od RODO.

## Źródła, materiały i licencje

- Zdjęcia realizacji, zdjęcia materiałów, baner, róża i hasła pochodzą z materiałów promocyjnych WeldRose przekazanych przez właściciela. Podpisy zdjęć opisują to, co widać na ulotce.
- Fonty `Barlow Condensed`, `Manrope` i `Caveat` są hostowane lokalnie i rozpowszechniane na licencji SIL Open Font License 1.1.
- Ikony SVG, układ, style i skrypty zostały przygotowane na potrzeby tej strony.

## Kontakt

WeldRose, Michał Matysiak  
Gródek 9, 26-720 Policzna  
tel. 799 944 263, e-mail: weldrose.matysiak@gmail.com
