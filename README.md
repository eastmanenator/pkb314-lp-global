# PKB314 Global

Polska i angielska wersja strony korzystają z tych samych stylów, skryptów, zdjęć, logotypów oraz fontów. Projekt jest statyczny. Nie wymaga instalacji pakietów, kompilacji ani serwera aplikacji.

## Uruchomienie lokalne

Rozpakuj całe archiwum do jednego folderu i otwórz `index.html` w przeglądarce. Zachowaj katalog `assets` obok obu plików HTML.

## Wybór języka

Adres główny i `index.html` korzystają z głównego języka przeglądarki. Dla `pl`, `pl-PL`, `pl_PL` i innych wariantów polskiego strona wyświetla się po polsku. Dla pozostałych języków lub braku informacji o języku otwiera się wersja angielska.

Przełącznik PL/EN pozwala wybrać język niezależnie od ustawień przeglądarki. Bezpośrednie adresy to `index.html?lang=pl` i `en.html`. Odświeżenie zachowuje ręczny wybór. Ponowne wejście przez adres główny uruchamia automatyczny wybór od nowa. Przy wyłączonym JavaScripcie strona główna otwiera się po polsku i można przełączyć język odnośnikami.

## GitHub Pages

1. Skopiuj do repozytorium zawartość rozpakowanego archiwum. W głównym katalogu gałęzi `main` powinny znaleźć się `index.html`, `en.html`, katalog `assets` i plik `.nojekyll`. Do publikacji wystarczą pliki z paczki.
2. W ustawieniach repozytorium przejdź do **Settings → Pages → Build and deployment**.
3. Wybierz **Deploy from a branch**, gałąź **main** i folder **/(root)**. Zapisz ustawienia przyciskiem **Save**.
4. Po wdrożeniu otwórz adres podany w zakładce Pages. Wersja angielska jest dostępna pod tym samym adresem z końcówką `en.html`.

W repozytorium z innym kodem można też umieścić te same pliki w folderze `docs` i wybrać **/docs** jako katalog publikacji. Wszystkie lokalne ścieżki są względne. Działają również pod adresem z nazwą repozytorium.

Więcej informacji zawierają [instrukcja konfiguracji GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) i [opis pliku wejściowego](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Edycja

- `index.html` zawiera treść polską, a `en.html` angielską. Zachowaj zgodne identyfikatory sekcji, kolejność miast i wartości pól formularza w obu wersjach. Po edycji FAQ lub wydarzenia zaktualizuj też ich dane JSON-LD w nagłówkach obu stron.
- `assets/css/style.css` zawiera wspólne style, układ mobilny i animacje.
- `assets/js/language.js` wybiera język na stronie wejściowej przed wyświetleniem treści.
- `assets/js/main.js` obsługuje menu, przełączanie języka, galerię, partnerów, mapę i formularz. Teksty dynamiczne w obu językach są na początku pliku w obiekcie `ui`.
- `assets/img` zawiera zdjęcia i znaki partnerów. Wektorowa mapa i ikony pozostają w HTML, dzięki czemu interakcje działają także z dysku.
- `assets/fonts` zawiera używane odmiany krojów Anton i Poppins oraz licencje.

## Przed publikacją

- Zmiana języka zachowuje sekcję, typ zgłoszenia i wybór miasta. Wpisane dane kontaktowe nie są przenoszone między stronami.
- Formularz otwiera wiadomość do `kontakt@pkb314.pl` w programie pocztowym. Aby zgłoszenie dotarło, użytkownik musi ją wysłać. Treść można też skopiować pod formularzem. Strona nie zapisuje zgłoszeń na serwerze.
- Zachowano oznaczenie wersji roboczej `noindex, nofollow`. Jeżeli strona ma trafić do wyszukiwarek, usuń ten znacznik w obu plikach HTML. Po ustaleniu publicznego adresu można dodać adresy kanoniczne i pełne adresy grafik w metadanych społecznościowych.
- Ustawienia cookies pozostały w wersji demonstracyjnej. Strona nie uruchamia skryptów analitycznych ani reklamowych.
