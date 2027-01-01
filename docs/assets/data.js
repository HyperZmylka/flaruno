/* Wygenerowane automatycznie przez tools/build-site-data.mjs — nie edytuj ręcznie. */
window.FLARUNO = {
 "repo": {
  "owner": "HyperZmylka",
  "name": "flaruno",
  "url": "https://github.com/HyperZmylka/flaruno",
  "api": "https://api.github.com/repos/HyperZmylka/flaruno",
  "pagesUrl": "https://hyperzmylka.github.io/flaruno/"
 },
 "updatedAt": "2026-12-31T10:02:47.442Z",
 "stats": {
  "releaseCount": 13,
  "latestVersion": "0.15.0",
  "latestTag": "v0.15.0",
  "latestDate": "2026-12-31T10:01:55Z"
 },
 "latest": {
  "tag": "v0.15.0",
  "version": "0.15.0",
  "name": "FLARUNO 0.15.0",
  "title": "Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji",
  "excerpt": "Nowy, monochromatyczny wygląd FLARUNO Playera i strony WWW: neutralne ciemne tła, cienkie linie, ikony SVG zamiast emoji oraz kolory tylko w logo, awatarach graczy i kropkach statusu.",
  "tags": [
   "Wydania",
   "Player",
   "Strona WWW"
  ],
  "accent": "blue",
  "emoji": "🎨",
  "pinned": true,
  "kind": "release",
  "date": "2026-12-31T10:01:55Z",
  "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.15.0",
  "body": "## FLARUNO 0.15.0 — Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji\n\nTo wydanie odmienia wygląd **FLARUNO Playera** i **strony WWW**. Zamiast granatowo-fioletowych gradientów, kolorowych poświat, szkła i emoji jest neutralny, ciemny interfejs: czerń, biel i szarość, cienkie linie i ikony SVG. Kolory zostały tylko tam, gdzie naprawdę coś znaczą — w logo, w kolorach postaci graczy i w wyciszonych kropkach statusu. Funkcje, treści, identyfikatory i format gier się nie zmieniły.\n\n### FLARUNO Player: monochromatyczny interfejs\n\n- **Neutralna paleta** — tła `#09090b`, `#0e0e11` i `#101013`, panele oddzielone cienkimi, półprzezroczystymi liniami, płaskie powierzchnie zamiast gradientów, rozmyć i poświat.\n- **Główne przyciski** są białe z ciemnym tekstem, a aktywna nawigacja i chipy — w szarości.\n- **Okładki światów z ikonami SVG** zamiast gradientów i emoji. Każdy motyw ma własną ikonę: Natura — drzewo, Przestworza — chmura, Skarb — moneta, Ogień — wydmy, Mróz — śnieżynka, Neon — rakieta, Magia — różdżka. Te same ikony widać w karuzeli polecanych światów, na kartach katalogu, w **Szybkim starcie**, w oknie szczegółów gry, w sekcji **Znajomi online** i w oknie dołączania do gry znajomego. Ikony są częścią aplikacji, więc katalog działa bez internetu.\n- **Ikony zamiast emoji w całym interfejsie**: puste stany (lupa w wyszukiwarce i iskra w bibliotece), licznik monet, ekran pauzy, baner szczegółów, przycisk dołączania oraz powiadomienia (toasty).\n- **Kolory tylko tam, gdzie mają sens**: logo, awatary graczy w kolorach stroju z nicku po małpce (bez tęczowej obwódki i poświaty), wyciszone kropki statusu (zielona — online, złota — gra teraz, czerwona — błąd) oraz kolory postaci w grze. Awatar autora na karcie gry jest neutralny, a karty mają płaskie, monochromatyczne okładki.\n\n### Strona WWW: ten sam styl\n\n- **Monochromatyczne wszystkie podstrony**: strona główna, Aktualności, Changelog, Pobierz, Player, Studio, Skrypty, O projekcie i 404 mają neutralne, ciemne tła i cienkie linie jak Player. Kolory pozostały wyłącznie w logo.\n- **Ikony SVG zamiast emoji** w nawigacji, przyciskach akcji, kartach funkcji, plakietkach i wpisach; wpisy mają geometryczne glify zamiast emoji, a nic nie jest pobierane z zewnętrznych CDN.\n- **Bez zmian w treściach i adresach**: sekcje, linki, identyfikatory, wyszukiwarki i logika działają tak samo, a pliki CSS i JS są nadal wersjonowane parametrem `?v=<hash>`.\n\n### Zgodność i aktualizacja\n\n- Format `game.json`, zapisy, skrypty, konta i dane w `Dokumenty\\FLARUNO` się nie zmieniły.\n- **FLARUNO Studio 0.15.0** to wydanie zgodnościowe: ma nowy numer wersji, a interfejs i funkcje bez zmian względem 0.14.0.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.15.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.15.0 przy sprawdzaniu aktualizacji.\n",
  "prerelease": false,
  "assets": [
   {
    "name": "flaruno-mcp.exe",
    "size": 2356224,
    "sha256": "6e90ca3f26acd1c39bb4e9a375b4f65a5346341197cf33884ec5434b17a4e97f",
    "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-mcp.exe",
    "downloads": 0
   },
   {
    "name": "flaruno-player.exe",
    "size": 11271168,
    "sha256": "f32bbbdc6f20d303137a56cfb877883a6011f305ba4627f80dc53005cc7a1ead",
    "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-player.exe",
    "downloads": 0
   },
   {
    "name": "flaruno-studio.exe",
    "size": 12680192,
    "sha256": "0e5860fede471e4faee18292d7b88e9b1bd7692f0e7be86db7a77c242d7cf76b",
    "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-studio.exe",
    "downloads": 0
   },
   {
    "name": "SHA256SUMS.txt",
    "size": 255,
    "sha256": "76fdde520106b19dffd48a2dd98df910e110e5d70ad9f5d2c79a014af8cfbab0",
    "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/SHA256SUMS.txt",
    "downloads": 0
   }
  ]
 },
 "releases": [
  {
   "tag": "v0.15.0",
   "version": "0.15.0",
   "name": "FLARUNO 0.15.0",
   "title": "Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji",
   "excerpt": "Nowy, monochromatyczny wygląd FLARUNO Playera i strony WWW: neutralne ciemne tła, cienkie linie, ikony SVG zamiast emoji oraz kolory tylko w logo, awatarach graczy i kropkach statusu.",
   "tags": [
    "Wydania",
    "Player",
    "Strona WWW"
   ],
   "accent": "blue",
   "emoji": "🎨",
   "pinned": true,
   "kind": "release",
   "date": "2026-12-31T10:01:55Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.15.0",
   "body": "## FLARUNO 0.15.0 — Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji\n\nTo wydanie odmienia wygląd **FLARUNO Playera** i **strony WWW**. Zamiast granatowo-fioletowych gradientów, kolorowych poświat, szkła i emoji jest neutralny, ciemny interfejs: czerń, biel i szarość, cienkie linie i ikony SVG. Kolory zostały tylko tam, gdzie naprawdę coś znaczą — w logo, w kolorach postaci graczy i w wyciszonych kropkach statusu. Funkcje, treści, identyfikatory i format gier się nie zmieniły.\n\n### FLARUNO Player: monochromatyczny interfejs\n\n- **Neutralna paleta** — tła `#09090b`, `#0e0e11` i `#101013`, panele oddzielone cienkimi, półprzezroczystymi liniami, płaskie powierzchnie zamiast gradientów, rozmyć i poświat.\n- **Główne przyciski** są białe z ciemnym tekstem, a aktywna nawigacja i chipy — w szarości.\n- **Okładki światów z ikonami SVG** zamiast gradientów i emoji. Każdy motyw ma własną ikonę: Natura — drzewo, Przestworza — chmura, Skarb — moneta, Ogień — wydmy, Mróz — śnieżynka, Neon — rakieta, Magia — różdżka. Te same ikony widać w karuzeli polecanych światów, na kartach katalogu, w **Szybkim starcie**, w oknie szczegółów gry, w sekcji **Znajomi online** i w oknie dołączania do gry znajomego. Ikony są częścią aplikacji, więc katalog działa bez internetu.\n- **Ikony zamiast emoji w całym interfejsie**: puste stany (lupa w wyszukiwarce i iskra w bibliotece), licznik monet, ekran pauzy, baner szczegółów, przycisk dołączania oraz powiadomienia (toasty).\n- **Kolory tylko tam, gdzie mają sens**: logo, awatary graczy w kolorach stroju z nicku po małpce (bez tęczowej obwódki i poświaty), wyciszone kropki statusu (zielona — online, złota — gra teraz, czerwona — błąd) oraz kolory postaci w grze. Awatar autora na karcie gry jest neutralny, a karty mają płaskie, monochromatyczne okładki.\n\n### Strona WWW: ten sam styl\n\n- **Monochromatyczne wszystkie podstrony**: strona główna, Aktualności, Changelog, Pobierz, Player, Studio, Skrypty, O projekcie i 404 mają neutralne, ciemne tła i cienkie linie jak Player. Kolory pozostały wyłącznie w logo.\n- **Ikony SVG zamiast emoji** w nawigacji, przyciskach akcji, kartach funkcji, plakietkach i wpisach; wpisy mają geometryczne glify zamiast emoji, a nic nie jest pobierane z zewnętrznych CDN.\n- **Bez zmian w treściach i adresach**: sekcje, linki, identyfikatory, wyszukiwarki i logika działają tak samo, a pliki CSS i JS są nadal wersjonowane parametrem `?v=<hash>`.\n\n### Zgodność i aktualizacja\n\n- Format `game.json`, zapisy, skrypty, konta i dane w `Dokumenty\\FLARUNO` się nie zmieniły.\n- **FLARUNO Studio 0.15.0** to wydanie zgodnościowe: ma nowy numer wersji, a interfejs i funkcje bez zmian względem 0.14.0.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.15.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.15.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-mcp.exe",
     "size": 2356224,
     "sha256": "6e90ca3f26acd1c39bb4e9a375b4f65a5346341197cf33884ec5434b17a4e97f",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-mcp.exe",
     "downloads": 0
    },
    {
     "name": "flaruno-player.exe",
     "size": 11271168,
     "sha256": "f32bbbdc6f20d303137a56cfb877883a6011f305ba4627f80dc53005cc7a1ead",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-player.exe",
     "downloads": 0
    },
    {
     "name": "flaruno-studio.exe",
     "size": 12680192,
     "sha256": "0e5860fede471e4faee18292d7b88e9b1bd7692f0e7be86db7a77c242d7cf76b",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/flaruno-studio.exe",
     "downloads": 0
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 255,
     "sha256": "76fdde520106b19dffd48a2dd98df910e110e5d70ad9f5d2c79a014af8cfbab0",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.15.0/SHA256SUMS.txt",
     "downloads": 0
    }
   ]
  },
  {
   "tag": "v0.14.0",
   "version": "0.14.0",
   "name": "FLARUNO 0.14.0",
   "title": "Nowy edytor skryptów w Studiu: zakładki, wstążka Skrypt i paleta poleceń",
   "excerpt": "Nowy edytor skryptów w Studiu: zakładki otwartych skryptów, wstążka kontekstowa Skrypt, paleta poleceń, wyszukiwanie i zamiana z wyrażeniami regularnymi, formatowanie kodu, snippety i pełny ekran — po polsku, w obu motywach.",
   "tags": [
    "Wydania",
    "Studio",
    "Skrypty"
   ],
   "accent": "cyan",
   "emoji": "🧩",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-30T12:03:00Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.14.0",
   "body": "## FLARUNO 0.14.0 — Nowy edytor skryptów: zakładki, wstążka Skrypt i paleta poleceń\n\nTo wydanie skupia się na pisaniu kodu w Studiu. **Edytor skryptów** dostał zakładki otwartych skryptów, kontekstową wstążkę **Skrypt**, paletę poleceń, wyszukiwanie i zamianę z wyrażeniami regularnymi, formatowanie kodu oraz pełny ekran. Wszystko po polsku, w płaskim stylu Studia i w obu motywach — czarnym i jasnym.\n\n### Zakładki otwartych skryptów\n\n- Pasek zakładek u góry edytora: ikona typu, plakietka języka, kropka niezapisanych zmian i przycisk × (zamyka też środkowe kliknięcie). Przy jednej zakładce zamykanie jest ukryte.\n- Przełączanie kliknięciem, **Ctrl+Tab** / **Ctrl+Shift+Tab**, z palety poleceń albo klikając skrypt w Eksploratorze.\n- Niezapisane zmiany i historia cofania zostają w pamięci po zamknięciu zakładki — ponowne otwarcie skryptu z Eksploratora przywraca je bez utraty pracy.\n- Przycisk **+** obok zakładek dodaje nowy skrypt. Stare skrypty globalne mają zakładki `Globalny.js` / `Globalny.lua` i przełącznik języka.\n\n### Pisanie kodu\n\n- **Linie wcięć**, podświetlenie aktywnej linii i par nawiasów (także niedomkniętych lub zbłąkanych).\n- **Automatyczne domykanie** nawiasów, cudzysłowów i backticków (zaznaczony tekst zostaje objęty parą), a Backspace usuwa pustą parę.\n- **Inteligentne wcięcia** i Enter (dodatkowe po `{`, `(`, `[`, `=>` w JS oraz po `then`, `do`, `function`, `else`, `repeat` w Lua), Tab = 2 spacje, Shift+Tab zmniejsza wcięcie.\n- **Formatowanie kodu** (Shift+Alt+F) osobno dla JavaScript i Lua, z zachowaniem napisów, komentarzy i wyrażeń regularnych.\n- **Edycja linii**: komentarz (Ctrl+/ — `//` w JS, `--` w Lua), duplikowanie (Ctrl+D), przenoszenie w górę i w dół (Alt+↑/↓), usuwanie linii (Ctrl+Shift+K).\n- **Osobna historia Cofnij/Ponów** (Ctrl+Z / Ctrl+Y, do 240 kroków) dla każdego skryptu.\n\n### Autouzupełnianie: API, szablony i słowa\n\n- Podpowiedzi z opisami po `game.`, `task.`, `Instance.`, `part:` itd., a po `game.GetService(\"` lista usług.\n- **Szablony** wstawiają gotowy fragment z kursorem `$0`: `fori`, `forof`, `func`, `arrow`, `if`, `listen`, `try`, `player`, `part` (JS) oraz `fori`, `forin`, `func`, `localfunc`, `if`, `listen`, `task`, `player`, `part` (Lua).\n- Podpowiadane są też **słowa z aktywnego skryptu**. **Ctrl+Spacja** wymusza pełną listę, strzałki wybierają, **Tab/Enter** wstawia, **Esc** zamyka, a lista dopasowuje się do kursora i nie wychodzi poza edytor.\n\n### Wstążka kontekstowa „Skrypt”\n\nGdy w dolnym panelu widać edytor skryptów, główna wstążka ustępuje miejsca wstążce **Skrypt** z tagiem i akcjami: Cofnij, Ponów, Komentarz, Duplikuj, W górę, W dół, Usuń linię, Znajdź, Zamień, Do linii, Polecenia, Formatuj, Składnia, Przykład, Pełny ekran (w trybie pełnoekranowym **Zwiń edytor**) i Testuj.\n\n### Znajdź i zamień, przejście do linii i paleta poleceń\n\n- **Znajdź** (Ctrl+F) i **zamień** (Ctrl+H): licznik trafień, opcje **Aa**, **ab** i **.\\*** (wyrażenia regularne — w zamianie `$1…$9`, `$&` i `$$`), podświetlenie trafień w kodzie, poprzednie/następne, zamiana pojedyncza lub wszystkich; błąd wyrażenia regularnego jest pokazywany od razu, Esc zamyka pasek.\n- **Przejdź do linii** (Ctrl+G) przyjmuje numer linii albo `linia:kolumna`, np. `42:8`.\n- **Paleta poleceń** (Ctrl+P) z wyszukiwaniem rozmytym: polecenia edytora, zapis gry, pełny ekran, symbole z aktywnego skryptu (funkcje, zmienne, stałe) i otwarte zakładki; pamięta historię (Ctrl+↑/↓).\n\n### Pełny ekran edytora\n\n**Ctrl+Shift+E** (albo przycisk na pasku zakładek lub wstążce) zajmuje całe okno robocze Studia: scena 3D, Eksplorator i Inspektor są ukryte, a edytor ma pełną szerokość. Esc lub ten sam skrót wraca do widoku ze sceną, a wejście w Play automatycznie opuszcza pełny ekran.\n\n### Skróty edytora\n\n| Skrót | Działanie |\n| --- | --- |\n| `Ctrl+Spacja` | podpowiedzi API, szablonów i słów |\n| `Ctrl+/` | komentarz lub odkomentowanie linii |\n| `Ctrl+D` | duplikuj linię lub zaznaczenie |\n| `Alt+↑` / `Alt+↓` | przenieś linie w górę / w dół |\n| `Ctrl+Shift+K` | usuń linię |\n| `Shift+Alt+F` | formatuj wcięcia |\n| `Ctrl+F` / `Ctrl+H` | znajdź / znajdź i zamień |\n| `Ctrl+G` | przejdź do linii lub `linia:kolumna` |\n| `Ctrl+P` | paleta poleceń |\n| `Ctrl+Tab` / `Ctrl+Shift+Tab` | następna / poprzednia zakładka |\n| `Ctrl+Shift+E` | pełny ekran edytora |\n| `Ctrl+Z` / `Ctrl+Y` | cofnij / ponów |\n| `Ctrl+Enter` | Testuj (Play / Stop) |\n| `Tab` / `Shift+Tab` | wcięcie / cofnięcie wcięcia |\n\n### Składnia, przykłady i zgodność\n\n- **Składnia** sprawdza tylko aktywny skrypt (błąd Lua z numerem linii przez Fengari, JavaScript z czytelnym komunikatem), a Inspektor → **Skrypty** sprawdza wszystkie skrypty naraz.\n- **Przykład** wstawia kod dopasowany do typu skryptu (Script, LocalScript, ModuleScript) i języka, a **Testuj** (Ctrl+Enter) uruchamia Play/Stop.\n- Układ Studia z otwartym edytorem działa bez nakładania i poziomego przewijania przy 1024×640 i 1440×900, a przy 912×670 pozostaje czytelny. Motyw czarny i jasny obejmuje także edytor.\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.14.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.14.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-mcp.exe",
     "size": 2315776,
     "sha256": "75f2143eebcf7a2cfca16e8f50d4854ccade51de5e1bac01cc1e980888e0ece8",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.14.0/flaruno-mcp.exe",
     "downloads": 1
    },
    {
     "name": "flaruno-player.exe",
     "size": 11270656,
     "sha256": "3cd775a73f12ed7317720947268b60ff1843342bc0bbd6ba858b450132a9c2fa",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.14.0/flaruno-player.exe",
     "downloads": 1
    },
    {
     "name": "flaruno-studio.exe",
     "size": 12659200,
     "sha256": "031ca3cee84cdfb86fbb6dad858ebea36e278ba7028f0a8e4846eef829187e26",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.14.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 255,
     "sha256": "7971fbe172ff3ceba09da419c49d8d3926c0f2a5873c775ad8b5048dc2d10bcb",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.14.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.13.0",
   "version": "0.13.0",
   "name": "FLARUNO 0.13.0 — Nowy wygląd Studia i MCP",
   "title": "Nowy wygląd Studia i MCP: Claude tworzy gry w FLARUNO",
   "excerpt": "Nowy, płaski interfejs Studia z motywem czarnym i jasnym oraz serwer MCP dla Claude i ChatGPT: 15 narzędzi do czytania i edytowania gier, automatyczne łączenie z Claude Desktop i Claude Code, wczytywanie zmian na żywo i opcjonalny flaruno-mcp.exe.",
   "tags": [
    "Wydania",
    "Studio",
    "MCP",
    "Claude"
   ],
   "accent": "pink",
   "emoji": "🤖",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-28T12:38:10Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.13.0",
   "body": "## FLARUNO 0.13.0 — Nowy wygląd Studia i MCP\n\nTo wydanie to dwie duże zmiany naraz: **FLARUNO Studio** ma nowy, płaski interfejs z motywem czarnym i jasnym, a w Studiu (i w opcjonalnym `flaruno-mcp.exe`) pojawił się **serwer MCP (Model Context Protocol)** — Claude i ChatGPT mogą czytać oraz edytować Twoje gry: bloki, monety, modele 3D, teren i skrypty.\n\n### Najprościej: Studio + Claude\n\n1. Otwórz **FLARUNO Studio** — wbudowany serwer MCP startuje w tle (HTTP na `127.0.0.1`, domyślnie port `8788`, przy zajętym porcie `8789–8797`, na końcu losowy; zawsze z tokenem), a Studio samo dopisuje serwer `flaruno` do **Claude Desktop** (gdy jest zainstalowany) i **Claude Code**.\n2. W Claude napisz: **„połącz się z FLARUNO”**.\n3. Gotowe — Claude widzi listę Twoich gier i może od razu tworzyć nowe albo poprawiać istniejące.\n\nStan połączenia pokazuje pasek stanu Studia (`MCP: gotowe`), a **Pomoc → Połącz z Claude (MCP)…** otwiera okno z adresem HTTP, tokenem, statusem Claude Desktop i Claude Code, przyciskiem **Połącz ponownie** oraz sekcją dla ChatGPT. Token HTTP Studia jest w `%APPDATA%\\com.flaruno.studio\\mcp-token.txt`. Rejestracja jest idempotentna i nie rusza innych wpisów w konfiguracji Claude.\n\n### Serwer MCP\n\n- **15 narzędzi** z polskimi opisami: gry (`flaruno_list_games`, `flaruno_get_game`, `flaruno_create_game`, `flaruno_update_game`, `flaruno_delete_game`, `flaruno_check_game`), świat (`flaruno_set_blocks`, `flaruno_remove_blocks`, `flaruno_set_coins`, `flaruno_set_models`, `flaruno_set_terrain`) i skrypty (`flaruno_add_script`, `flaruno_update_script`, `flaruno_delete_script`, `flaruno_set_legacy_scripts`).\n- **Zasoby** `flaruno://docs/guide`, `flaruno://docs/format`, `flaruno://docs/scripts`, `flaruno://games/{id}` oraz **prompt** `stworz_gre`.\n- **Dwie ery protokołu**: starsza (`initialize`, wersje do `2025-11-25`) i nowoczesna, bezstanowa (`2026-07-28`: `server/discover`, `_meta`, nagłówki `MCP-Protocol-Version`, `Mcp-Method`, `Mcp-Name`).\n- **Tryby**: `flaruno-studio.exe --mcp [--dir <katalog>]` (stdio bez okna), wbudowany HTTP Studia, a w wydaniu także samodzielny `flaruno-mcp.exe` (stdio domyślnie, `--http`, `--host`, `--port`, `--token`, `--allow-origin`, `/health`).\n- **Bezpieczeństwo**: nasłuch domyślnie tylko na loopbacku, token 48 znaków hex, sprawdzanie `Origin` (loopback, Claude, ChatGPT i `--allow-origin`), limit ciała żądania 8 MiB.\n- **Zmiany z MCP na żywo**: Studio co ~2 s sprawdza pliki gier — cicho wczytuje zmiany, gdy nie ma niezapisanych zmian, ostrzega przy brudnym projekcie, pokazuje nowe gry i zgłasza usunięcie otwartej.\n\n### ChatGPT i tunel HTTPS\n\nChatGPT przyjmuje zdalne serwery MCP po HTTPS z endpointem `/mcp`. Serwer FLARUNO może zostać na `127.0.0.1`, a tunel wystawia go na świat:\n\n```powershell\ncloudflared tunnel --url http://127.0.0.1:8788\n```\n\nW ChatGPT dodaj własny łącznik MCP z adresem `https://<losowa-nazwa>.trycloudflare.com/mcp` i nagłówkiem `Authorization: Bearer <token>` (adres i token widać w oknie MCP Studia; przy `flaruno-mcp.exe --http` token podajesz sam).\n\n### Studio — nowy wygląd i motywy\n\n- Płaskie powierzchnie bez gradientów i zbędnych cieni, spójne promienie, segmentowe zakładki i wyraźny aktywny stan narzędzia.\n- **Motyw czarny i jasny**: przełącznik w pasku menu oraz **Widok → Motyw czarny / Motyw jasny**; wybór jest zapamiętywany i wczytuje się przed pierwszym rysowaniem okna (bez mignięcia), a scena 3D zmienia kolorystykę razem z interfejsem.\n- Układ bez nakładania i poziomego przewijania przy 1024×640 i 1440×900, czytelny przy 912×670.\n- Wszystkie dotychczasowe funkcje i skróty działają bez zmian.\n\n### Zgodność i aktualizacja\n\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.13.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — aktualizator pobiera Player i Studio, a `flaruno-mcp.exe` jest dodatkiem do wydania. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.13.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-mcp.exe",
     "size": 2315776,
     "sha256": "ee44e4fa70fb453836f4fc63367184fb68249bc93308a2a3886b8540e4818413",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.13.0/flaruno-mcp.exe",
     "downloads": 3
    },
    {
     "name": "flaruno-player.exe",
     "size": 11270656,
     "sha256": "d6a8e377531238dc650c956e4c878546fe0458b65b6cd40ca34d455f698e5f8e",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.13.0/flaruno-player.exe",
     "downloads": 5
    },
    {
     "name": "flaruno-studio.exe",
     "size": 12632576,
     "sha256": "3e5f8cce21de39d5e41c39c21cf814a288c48cde09d05ed36784e40abea7b274",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.13.0/flaruno-studio.exe",
     "downloads": 3
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 252,
     "sha256": "c464740055156154b2d57042d31ca0b6d5bce46c69f861bd7b0eb9c813d84f48",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.13.0/SHA256SUMS.txt",
     "downloads": 3
    }
   ]
  },
  {
   "tag": "v0.12.0",
   "version": "0.12.0",
   "name": "FLARUNO 0.12.0 — Znajomi jak w Robloxie",
   "title": "Znajomi jak w Robloxie: panel znajomych, dołączanie do gier i ostatnio spotkani gracze",
   "excerpt": "Wysuwany panel znajomych z zakładkami Znajomi, Zaproszenia i Dodaj, dołączanie do gier znajomych z potwierdzeniem zmiany gry, sekcja Znajomi online, lista ostatnio spotkanych graczy i wygodniejsza obsługa w grze.",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Znajomi"
   ],
   "accent": "violet",
   "emoji": "🎮",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-26T07:43:05Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.12.0",
   "body": "## FLARUNO 0.12.0 — Znajomi jak w Robloxie\n\nTo wydanie przebudowuje znajomych w FLARUNO Player na wzór Robloxa: **wysuwany panel znajomych** z zakładkami, **dołączanie do gier z potwierdzeniem zmiany gry**, sekcję **Znajomi online** i listę **Ostatnio graliście razem**. Protokół w chmurze się nie zmienił.\n\n### Panel znajomych\n\n- **Pigułka Znajomi w górnym pasku** — licznik znajomych online (zielona kropka) i czerwona plakietka liczby oczekujących zaproszeń. Otwiera panel wysuwany z prawej strony nad każdym widokiem, także w grze.\n- **Zakładka Znajomi** — wyszukiwarka (wielkość liter i polskie znaki bez znaczenia: `ł` jak `l`), przypięta sekcja **Zaproszenia do znajomych**, grupy **Grają teraz**, **Online** i **Offline** z awatarami, statusem i przyciskami **Dołącz** / **Usuń** (z potwierdzeniem).\n- **Zakładka Zaproszenia** — przychodzące (**Akceptuj** / **Odrzuć**) i wysłane (**Anuluj**).\n- **Zakładka Dodaj** — formularz `@nick` z walidacją konta w chmurze, Twój nick do zapraszania z kopiowaniem oraz **Ostatnio graliście razem**.\n- Panel zamyka się klawiszem Esc, kliknięciem tła albo krzyżykiem; niezalogowany widzi przycisk **Zaloguj się / utwórz konto**.\n\n### Dołączanie do gier\n\n- **Dołącz** uruchamia tę samą grę i wchodzi do jej pokoju (pokój = identyfikator gry).\n- W katalogu gra startuje od razu, a przy tej samej grze Player tylko wznawia wspólny pokój z komunikatem.\n- Przy innej grze pojawia się okno **Dołączyć do gry „Tytuł”?** z ostrzeżeniem, jaką grę opuścisz: **Zmień grę i dołącz** / **Zostań**. Esc i kliknięcie tła zamykają tylko okno.\n- **Sekcja Znajomi online** na stronie Odkrywaj pokazuje karty gier znajomych z przyciskiem **Dołącz**.\n- **Ostatnio graliście razem** — gracze spotkani w pokojach multiplayera są zapamiętywani lokalnie (do 24) i można ich dodać jednym kliknięciem.\n\n### W grze i w pauzie\n\n- Przycisk **Znajomi** na górnym pasku gry otwiera panel i automatycznie pauzuje grę; w pauzie działa osobny przycisk **Znajomi** z licznikiem online.\n- Esc w grze zamyka panel lub okno i zostawia pauzę (gra nie wznawia się przypadkiem); w pauzie klawisze nie sterują postacią, więc Spacja i Enter obsługują przyciski (np. **Wróć do gry**).\n- Widok **Znajomi** w menu po lewej został przebudowany: wyszukiwarka, podsumowanie (online / w grze / offline), **Znajomi online**, **Ostatnio graliście razem** i poradnik.\n\n### Zgodność i aktualizacja\n\n- Protokół znajomych w chmurze bez zmian (`friends.js`): retained `flaruno/v1/friends/<nick>`, `flaruno/v1/friend-requests/<do>/<od>`, `flaruno/v1/friend-events/<do>/<od>`, `flaruno/v1/presence/<nick>` — znajomi z 0.11.0 i 0.12.0 widzą się nawzajem.\n- Stare zapisy `game.json`, stare profile, konta bez e-maila, skrypty i multiplayer działają bez zmian.\n- **Wysyłka e-maili przez Brevo nadal nieaktywna** w tym wydaniu (brak klucza API i zweryfikowanego nadawcy w kompilacji) — ekrany i logika są gotowe.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.12.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11225600,
     "sha256": "6d68174db45b70bb694a1bcc6319a780af6e3a805c2afdbc2adfcdae33a014f6",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.12.0/flaruno-player.exe",
     "downloads": 5
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11111936,
     "sha256": "fb72c97a1b1e4939a174e857aa9c71dfa45505ed4e9924649d9ff0f2b0587e39",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.12.0/flaruno-studio.exe",
     "downloads": 4
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 172,
     "sha256": "d7596a591fc9c5bacb6f50ded995cef82314617fefeb4ae171a2cf6cfb028bbe",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.12.0/SHA256SUMS.txt",
     "downloads": 3
    }
   ]
  },
  {
   "tag": "v0.11.0",
   "version": "0.11.0",
   "name": "FLARUNO 0.11.0",
   "title": "Znajomi w Playerze: zaproszenia, status online i dołączanie do gier",
   "excerpt": "Nowa zakładka Znajomi w FLARUNO Player: zapraszanie po nicku po małpce, akceptowanie i odrzucanie zaproszeń, status online i „gra teraz w…”, przycisk Dołącz do gry znajomego oraz dodawanie znajomych z listy graczy w HUD.",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Znajomi"
   ],
   "accent": "violet",
   "emoji": "🤝",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-25T08:27:44Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.11.0",
   "body": "## FLARUNO 0.11.0 — Znajomi w Playerze\n\nTo wydanie dodaje **znajomych** w FLARUNO Player: zapraszanie po nicku po małpce, akceptowanie i odrzucanie zaproszeń, status online i „gra teraz w…”, dołączanie do gier znajomych oraz dodawanie znajomych z listy graczy w HUD.\n\n### Znajomi w Playerze\n\n- **Nowa zakładka Znajomi** w menu po lewej (z czerwoną plakietką liczby oczekujących zaproszeń) — lista znajomych, zaproszenia przychodzące i wysłane, poradnik oraz Twój nick do zapraszania.\n- **Dodawanie po nicku po małpce** — wpisz np. `@malpa_kuba` i kliknij **Zaproś**. Player sprawdza konto w chmurze (`flaruno/v1/account/<nick>`), a gdy konta nie ma, gdy to Ty, gdy osoba już jest znajomym albo zaproszenie czeka — pokazuje czytelny komunikat.\n- **Zaproszenia** — przychodzące można **Zaakceptować** lub **Odrzucić**, wysłane **Anulować**. Po akceptacji osoba od razu trafia na listy obu graczy.\n- **Status znajomych** — zielona kropka **Online w Playerze**, złota **Gra teraz w „…”** z przyciskiem **Dołącz**, szara **Offline**. Obecność jest wysyłana co 10 s i wygasa po 30 s bez odświeżenia; wylogowanie i zamknięcie Playera czyszczą ją od razu (testament MQTT).\n- **Dołącz do gry znajomego** — przycisk **Dołącz** uruchamia tę samą grę i wchodzi do jej pokoju w chmurze. Player szuka gry wśród lokalnych i pobranych z chmury, w razie potrzeby odświeża katalog; gdy gry nie ma (np. nieopublikowana gra znajomego), podpowiada, żeby poprosić o publikację albo plik `game.json`.\n- **Usuwanie** — dwustopniowe potwierdzenie (**Usuń** → **Usuń** / **Anuluj** / Esc); osoba znika u obu graczy.\n- **W grze** — w liście graczy w HUD przy nieznajomym jest **Dodaj do znajomych**, przy osobie, która Cię zaprosiła — **Akceptuj**, a znajomi mają plakietkę **Znajomy** (wysłane zaproszenie — **Zaproszono**).\n\n### Co nowego pod spodem\n\n- Nowy moduł `apps/web/player/friends.js`: klient MQTT oparty na retained wiadomościach `flaruno/v1/friends/<nick>`, `flaruno/v1/friend-requests/<do>/<od>`, `flaruno/v1/friend-events/<do>/<od>` i `flaruno/v1/presence/<nick>`, z ponownym łączeniem (1/2/4/8/15 s), dociąganiem stanu z chmury po połączeniu i buforowaniem listy w `localStorage`.\n- Obecność zawiera informację o grze (`setGame`), więc znajomi widzą „Gra teraz w…” bez dodatkowego kanału.\n\n### Zgodność i aktualizacja\n\n- Stare zapisy `game.json`, stare profile, konta bez e-maila, skrypty i multiplayer działają bez zmian.\n- **Wysyłka e-maili przez Brevo nadal nieaktywna** w tym wydaniu (brak klucza API i zweryfikowanego nadawcy w kompilacji) — ekrany i logika są gotowe.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.11.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11214848,
     "sha256": "48b136778c4919877ea19e4028c16f7fb8596573a1cbc6d82cc7da2e2ea04111",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.11.0/flaruno-player.exe",
     "downloads": 1
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11108864,
     "sha256": "4b9c3a4445a10ac2dbd34988a2db6c083d1833bebfc8256ac5817e8835a3a45a",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.11.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 172,
     "sha256": "bdacc0295774750af2c15c6ffb4f6823b1a33ed759df24e5b0b6838be6b55364",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.11.0/SHA256SUMS.txt",
     "downloads": 1
    }
   ]
  },
  {
   "tag": "v0.10.0",
   "version": "0.10.0",
   "name": "FLARUNO 0.10.0",
   "title": "Skrypty w stylu Robloxa, szybsze granie i konta z e-mailem",
   "excerpt": "Skrypty w stylu Robloxa w JavaScript i Lua, edytor z autouzupełnianiem API, części tworzone przez skrypty z kolizjami, adaptacyjna wydajność oraz konta z opcjonalnym e-mailem.",
   "tags": [
    "Wydania",
    "Player",
    "Studio",
    "Skrypty",
    "Konta",
    "Wydajność"
   ],
   "accent": "violet",
   "emoji": "🚀",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-24T21:14:33Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.10.0",
   "body": "## FLARUNO 0.10.0 — Skrypty w stylu Robloxa, szybsze granie i konta z e-mailem\n\nTo wydanie łączy nowości **0.9.0** (konta z e-mailem) i **0.10.0** (skrypty oraz wydajność).\n\n### Skrypty w stylu Robloxa (Player i Studio)\n\n- **Usługi i obiekty**: `game.GetService(\"Players\")` / `game:GetService(\"Players\")` — Workspace, Players, Lighting, ReplicatedStorage, ServerScriptService, StarterGui, RunService; `Instance.new(\"Part\")`, `\"Folder\"`, `\"BindableEvent\"`, `\"RemoteEvent\"`, `\"StringValue\"`, `\"NumberValue\"`, `\"BoolValue\"`.\n- **Części w świecie**: `Name`, `Parent`, `Position`, `Size`, `Color`, `Transparency`, `Anchored`, `CanCollide` — części tworzone przez skrypty są renderowane i mają kolizje w Playerze oraz w teście Play/Stop; zmiany działają w locie, a `Destroy()` usuwa część.\n- **Vector3 i Color3** z operatorami (Lua) i metodami (JS): `Vector3.new`, `Color3.fromRGB`, `fromHex`, `ToHex`, `Magnitude`, `Unit` i inne.\n- **Zdarzenia**: `Connect`, `Once`, `Wait`, `Fire`, `ChildAdded`, `ChildRemoved`, `Destroying`, `Changed`, `GetPropertyChangedSignal`, `Players.PlayerAdded` / `PlayerRemoving` (zdalni gracze w multiplayerze; lokalny gracz na starcie), `RunService.Heartbeat/Stepped/RenderStepped`, `RemoteEvent` (`FireServer`/`FireClient`/`FireAllClients`, `OnServerEvent`/`OnClientEvent`).\n- **Zadania**: `task.wait(s)` (Promise w JS, wstrzymanie wątku w Lua), `task.spawn`, `task.delay`, `task.defer`, `task.cancel`; każdy skrypt i callback Lua działa w osobnym wątku, więc czekanie nie blokuje gry.\n- **Pozostałe**: `print`, `warn`, `script`, `workspace`, `require(\"Nazwa\")` (JS i Lua, także ModuleScript), `FindFirstChild`, `WaitForChild`, `GetChildren`, `GetDescendants`, `IsA`, `Destroy` i inne.\n- **Stare API i stare skrypty działają bez zmian** — można łączyć je z nowym API w jednym skrypcie.\n\n### Edytor skryptów w Studiu\n\n- **Autouzupełnianie API** z opisami — podpowiedzi w trakcie pisania, po `game.GetService(\"` lista usług; **Ctrl+Spacja** otwiera pełną listę, strzałki wybierają, **Tab/Enter** wstawia, **Esc** zamyka.\n- **Automatyczne domykanie** nawiasów i cudzysłowów, mądry Backspace, **Enter** z wcięciem nowej linii, **Ctrl+/** komentuje lub odkomentowuje zaznaczone linie.\n- Kolorowanie nowego API, zaktualizowane przykłady dla Script/LocalScript/ModuleScript, numer linii przy błędzie składni Lua, poprawiona pomoc API w Inspektorze → Skrypty.\n\n### Wydajność grania\n\n- Szybsze sprawdzanie kolizji bloków (numeryczne klucze zamiast łączenia tekstów) i rzadsze aktualizacje macierzy nieruchomych obiektów (bloki, teren, modele, części skryptów).\n- Monety daleko od gracza nie są co klatkę animowane ani sprawdzane.\n- **Adaptacyjna rozdzielczość**: przy spadku płynności gra obniża pixelRatio (do 0.75), a przy zapasie mocy podnosi z powrotem; pomiary przy karcie w tle są pomijane.\n- Szybsze próbkowanie wysokości terenu i mniej tymczasowych obiektów w pętli gry (kamera).\n\n### Konta z e-mailem (z 0.9.0)\n\n- Opcjonalny e-mail na koncie: potwierdzenie 6-cyfrowym kodem, dodawanie i zmiana w panelu konta oraz logowanie kodem z e-maila (z opcjonalną zmianą hasła).\n- Walidacja i normalizacja adresów, zgodność ze starymi profilami i kontami bez e-maila.\n- **Uwaga:** w tym wydaniu wysyłka e-maili przez Brevo nie jest jeszcze aktywna (brak klucza API w kompilacji) — ekrany i logika są gotowe, a wysyłka zostanie włączona w kolejnym wydaniu po skonfigurowaniu nadawcy.\n\n### Zgodność i aktualizacja\n\n- Stare zapisy `game.json`, stare profile, konta bez e-maila oraz stare skrypty JavaScript/Lua działają bez zmian.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.10.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11202560,
     "sha256": "36f39d9311f9da023e5e5a5bac369fadba3b4f9ac003501bbb0b7f1ff29fd962",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.10.0/flaruno-player.exe",
     "downloads": 2
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11108864,
     "sha256": "2e7fdc773c381d63792f68c772503dfab6534ac139c877a6e3c240426404c769",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.10.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 170,
     "sha256": "f8afc1a83702645e6474d5e541c1cdaca78ec0cc3f78885dd046067ad7145501",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.10.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.8.0",
   "version": "0.8.0",
   "name": "FLARUNO 0.8.0",
   "title": "Nowy wygląd graczy i ulepszony Player",
   "excerpt": "Zaokrąglone postacie z twarzą, włosami i plecakiem, animacje chodu, skoku i lądowania, palety strojów z nicku po małpie oraz odświeżony katalog, HUD i czat w Playerze.",
   "tags": [
    "Wydania",
    "Player"
   ],
   "accent": "pink",
   "emoji": "🧑‍🚀",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-23T09:13:18Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.8.0",
   "body": "## FLARUNO 0.8.0 — Nowy wygląd graczy i ulepszony Player\n\n### Player\n\n- **Nowy wygląd graczy** — strój, kolory, skóra i włosy postaci wynikają z palety przypisanej do nicku po małpie (`palettes.js`: 8 strojów, odcienie skóry i włosów). Dzięki temu ta sama osoba wygląda tak samo u wszystkich graczy, a jej kolory widać też w liście graczy i w awatarze konta.\n- **Dopracowana postać** — zaokrąglone bryły z miękkim cieniowaniem, twarz (oczy z błyskiem, brwi, uśmiech, rumieńce), włosy z grzywką, bluza z plecakiem, szelkami i emblematem, rękawy z mankietami i dłońmi, nogawki oraz buty z podeszwą i sznurówką. Pod postacią jest miękki cień, a lokalny gracz ma dodatkowo pierścień w kolorze swojego stroju.\n- **Animacje** — chód i bieg (praca rąk i nóg, kołysanie), skok, sprężyste przygięcie przy lądowaniu oraz delikatny oddech na postoju. Plakietka nad głową ma akcentową kropkę, gradient i cień, a nick zwykły i `@nick po małpie` są czytelne z daleka.\n- **Katalog gier** — karty mają tag motywu (Natura, Skarb, Neon…), autora z awatarem w kolorach jego postaci oraz plakietkę źródła (**Chmura** / **Lokalna**), a liczniki odmieniają się poprawnie (1 gra, 2 gry, 5 gier). Karuzela polecanych światów sama przewija się co ok. 7 s i pauzuje na hover/fokus, przy otwartym oknie lub grze oraz przy ograniczeniu animacji.\n- **Filtry i wyszukiwanie** — nad siatką gier są filtry **Wszystkie**, **Oficjalne**, **Społeczność** i **Z chmury**; wyszukiwarka reaguje na **Ctrl+K** oraz klawisz **/** (także z innego widoku), a pusty wynik pokazuje podpowiedź.\n- **Szczegóły gry** — modal ma baner w kolorze motywu, emoji, autora, źródło, tryb i tabelę faktów (gra, źródło, autor, tryb, sterowanie); zamyka się przyciskiem **×**, kliknięciem tła lub **Esc**.\n- **HUD gry** — pasek postępu monet podświetla się i rośnie po zdobyciu monety („bump”), pokazuje stan ukończenia celu oraz liczbę monet; przycisk **online** otwiera listę graczy w pokoju z awatarami w kolorach ich postaci, znacznikiem **Ty** i informacją o braku połączenia; podpowiedź sterowania (klawisze w stylu `WASD`, `Spacja`, `Shift`, `Mysz`, `Enter`, `Esc`) znika automatycznie po ok. 9 s i wraca przy nowej grze.\n- **Pauza i czat** — ekran pauzy pokazuje statystyki (monety/cel, gracze online) oraz rozpiskę klawiszy; czat działa z **Enter**, lista graczy zamyka się pierwsza przy **Esc**, a komunikaty w grze (np. o zebranej monecie) pojawiają się pod górnym paskiem.\n- **Dopracowane UI** — awatary w sidebarze i w koncie w kolorach palety, czytelny fokus klawiatury, brak poziomego paska przewijania oraz układ dostosowany do węższych okien (chowanie skrótu Ctrl+K, podpisów w pasku gry i zwijanie klawiszy pauzy do jednej kolumny).\n\n### Studio\n\n- Podbita wersja do **0.8.0** — pełna zgodność z grami i skryptami zapisanymi wcześniej (bez zmian w działaniu).\n\n### Zgodność\n\n- Stare zapisy `game.json` (bez modeli, terenu i skryptów z Eksploratora) oraz stare skrypty JavaScript/Lua działają bez zmian. Nowe gry i skrypty są w pełni kompatybilne z wersją 0.7.0.\n\n### Aktualizacja\n\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.8.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11080192,
     "sha256": "17e3082982bdf2bc6ad7cbce6d5296486458f3d1ce6c9097436a0f102062da40",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.8.0/flaruno-player.exe",
     "downloads": 3
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11075584,
     "sha256": "88cd78470cb68d374a088df46f2ef1c78800c11a7c4ec3ae47dcce276021dc2c",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.8.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 170,
     "sha256": "991d0b97fe4cac285e613f80064bc0eca487d34528603eb1b04335e4185605dc",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.8.0/SHA256SUMS.txt",
     "downloads": 3
    }
   ]
  },
  {
   "tag": "v0.7.0",
   "version": "0.7.0",
   "name": "FLARUNO 0.7.0",
   "title": "Eksplorator jak w Roblox Studio i skrypty w usługach",
   "excerpt": "Drzewo usług Workspace, Players, Lighting, ReplicatedStorage, ServerScriptService i StarterGui, skrypty Script, LocalScript i ModuleScript w JavaScript i Lua oraz wspólny runtime w Playerze.",
   "tags": [
    "Wydania",
    "Studio",
    "Player",
    "Skrypty"
   ],
   "accent": "blue",
   "emoji": "🗂️",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-22T09:33:40Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.7.0",
   "body": "## FLARUNO 0.7.0 — Eksplorator jak w Roblox Studio i skrypty w usługach\n\n### Studio\n- **Nowy Eksplorator** — drzewo „Świat” z usługami **Workspace**, **Players**, **Lighting**, **ReplicatedStorage**, **ServerScriptService** i **StarterGui**: ikony, liczniki, zwijanie usług oraz wyszukiwarka filtrująca usługi i ich dzieci. Workspace pokazuje obiekty sceny (bloki, monety, modele) i informację o terenie, Players — `LocalPlayer` w trakcie testu, Lighting — źródła światła, a usługi skryptowe — swoje skrypty (w ServerScriptService także stare skrypty globalne).\n- **Script, LocalScript i ModuleScript** w JavaScript i Lua — dodawanie przyciskiem **+** w nagłówku Eksploratora (wybór języka i typu; skrypt trafia do zaznaczonej usługi lub do właściwej domyślnej), menu kontekstowe (PPM), zmiana nazwy (F2 albo Inspektor), duplikowanie (Ctrl+D), przenoszenie między usługami, włączanie/wyłączanie, usuwanie (Del, z potwierdzeniem przy niepustym kodzie) i unikalne nazwy.\n- **Edytor skryptów** — aktywny skrypt widać na chipie (np. `ReplicatedStorage › Moduł`), edytor pokazuje język skryptu, przykłady zależą od typu skryptu, a sprawdzanie składni działa jak wcześniej. Stare skrypty globalne są nadal dostępne jako „Skrypty globalne”.\n- **Inspektor** — właściwości skryptu (nazwa, typ, język, usługa-rodzic, przełącznik włączony) oraz opis usługi po jej kliknięciu.\n- **Play/Stop** — przed startem Studio sprawdza składnię skryptów (przy błędzie otwiera winny skrypt i pokazuje komunikat), w czasie testu w Players widać `LocalPlayer`, a skrypty z Eksploratora działają razem ze starymi. Błędy skryptów trafiają do Konsoli z nazwą skryptu, typem i językiem.\n- **Ulepszone UI** — odświeżony ciemny, zadokowany edytor z fioletowym akcentem, zielonym przyciskiem Play, paskiem dokumentu i dopracowanymi panelami.\n- **Zapis i publikacja** — `game.json` i katalog chmury zawierają teraz `scriptItems` (nowe skrypty) obok starych pól `scripts`.\n\n### Player\n- **Wspólny runtime skryptów** — Script i LocalScript uruchamiają się na starcie (po starych skryptach globalnych), a ModuleScript jest ładowany przez `require(\"Nazwa\")` / `game.require(\"Nazwa\")` (JavaScript: `module.exports`, Lua: `return`). Błędy skryptów pojawiają się na czacie gry z nazwą skryptu.\n- Pełna zgodność ze starszymi zapisami i skryptami globalnymi JavaScript/Lua.\n\n### Aktualizacja\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.7.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11184640,
     "sha256": "3bbfc271f0885cb20d37e21f95128d744c2817dd6516fc1be3d7d9c638381292",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.7.0/flaruno-player.exe",
     "downloads": 2
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11145728,
     "sha256": "78b401c913ec2de623ef399068cb6a2cd795ab8b94b28fdf96714ea3e23fd579",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.7.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 172,
     "sha256": "7d52bfc4ddc73d41271a516fa884c53fc769f9bc9f67d8ec6400d5d09e6390bf",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.7.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.6.0",
   "version": "0.6.0",
   "name": "FLARUNO 0.6.0",
   "title": "Edytor 3D dla twórców: Move/Rotate/Scale, modele, teren",
   "excerpt": "Gizmo 3D do przesuwania, obracania i skalowania, 7 kształtów modeli z kolizją, Terrain Editor z pędzlami, edytor skryptów, test Play/Stop i publikowanie gier w chmurze.",
   "tags": [
    "Wydania",
    "Studio",
    "Player"
   ],
   "accent": "cyan",
   "emoji": "🧱",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-22T07:49:57Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.6.0",
   "body": "## FLARUNO 0.6.0 — edytor 3D dla twórców\n\n### Studio\n- **Move, Rotate, Scale** — własne gizmo 3D dla modeli, monet i bloków: przesuwanie po osiach i swobodne w poziomie, obrót pierścieniami X/Y/Z, skalowanie pojedynczych osi lub wszystkich naraz. Cofnij (Ctrl+Z), duplikowanie (Ctrl+D), usuwanie (Del).\n- **Bloki i modele 3D** — 7 kształtów modeli (sześcian, kula, walec, stożek, piramida, klin, torus) z nazwą, kolorem, obrotem, skalą i kolizją (solidna bryła). Modele można dodawać z Toolboxa i edytować w panelu właściwości.\n- **Terrain Editor** — heightmapa 25×25 z pędzlami: Podnieś, Obniż, Wygładź i Maluj (rozmiar 1–5, siła 0,2–1,5). Teren tworzy się przy pierwszym malowaniu, a całe pociągnięcie cofa jedno Ctrl+Z.\n- **Edytor skryptów** — zakładka w dolnym panelu z osobnymi edytorami JavaScript i Lua (Fengari): numery linii, kolorowanie składni, Tab = 2 spacje, sprawdzanie składni, przykłady i przycisk „Testuj” (Ctrl+Enter).\n- **Play / Stop** — test gry od razu w oknie Studia: fizyka (WASD, Spacja, Shift, mysz), monety, modele, teren, kolizje i skrypty JS/Lua. Esc lub Stop kończy test.\n- **Eksplorator i Właściwości** — drzewo świata z wyszukiwarką (bloki, monety, modele) oraz panel właściwości zaznaczonego obiektu.\n- **Zapis i publikowanie gier** — zapis lokalny oraz publikacja w katalogu FLARUNO w chmurze (MQTT, retained `flaruno/v1/catalog/<id>`). Gra zapisuje bloki, monety, modele, teren, skrypty, punkt startowy i cel.\n\n### Player\n- Renderuje **modele 3D** i **teren** opublikowanych i lokalnych gier; solidne modele blokują gracza, a po terenie można chodzić.\n- Katalog **łączy gry lokalne z grami z chmury** (plakietka „z chmury”), a opublikowane gry uruchamiają się od razu z pobranymi danymi.\n- Zgodność ze starszymi zapisami gier (`models` i `terrain` mają wartości domyślne).\n\n### Aktualizacja\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.6.0 przy sprawdzaniu aktualizacji.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11121152,
     "sha256": "b74f86a0c44109ae6a65bf282577b428568abfb9a14b598a099173ca7eb4e01b",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.6.0/flaruno-player.exe",
     "downloads": 2
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11063808,
     "sha256": "1325de581db8ce195d34e3b75b8563630acfabfcbeddfba4308cf1b2d8d82c6f",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.6.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 172,
     "sha256": "123d0a1302eb892ab7a951420b007bfacdfa664cd51c94033d001a88658258db",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.6.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.5.0",
   "version": "0.5.0",
   "name": "FLARUNO 0.5.0",
   "title": "Multiplayer i konta w chmurze — bez serwera",
   "excerpt": "Automatyczny multiplayer bez hostowania serwera, konta graczy w chmurze z hasłem liczącym się tylko lokalnie, wspólny czat i obecność oraz lżejsze wydanie bez flaruno-server.exe.",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Konta"
   ],
   "accent": "green",
   "emoji": "📡",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-21T05:23:53Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.5.0",
   "body": "## Co nowego w 0.5.0\n\n- **Multiplayer działa automatycznie** — bez hostowania serwera i bez wpisywania adresów. Po wejściu do gry Player sam łączy się z chmurą i pokazuje pozostałych graczy w tej samej grze oraz wspólny czat.\n- **Konta w chmurze** — rejestracja i logowanie (nick widoczny w grze + unikalny nick po małpie + hasło) działa na każdym komputerze. Hasło nigdy nie opuszcza komputera: w chmurze jest tylko sól i hash PBKDF2-SHA256 (120 000 iteracji).\n- **Bez serwera** — Player nie ma już przycisku hostowania, ustawień serwera ani wbudowanego serwera. Wydanie zawiera tylko `flaruno-player.exe` i `flaruno-studio.exe`; `flaruno-server` zostaje w źródłach jako dawny serwer.\n- **Obecność i czat** — pozycje i obrót postaci (~12 razy na sekundę, płynna interpolacja), czat z limitem 3 wiadomości na 4 s i 200 znakami, komunikaty dołączania/wychodzenia, licznik online, automatyczne ponowne łączenie po utracie sieci.\n- **Aktualizacje** — pobieranie z GitHub Releases z weryfikacją SHA-256 z `SHA256SUMS.txt`. Aktualizator z 0.4.0 pomija brakujący `flaruno-server.exe` i podmienia Playera oraz Studio.\n\n## Ważne\n\n- Konta z 0.4.0 zapisane w `accounts.json` nie są przenoszone — trzeba założyć konto jeszcze raz.\n- Multiplayer i konta korzystają z publicznego brokera MQTT (HiveMQ, QoS 0, bez SLA). Tematy są publiczne: nie używaj ważnych haseł, a nick w grze można podszyć.\n- Świat i monety są liczone lokalnie u każdego gracza; wspólne są pozycje graczy i czat.\n\n## Pliki\n\n- `flaruno-player.exe`\n- `flaruno-studio.exe`\n- `SHA256SUMS.txt`\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 11046400,
     "sha256": "bad018db5725b3b59f0418fc49491c52c28f668d26903904d269286bdd821839",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.5.0/flaruno-player.exe",
     "downloads": 2
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11025408,
     "sha256": "df075b5361cbbbe2400c306a4e779255a24fbf7cd0f01a23c646ff201b502c16",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.5.0/flaruno-studio.exe",
     "downloads": 2
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 170,
     "sha256": "2a36b6cb2cd464f2863636fbb0780a44ac4a2c331641e093157e2e260eafea92",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.5.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.4.0",
   "version": "0.4.0",
   "name": "FLARUNO 0.4.0",
   "title": "Konta z dwoma nickami i pewniejszy multiplayer",
   "excerpt": "Konta graczy z dwoma nickami (zwykły może się powtarzać, po małpie jest unikalnym loginem), dwa wiersze nad głową, czat z pełną tożsamością i poprawki łączenia.",
   "tags": [
    "Wydania",
    "Player",
    "Konta",
    "Multiplayer"
   ],
   "accent": "gold",
   "emoji": "🪪",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-20T07:47:35Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.4.0",
   "body": "# FLARUNO 0.4.0 — konta z dwoma nickami i pewniejszy multiplayer\n\n## Konta graczy: logowanie i rejestracja\n- W Playerze zamiast samego nicku jest teraz **konto z dwoma nickami** i hasłem:\n  - **Nick** — zwykły nick widoczny w grze i na czacie; **może się powtarzać**,\n  - **Nick po małpie** (`@nick`) — **unikalny login**, nie może się powtarzać\n    (wielkość liter nie ma znaczenia); w formularzu jest przycisk **Wylosuj**,\n  - **Hasło** — min. 4 znaki, zapisywane na serwerze tylko jako hash z losową solą.\n- Konto klikasz w lewym dolnym rogu: widać oba nicki, można się wylogować.\n- Stary profil z jednym nickiem jest podpowiadany przy zakładaniu konta.\n- Konta trzyma serwer multiplayer: wbudowany zapisuje je w `Dokumenty\\FLARUNO\\accounts.json`,\n  samodzielny `flaruno-server.exe` w `flaruno-accounts.json` obok programu\n  (albo pod `--accounts <plik>` / `FLARUNO_ACCOUNTS`).\n- W oknie logowania jest link **Zmień serwer kont** — można od razu wskazać serwer znajomego.\n- Nowe endpointy serwera: `POST /api/register` i `POST /api/login`.\n\n## Multiplayer\n- Gracze widzą się nawzajem z **dwoma wierszami nad głową**: zwykły nick i `@nick po małpie`.\n- Czat pokazuje wpisy jako `Kuba (@kuba_malpa): wiadomość`, a komunikaty dołączenia/wyjścia\n  też zawierają oba nicki.\n- Drugie okno Playera sprawdza `/health`, zanim uzna port 8787 za zajęty — pewniej łączy się\n  z serwerem działającym już w innym oknie.\n- `/health` zwraca dodatkowo liczbę kont.\n\n## Aktualizacja\n- FLARUNO 0.3.0 samo zaproponuje aktualizację do 0.4.0 (weryfikacja SHA-256 z `SHA256SUMS.txt`).\n- Pliki wydania: `flaruno-player.exe`, `flaruno-studio.exe`, `flaruno-server.exe`, `SHA256SUMS.txt`.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 12672512,
     "sha256": "235564f489e0fba2c577e987dd7aa9a5d3fa4c52c7804aa9ff3e06ab8a6ac955",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.4.0/flaruno-player.exe",
     "downloads": 3
    },
    {
     "name": "flaruno-server.exe",
     "size": 2353152,
     "sha256": "7324279c77fe3123923e97ea6588454977f5bdacbd50495903f73e08bf3e4b6d",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.4.0/flaruno-server.exe",
     "downloads": 3
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11071488,
     "sha256": "13d1b28ada00b9fb9f2d6cf83949daa67f4cb00790f8204175b07c8767d7276d",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.4.0/flaruno-studio.exe",
     "downloads": 3
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 255,
     "sha256": "b0d69abb3a365b842de46b440d38dc6da7416a5c87a224db4b127389328a3f68",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.4.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.3.0",
   "version": "0.3.0",
   "name": "FLARUNO 0.3.0",
   "title": "Blockverse zmienia się w FLARUNO",
   "excerpt": "Nowa marka, nowe pliki .exe, nowy wygląd Playera w stylu game store'u i nowoczesny edytor 3D Studia z pływającymi panelami oraz automatyczne przenoszenie danych z Dokumenty\\Blockverse.",
   "tags": [
    "Wydania",
    "Player",
    "Studio"
   ],
   "accent": "violet",
   "emoji": "✨",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-20T06:18:35Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.3.0",
   "body": "# FLARUNO 0.3.0\n\nBlockverse zmienia nazwę na **FLARUNO** — nowa marka, nowy wygląd i nowe pliki.\n\n## Co nowego\n\n- **Nowa nazwa i pliki**: `flaruno-player.exe`, `flaruno-studio.exe`, `flaruno-server.exe`. Dane przenoszą się automatycznie z `Dokumenty\\Blockverse` do `Dokumenty\\FLARUNO` przy pierwszym uruchomieniu.\n- **FLARUNO Player — interfejs w stylu game store'u**: granatowo-fioletowe zaokrąglone okno, sidebar z logo, nawigacją, listą „Szybki start” i profilem gracza, pasek wyszukiwania oraz karuzela polecanych światów (środkowa karta powiększona, sąsiednie wystają po bokach). Okładki gier generują się z gradientów i emoji, więc katalog działa bez internetu.\n- **FLARUNO Studio — nowoczesny edytor 3D**: widok sceny na całoekranie i pływające szklane panele — górny pasek z zakładkami **Scena / Skrypty**, lewy **Eksplorator sceny** z wyszukiwarką, paletą kolorów i licznikami, prawy **Inspektor** z sekcjami opisu, punktu startowego i sterowania, dolny pływający pasek narzędzi (Buduj / Moneta / Usuń / Cofnij / Wyśrodkuj).\n- **Nowa ikona aplikacji** — fioletowy znak FLARUNO z literą F i sześciokątem.\n- **Poprawki i stabilność**: wyświetlanie niezapisanych zmian, wybór gier z listy bez przypadkowego resetu sceny, lepsze dopasowanie pasków narzędzi do mniejszego okna.\n\n## Bez zmian (działa dalej)\n\n- Multiplayer przez WebSocket (pokoje per gra, synchronizacja pozycji, wspólny czat) — wbudowany serwer w Playerze i samodzielny `flaruno-server.exe`.\n- Automatyczne aktualizacje z weryfikacją SHA-256.\n- Skrypty gier w JavaScript i Lua (Fengari).\n\n## Pobieranie\n\nPobierz wszystkie pliki wydania i trzymaj je w jednym folderze:\n\n- `flaruno-player.exe` — katalog i granie,\n- `flaruno-studio.exe` — edytor 3D,\n- `flaruno-server.exe` — opcjonalny serwer multiplayer,\n- `SHA256SUMS.txt` — sumy kontrolne.\n\nPliki nie są podpisane certyfikatem — Windows SmartScreen może wyświetlić ostrzeżenie przy pierwszym uruchomieniu. Aktualizator sprawdza zgodność plików z `SHA256SUMS.txt`.\n",
   "prerelease": false,
   "assets": [
    {
     "name": "flaruno-player.exe",
     "size": 12276224,
     "sha256": "f11457cbd3943c9f653c4c09d7540c8699b6a46b535796404f5918b3058c576e",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.3.0/flaruno-player.exe",
     "downloads": 4
    },
    {
     "name": "flaruno-server.exe",
     "size": 1800192,
     "sha256": "7b7ca8f41c46f6b413b18950cca65574895eec8c5fd2e1f570657f96fc34b5a4",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.3.0/flaruno-server.exe",
     "downloads": 1
    },
    {
     "name": "flaruno-studio.exe",
     "size": 11051520,
     "sha256": "c4041f8c9e15d7ba983a23266c71fcee58f6d438ab34febf3d360df5d0be5d68",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.3.0/flaruno-studio.exe",
     "downloads": 1
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 255,
     "sha256": "88e564eec61141df5e67543a6df4a841075ff5c2196db4be2e25b05b8941e598",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.3.0/SHA256SUMS.txt",
     "downloads": 2
    }
   ]
  },
  {
   "tag": "v0.2.0",
   "version": "0.2.0",
   "name": "Blockverse 0.2.0",
   "title": "Pierwsze publiczne wydanie Blockverse",
   "excerpt": "Start platformy: Blockverse Player z katalogiem gier i graniem 3D, Blockverse Studio z edytorem bloków i skryptami JavaScript/Lua, multiplayer i automatyczne aktualizacje.",
   "tags": [
    "Wydania",
    "Player",
    "Studio",
    "Multiplayer",
    "Skrypty"
   ],
   "accent": "blue",
   "emoji": "🎉",
   "pinned": false,
   "kind": "release",
   "date": "2026-12-19T11:18:01Z",
   "htmlUrl": "https://github.com/HyperZmylka/flaruno/releases/tag/v0.2.0",
   "body": "Pierwsze publiczne wydanie platformy **Blockverse**: Player, Studio i serwer multiplayera.\n\n## Co nowego\n\n- **Blockverse Player** (`blockverse-player.exe`) — katalog gier, nick, granie w światy 3D (WASD, mysz, skok, bieg, czat), ustawienia serwera multiplayer i automatyczne aktualizacje.\n- **Blockverse Studio** (`blockverse-studio.exe`) — edytor 3D: budowanie bloków, monety, punkt startowy, skrypty JavaScript i Lua oraz „Zapisz i zagraj” (od razu otwiera Player z grą).\n- **Multiplayer** (`blockverse-player.exe` z wbudowanym serwerem lub samodzielny `blockverse-server.exe`) — osobny pokój na każdą grę, pozycje i obroty innych graczy (15 Hz), wspólny czat z limitem wiadomości, licznik graczy online, automatyczne łączenie i wznawianie połączenia.\n- **Aktualizacje** — obie aplikacje sprawdzają najnowsze wydanie na GitHubie; przycisk z wersją (`v0.2.0`) pokazuje opis zmian i instaluje aktualizację po weryfikacji SHA-256.\n- **Skrypty** — JavaScript oraz Lua (Fengari) z obsługą błędów.\n\n## Pobieranie\n\nPobierz wszystkie pliki `.exe` z tego wydania do jednego folderu i uruchom `blockverse-player.exe` lub `blockverse-studio.exe`.\n\n- `SHA256SUMS.txt` zawiera sumy kontrolne plików.\n- Pliki `.exe` nie są podpisane certyfikatem — Windows SmartScreen może ostrzec przy pierwszym uruchomieniu (Więcej informacji → Uruchom mimo to).\n- Przy pierwszym hostowaniu w sieci LAN Windows zapyta o dostęp zapory — trzeba zezwolić w sieciach prywatnych.\n\n## Multiplayer w skrócie\n\n- **Ten sam komputer:** nic nie ustawiasz — Player sam uruchamia wbudowany serwer na `0.0.0.0:8787`, drugie okno Playera łączy się automatycznie.\n- **LAN:** host klika **Serwer → Hostuj serwer** i podaje znajomym adres `ws://<IP-hosta>:8787/ws`; znajomi wpisują go w **Serwer** i grają w tę samą grę.\n- **Internet:** przekieruj port TCP `8787` na routerze albo uruchom `blockverse-server.exe` na serwerze/VPS.\n\nWięcej szczegółów: [README](https://github.com/HyperZmylka/blockverse#blockverse).\n",
   "prerelease": false,
   "assets": [
    {
     "name": "blockverse-player.exe",
     "size": 12222464,
     "sha256": "84dc3bf7a284f2f852fd039567b6366606982c91a6494efab6f577e422797dbb",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.2.0/blockverse-player.exe",
     "downloads": 4
    },
    {
     "name": "blockverse-server.exe",
     "size": 1800192,
     "sha256": "f27ceab92eb853f1a444b4ca1019a984b347af7aefb84ca4321247bef5fb90ee",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.2.0/blockverse-server.exe",
     "downloads": 3
    },
    {
     "name": "blockverse-studio.exe",
     "size": 11012096,
     "sha256": "f64ca79a1531ec1876054734f98a660157b580fbf658c3a03ed2e98d6addf981",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.2.0/blockverse-studio.exe",
     "downloads": 3
    },
    {
     "name": "SHA256SUMS.txt",
     "size": 264,
     "sha256": "de0b7056141d8ace946c593a0beae4e8d64efb5de6281ef44bb229a91ba7c496",
     "url": "https://github.com/HyperZmylka/flaruno/releases/download/v0.2.0/SHA256SUMS.txt",
     "downloads": 4
    }
   ]
  }
 ],
 "news": [
  {
   "id": "wydanie-0-15-0",
   "kind": "release",
   "releaseTag": "v0.15.0",
   "version": "0.15.0",
   "title": "FLARUNO 0.15.0 — Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji",
   "shortTitle": "Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji",
   "date": "2026-12-31T10:01:55Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Strona WWW"
   ],
   "excerpt": "Nowy, monochromatyczny wygląd FLARUNO Playera i strony WWW: neutralne ciemne tła, cienkie linie, ikony SVG zamiast emoji oraz kolory tylko w logo, awatarach graczy i kropkach statusu.",
   "emoji": "🎨",
   "accent": "blue",
   "pinned": true,
   "body": "## FLARUNO 0.15.0 — Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji\n\nTo wydanie odmienia wygląd **FLARUNO Playera** i **strony WWW**. Zamiast granatowo-fioletowych gradientów, kolorowych poświat, szkła i emoji jest neutralny, ciemny interfejs: czerń, biel i szarość, cienkie linie i ikony SVG. Kolory zostały tylko tam, gdzie naprawdę coś znaczą — w logo, w kolorach postaci graczy i w wyciszonych kropkach statusu. Funkcje, treści, identyfikatory i format gier się nie zmieniły.\n\n### FLARUNO Player: monochromatyczny interfejs\n\n- **Neutralna paleta** — tła `#09090b`, `#0e0e11` i `#101013`, panele oddzielone cienkimi, półprzezroczystymi liniami, płaskie powierzchnie zamiast gradientów, rozmyć i poświat.\n- **Główne przyciski** są białe z ciemnym tekstem, a aktywna nawigacja i chipy — w szarości.\n- **Okładki światów z ikonami SVG** zamiast gradientów i emoji. Każdy motyw ma własną ikonę: Natura — drzewo, Przestworza — chmura, Skarb — moneta, Ogień — wydmy, Mróz — śnieżynka, Neon — rakieta, Magia — różdżka. Te same ikony widać w karuzeli polecanych światów, na kartach katalogu, w **Szybkim starcie**, w oknie szczegółów gry, w sekcji **Znajomi online** i w oknie dołączania do gry znajomego. Ikony są częścią aplikacji, więc katalog działa bez internetu.\n- **Ikony zamiast emoji w całym interfejsie**: puste stany (lupa w wyszukiwarce i iskra w bibliotece), licznik monet, ekran pauzy, baner szczegółów, przycisk dołączania oraz powiadomienia (toasty).\n- **Kolory tylko tam, gdzie mają sens**: logo, awatary graczy w kolorach stroju z nicku po małpce (bez tęczowej obwódki i poświaty), wyciszone kropki statusu (zielona — online, złota — gra teraz, czerwona — błąd) oraz kolory postaci w grze. Awatar autora na karcie gry jest neutralny, a karty mają płaskie, monochromatyczne okładki.\n\n### Strona WWW: ten sam styl\n\n- **Monochromatyczne wszystkie podstrony**: strona główna, Aktualności, Changelog, Pobierz, Player, Studio, Skrypty, O projekcie i 404 mają neutralne, ciemne tła i cienkie linie jak Player. Kolory pozostały wyłącznie w logo.\n- **Ikony SVG zamiast emoji** w nawigacji, przyciskach akcji, kartach funkcji, plakietkach i wpisach; wpisy mają geometryczne glify zamiast emoji, a nic nie jest pobierane z zewnętrznych CDN.\n- **Bez zmian w treściach i adresach**: sekcje, linki, identyfikatory, wyszukiwarki i logika działają tak samo, a pliki CSS i JS są nadal wersjonowane parametrem `?v=<hash>`.\n\n### Zgodność i aktualizacja\n\n- Format `game.json`, zapisy, skrypty, konta i dane w `Dokumenty\\FLARUNO` się nie zmieniły.\n- **FLARUNO Studio 0.15.0** to wydanie zgodnościowe: ma nowy numer wersji, a interfejs i funkcje bez zmian względem 0.14.0.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.15.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.15.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "nowy-wyglad-playera-i-strony",
   "kind": "post",
   "title": "Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji",
   "date": "2026-12-31T12:00:00Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Strona WWW"
   ],
   "excerpt": "FLARUNO 0.15.0: nowy, monochromatyczny wygląd FLARUNO Playera i strony WWW — neutralne ciemne tła, cienkie linie, ikony SVG zamiast emoji i kolory tylko w logo, awatarach graczy oraz kropkach statusu.",
   "emoji": "🎨",
   "accent": "blue",
   "pinned": false,
   "body": "# Nowy wygląd Playera i strony: monochromatycznie, ikony SVG zamiast emoji\n\nFLARUNO 0.15.0 odmienia wygląd **FLARUNO Playera** i **strony WWW**. Zamiast granatowo-fioletowych gradientów, kolorowych poświat, szkła i emoji jest neutralny, ciemny interfejs — czerń, biel i szarość, cienkie linie i ikony SVG. Kolory zostały tylko tam, gdzie naprawdę coś znaczą: w logo, w kolorach postaci graczy i w wyciszonych kropkach statusu. Funkcje, treści, identyfikatory i format gier się nie zmieniły.\n\n## FLARUNO Player\n\n**Neutralny, ciemny interfejs.** Tła to teraz `#09090b`, `#0e0e11` i `#101013`, panele oddzielają cienkie, półprzezroczyste linie, a zamiast gradientów, rozmyć i poświat są płaskie powierzchnie. Główne przyciski są białe z ciemnym tekstem, a aktywna nawigacja i chipy — w szarości.\n\n**Okładki światów z ikonami SVG.** Gradientowe kafelki z emoji zastąpił jeden spójny zestaw ikon z lokalnego sprite'a. Każdy motyw ma własną ikonę:\n\n| Motyw | Ikona |\n| --- | --- |\n| Natura | drzewo |\n| Przestworza | chmura |\n| Skarb | moneta |\n| Ogień | wydmy |\n| Mróz | śnieżynka |\n| Neon | rakieta |\n| Magia | różdżka |\n\nTe same ikony widać w karuzeli polecanych światów, na kartach katalogu, w **Szybkim starcie**, w oknie szczegółów gry, w sekcji **Znajomi online** i w oknie dołączania do gry znajomego. Katalog nadal działa bez internetu, bo ikony są częścią aplikacji.\n\n**Ikony zamiast emoji w całym interfejsie.** Puste stany (lupa w wyszukiwarce i iskra w bibliotece), licznik monet, ekran pauzy (moneta i liczba graczy), baner szczegółów, przycisk dołączania oraz powiadomienia (toasty) nie używają już emoji. Wszędzie są te same proste ikony SVG.\n\n**Kolory tylko tam, gdzie mają sens.** Zostają: logo, awatary graczy w kolorach stroju z nicku po małpce (bez tęczowej obwódki i poświaty), wyciszone kropki statusu (zielona — online, złota — gra teraz, czerwona — błąd) oraz kolory postaci w grze — one się nie zmieniły. Awatar autora na karcie gry jest neutralny, a karty mają płaskie, monochromatyczne okładki.\n\n**Działanie bez zmian.** Katalog, karuzela, wyszukiwarka, filtry, konto i logowanie, znajomi, panel znajomych, gra, pauza, multiplayer, skrypty i aktualizacje działają tak samo jak w 0.14.0.\n\n## Strona WWW\n\n**Monochromatyczny wygląd wszystkich podstron.** Strona główna, Aktualności, Changelog, Pobierz, Player, Studio, Skrypty, O projekcie i 404 mają teraz te same neutralne, ciemne tła i cienkie linie co Player. Kolory pozostały wyłącznie w logo.\n\n**Ikony SVG zamiast emoji.** Nawigacja, przyciski akcji, karty funkcji, plakietki i wpisy korzystają z lokalnego zestawu ikon SVG, a wpisy mają geometryczne glify zamiast emoji. Nic nie jest pobierane z zewnętrznych CDN.\n\n**Bez zmian w treściach i adresach.** Sekcje, linki, identyfikatory, wyszukiwarki i cała logika działają tak samo. Pliki CSS i JS są nadal wersjonowane parametrem `?v=<hash>`, żeby po wydaniu przeglądarka od razu pobrała nowe wersje.\n\n## Zgodność i aktualizacja\n\n- Format `game.json`, zapisy, skrypty, konta i dane w `Dokumenty\\FLARUNO` się nie zmieniły.\n- **FLARUNO Studio 0.15.0** to wydanie zgodnościowe: nie dostaje nowych funkcji, ma nowy numer wersji i ten sam interfejs co w 0.14.0.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.15.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.15.0 przy sprawdzaniu aktualizacji."
  },
  {
   "id": "wydanie-0-14-0",
   "kind": "release",
   "releaseTag": "v0.14.0",
   "version": "0.14.0",
   "title": "FLARUNO 0.14.0 — Nowy edytor skryptów w Studiu: zakładki, wstążka Skrypt i paleta poleceń",
   "shortTitle": "Nowy edytor skryptów w Studiu: zakładki, wstążka Skrypt i paleta poleceń",
   "date": "2026-12-30T12:03:00Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "Skrypty"
   ],
   "excerpt": "Nowy edytor skryptów w Studiu: zakładki otwartych skryptów, wstążka kontekstowa Skrypt, paleta poleceń, wyszukiwanie i zamiana z wyrażeniami regularnymi, formatowanie kodu, snippety i pełny ekran — po polsku, w obu motywach.",
   "emoji": "🧩",
   "accent": "cyan",
   "pinned": false,
   "body": "## FLARUNO 0.14.0 — Nowy edytor skryptów: zakładki, wstążka Skrypt i paleta poleceń\n\nTo wydanie skupia się na pisaniu kodu w Studiu. **Edytor skryptów** dostał zakładki otwartych skryptów, kontekstową wstążkę **Skrypt**, paletę poleceń, wyszukiwanie i zamianę z wyrażeniami regularnymi, formatowanie kodu oraz pełny ekran. Wszystko po polsku, w płaskim stylu Studia i w obu motywach — czarnym i jasnym.\n\n### Zakładki otwartych skryptów\n\n- Pasek zakładek u góry edytora: ikona typu, plakietka języka, kropka niezapisanych zmian i przycisk × (zamyka też środkowe kliknięcie). Przy jednej zakładce zamykanie jest ukryte.\n- Przełączanie kliknięciem, **Ctrl+Tab** / **Ctrl+Shift+Tab**, z palety poleceń albo klikając skrypt w Eksploratorze.\n- Niezapisane zmiany i historia cofania zostają w pamięci po zamknięciu zakładki — ponowne otwarcie skryptu z Eksploratora przywraca je bez utraty pracy.\n- Przycisk **+** obok zakładek dodaje nowy skrypt. Stare skrypty globalne mają zakładki `Globalny.js` / `Globalny.lua` i przełącznik języka.\n\n### Pisanie kodu\n\n- **Linie wcięć**, podświetlenie aktywnej linii i par nawiasów (także niedomkniętych lub zbłąkanych).\n- **Automatyczne domykanie** nawiasów, cudzysłowów i backticków (zaznaczony tekst zostaje objęty parą), a Backspace usuwa pustą parę.\n- **Inteligentne wcięcia** i Enter (dodatkowe po `{`, `(`, `[`, `=>` w JS oraz po `then`, `do`, `function`, `else`, `repeat` w Lua), Tab = 2 spacje, Shift+Tab zmniejsza wcięcie.\n- **Formatowanie kodu** (Shift+Alt+F) osobno dla JavaScript i Lua, z zachowaniem napisów, komentarzy i wyrażeń regularnych.\n- **Edycja linii**: komentarz (Ctrl+/ — `//` w JS, `--` w Lua), duplikowanie (Ctrl+D), przenoszenie w górę i w dół (Alt+↑/↓), usuwanie linii (Ctrl+Shift+K).\n- **Osobna historia Cofnij/Ponów** (Ctrl+Z / Ctrl+Y, do 240 kroków) dla każdego skryptu.\n\n### Autouzupełnianie: API, szablony i słowa\n\n- Podpowiedzi z opisami po `game.`, `task.`, `Instance.`, `part:` itd., a po `game.GetService(\"` lista usług.\n- **Szablony** wstawiają gotowy fragment z kursorem `$0`: `fori`, `forof`, `func`, `arrow`, `if`, `listen`, `try`, `player`, `part` (JS) oraz `fori`, `forin`, `func`, `localfunc`, `if`, `listen`, `task`, `player`, `part` (Lua).\n- Podpowiadane są też **słowa z aktywnego skryptu**. **Ctrl+Spacja** wymusza pełną listę, strzałki wybierają, **Tab/Enter** wstawia, **Esc** zamyka, a lista dopasowuje się do kursora i nie wychodzi poza edytor.\n\n### Wstążka kontekstowa „Skrypt”\n\nGdy w dolnym panelu widać edytor skryptów, główna wstążka ustępuje miejsca wstążce **Skrypt** z tagiem i akcjami: Cofnij, Ponów, Komentarz, Duplikuj, W górę, W dół, Usuń linię, Znajdź, Zamień, Do linii, Polecenia, Formatuj, Składnia, Przykład, Pełny ekran (w trybie pełnoekranowym **Zwiń edytor**) i Testuj.\n\n### Znajdź i zamień, przejście do linii i paleta poleceń\n\n- **Znajdź** (Ctrl+F) i **zamień** (Ctrl+H): licznik trafień, opcje **Aa**, **ab** i **.\\*** (wyrażenia regularne — w zamianie `$1…$9`, `$&` i `$$`), podświetlenie trafień w kodzie, poprzednie/następne, zamiana pojedyncza lub wszystkich; błąd wyrażenia regularnego jest pokazywany od razu, Esc zamyka pasek.\n- **Przejdź do linii** (Ctrl+G) przyjmuje numer linii albo `linia:kolumna`, np. `42:8`.\n- **Paleta poleceń** (Ctrl+P) z wyszukiwaniem rozmytym: polecenia edytora, zapis gry, pełny ekran, symbole z aktywnego skryptu (funkcje, zmienne, stałe) i otwarte zakładki; pamięta historię (Ctrl+↑/↓).\n\n### Pełny ekran edytora\n\n**Ctrl+Shift+E** (albo przycisk na pasku zakładek lub wstążce) zajmuje całe okno robocze Studia: scena 3D, Eksplorator i Inspektor są ukryte, a edytor ma pełną szerokość. Esc lub ten sam skrót wraca do widoku ze sceną, a wejście w Play automatycznie opuszcza pełny ekran.\n\n### Skróty edytora\n\n| Skrót | Działanie |\n| --- | --- |\n| `Ctrl+Spacja` | podpowiedzi API, szablonów i słów |\n| `Ctrl+/` | komentarz lub odkomentowanie linii |\n| `Ctrl+D` | duplikuj linię lub zaznaczenie |\n| `Alt+↑` / `Alt+↓` | przenieś linie w górę / w dół |\n| `Ctrl+Shift+K` | usuń linię |\n| `Shift+Alt+F` | formatuj wcięcia |\n| `Ctrl+F` / `Ctrl+H` | znajdź / znajdź i zamień |\n| `Ctrl+G` | przejdź do linii lub `linia:kolumna` |\n| `Ctrl+P` | paleta poleceń |\n| `Ctrl+Tab` / `Ctrl+Shift+Tab` | następna / poprzednia zakładka |\n| `Ctrl+Shift+E` | pełny ekran edytora |\n| `Ctrl+Z` / `Ctrl+Y` | cofnij / ponów |\n| `Ctrl+Enter` | Testuj (Play / Stop) |\n| `Tab` / `Shift+Tab` | wcięcie / cofnięcie wcięcia |\n\n### Składnia, przykłady i zgodność\n\n- **Składnia** sprawdza tylko aktywny skrypt (błąd Lua z numerem linii przez Fengari, JavaScript z czytelnym komunikatem), a Inspektor → **Skrypty** sprawdza wszystkie skrypty naraz.\n- **Przykład** wstawia kod dopasowany do typu skryptu (Script, LocalScript, ModuleScript) i języka, a **Testuj** (Ctrl+Enter) uruchamia Play/Stop.\n- Układ Studia z otwartym edytorem działa bez nakładania i poziomego przewijania przy 1024×640 i 1440×900, a przy 912×670 pozostaje czytelny. Motyw czarny i jasny obejmuje także edytor.\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.14.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — albo kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.14.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "nowy-edytor-skryptow",
   "kind": "post",
   "title": "Nowy edytor skryptów w Studiu: zakładki, wstążka Skrypt i paleta poleceń",
   "date": "2026-12-30T12:00:00Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "Skrypty"
   ],
   "excerpt": "FLARUNO 0.14.0: nowy edytor skryptów w Studiu — zakładki otwartych skryptów, wstążka kontekstowa Skrypt, paleta poleceń, wyszukiwanie i zamiana z wyrażeniami regularnymi, formatowanie kodu, snippety i pełny ekran (Ctrl+Shift+E).",
   "emoji": "🧩",
   "accent": "cyan",
   "pinned": false,
   "body": "# Nowy edytor skryptów w Studiu: zakładki, wstążka Skrypt i paleta poleceń\n\nFLARUNO 0.14.0 skupia się na pisaniu kodu w Studiu. **Edytor skryptów** dostał zakładki otwartych skryptów, kontekstową wstążkę **Skrypt**, paletę poleceń, wyszukiwanie i zamianę z wyrażeniami regularnymi, formatowanie kodu oraz pełny ekran. Wszystko po polsku, w płaskim stylu Studia i w obu motywach — czarnym i jasnym.\n\n## Zakładki otwartych skryptów\n\n- Otwierane skrypty trafiają na pasek zakładek u góry edytora: ikona typu, plakietka języka, kropka niezapisanych zmian i przycisk × do zamknięcia (zamyka też środkowe kliknięcie). Przy jednej zakładce przycisk zamykania jest ukrywany.\n- Przełączasz się kliknięciem, skrótami **Ctrl+Tab** i **Ctrl+Shift+Tab**, z palety poleceń albo klikając skrypt w Eksploratorze.\n- Niezapisane zmiany i historia cofania zostają w pamięci po zamknięciu zakładki — ponowne otwarcie skryptu z Eksploratora przywraca je bez utraty pracy.\n- Przycisk **+** obok zakładek dodaje nowy skrypt w tym samym miejscu co **+** w Eksploratorze.\n- Stare skrypty globalne działają jak dotychczas: mają zakładki `Globalny.js` i `Globalny.lua` oraz przełącznik języka.\n\n## Pisanie kodu\n\n- **Linie wcięć**, podświetlenie aktywnej linii i par nawiasów — a niedomknięty lub zbłąkany nawias też jest widoczny.\n- **Automatyczne domykanie** nawiasów, cudzysłowów i backticków (zaznaczony tekst zostaje objęty parą), a Backspace usuwa pustą parę.\n- **Inteligentne wcięcia** i Enter: dodatkowe wcięcie po `{`, `(`, `[`, `=>` w JavaScript oraz po `then`, `do`, `function`, `else`, `repeat` w Lua. Tab wstawia 2 spacje, Shift+Tab zmniejsza wcięcie.\n- **Formatowanie kodu** (Shift+Alt+F) osobno dla JavaScript i Lua — z zachowaniem napisów, komentarzy i wyrażeń regularnych.\n- **Edycja linii**: komentarz (Ctrl+/ — `//` w JS, `--` w Lua), duplikowanie (Ctrl+D), przenoszenie w górę i w dół (Alt+↑/↓) oraz usuwanie linii (Ctrl+Shift+K).\n- **Osobna historia Cofnij/Ponów** (Ctrl+Z / Ctrl+Y, do 240 kroków) dla każdego skryptu.\n\n## Autouzupełnianie: API, szablony i słowa\n\nPodpowiedzi z opisami pojawiają się w trakcie pisania — po `game.`, `task.`, `Instance.`, `part:` i w innych miejscach, a po `game.GetService(\"` lista usług. Do API doszły **szablony** (np. `fori`, `forof`, `func`, `arrow`, `if`, `listen`, `try`, `player`, `part` w JavaScript oraz `fori`, `forin`, `func`, `localfunc`, `if`, `listen`, `task`, `player`, `part` w Lua) — wstawiają gotowy fragment z kursorem `$0` w miejsce do uzupełnienia. Edytor podpowiada też **słowa z aktywnego skryptu**.\n\n**Ctrl+Spacja** wymusza pełną listę dla bieżącego miejsca. Strzałki wybierają pozycję, **Tab/Enter** wstawia, **Esc** zamyka, a lista dopasowuje się do kursora i nie wychodzi poza edytor.\n\n## Wstążka kontekstowa „Skrypt”\n\nGdy w dolnym panelu widać edytor skryptów, główna wstążka ustępuje miejsca wstążce **Skrypt** z tagiem i wszystkimi akcjami edycji pod ręką: Cofnij, Ponów, Komentarz, Duplikuj, W górę, W dół, Usuń linię, Znajdź, Zamień, Do linii, Polecenia, Formatuj, Składnia, Przykład, Pełny ekran i Testuj.\n\n## Znajdź i zamień, przejście do linii i paleta poleceń\n\n- **Znajdź** (Ctrl+F) i **zamień** (Ctrl+H): licznik trafień, opcje **Aa** (wielkość liter), **ab** (całe słowa) i **.\\*** (wyrażenia regularne — w zamianie działają `$1…$9`, `$&` i `$$`), podświetlenie trafień w kodzie, poprzednie/następne trafienie oraz zamiana pojedyncza lub wszystkich. Błąd wyrażenia regularnego jest pokazywany od razu, a Esc zamyka pasek.\n- **Przejdź do linii** (Ctrl+G) przyjmuje numer linii albo `linia:kolumna`, np. `42:8`.\n- **Paleta poleceń** (Ctrl+P) z wyszukiwaniem rozmytym: polecenia edytora, zapis gry, pełny ekran, symbole z aktywnego skryptu (funkcje, zmienne, stałe) i otwarte zakładki. Pamięta historię ostatnio użytych poleceń (Ctrl+↑/↓).\n\n## Pełny ekran edytora\n\n**Ctrl+Shift+E** (albo przycisk na pasku zakładek lub wstążce) zajmuje całe okno robocze Studia: scena 3D, Eksplorator i Inspektor są ukryte, a edytor ma pełną szerokość. Esc lub ten sam skrót wraca do widoku ze sceną, a wejście w Play automatycznie opuszcza pełny ekran.\n\n## Skróty edytora\n\n| Skrót | Działanie |\n| --- | --- |\n| `Ctrl+Spacja` | podpowiedzi API, szablonów i słów |\n| `Ctrl+/` | komentarz lub odkomentowanie linii |\n| `Ctrl+D` | duplikuj linię lub zaznaczenie |\n| `Alt+↑` / `Alt+↓` | przenieś linie w górę / w dół |\n| `Ctrl+Shift+K` | usuń linię |\n| `Shift+Alt+F` | formatuj wcięcia |\n| `Ctrl+F` / `Ctrl+H` | znajdź / znajdź i zamień |\n| `Ctrl+G` | przejdź do linii lub `linia:kolumna` |\n| `Ctrl+P` | paleta poleceń |\n| `Ctrl+Tab` / `Ctrl+Shift+Tab` | następna / poprzednia zakładka |\n| `Ctrl+Shift+E` | pełny ekran edytora |\n| `Ctrl+Z` / `Ctrl+Y` | cofnij / ponów |\n| `Ctrl+Enter` | Testuj (Play / Stop) |\n| `Tab` / `Shift+Tab` | wcięcie / cofnięcie wcięcia |\n\n## Sprawdzanie składni, przykłady i zgodność\n\n- **Składnia** sprawdza tylko aktywny skrypt: błąd Lua ma numer linii (Fengari), a JavaScript czytelny komunikat. Inspektor → **Skrypty** nadal sprawdza wszystkie skrypty naraz.\n- **Przykład** wstawia kod dopasowany do typu skryptu (Script, LocalScript, ModuleScript) i języka, a **Testuj** (Ctrl+Enter) uruchamia Play/Stop.\n- Dla skryptu z Eksploratora język zmieniasz w Inspektorze, a aktywny skrypt widać na chipie (np. `ReplicatedStorage › Moduł`). Stare skrypty globalne korzystają z zakładek `Globalny.js` / `Globalny.lua`.\n- Układ Studia z otwartym edytorem działa bez nakładania i poziomego przewijania przy 1024×640 i 1440×900, a przy 912×670 pozostaje czytelny.\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n\n## Zgodność i aktualizacja\n\n- **Wysyłka e-maili przez Brevo w wydaniu 0.14.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają normalnie.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj pliki w jednym folderze — albo po prostu kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.14.0 przy sprawdzaniu aktualizacji."
  },
  {
   "id": "wydanie-0-13-0",
   "kind": "release",
   "releaseTag": "v0.13.0",
   "version": "0.13.0",
   "title": "FLARUNO 0.13.0 — Nowy wygląd Studia i MCP — Nowy wygląd Studia i MCP: Claude tworzy gry w FLARUNO",
   "shortTitle": "Nowy wygląd Studia i MCP: Claude tworzy gry w FLARUNO",
   "date": "2026-12-28T12:38:10Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "MCP",
    "Claude"
   ],
   "excerpt": "Nowy, płaski interfejs Studia z motywem czarnym i jasnym oraz serwer MCP dla Claude i ChatGPT: 15 narzędzi do czytania i edytowania gier, automatyczne łączenie z Claude Desktop i Claude Code, wczytywanie zmian na żywo i opcjonalny flaruno-mcp.exe.",
   "emoji": "🤖",
   "accent": "pink",
   "pinned": false,
   "body": "## FLARUNO 0.13.0 — Nowy wygląd Studia i MCP\n\nTo wydanie to dwie duże zmiany naraz: **FLARUNO Studio** ma nowy, płaski interfejs z motywem czarnym i jasnym, a w Studiu (i w opcjonalnym `flaruno-mcp.exe`) pojawił się **serwer MCP (Model Context Protocol)** — Claude i ChatGPT mogą czytać oraz edytować Twoje gry: bloki, monety, modele 3D, teren i skrypty.\n\n### Najprościej: Studio + Claude\n\n1. Otwórz **FLARUNO Studio** — wbudowany serwer MCP startuje w tle (HTTP na `127.0.0.1`, domyślnie port `8788`, przy zajętym porcie `8789–8797`, na końcu losowy; zawsze z tokenem), a Studio samo dopisuje serwer `flaruno` do **Claude Desktop** (gdy jest zainstalowany) i **Claude Code**.\n2. W Claude napisz: **„połącz się z FLARUNO”**.\n3. Gotowe — Claude widzi listę Twoich gier i może od razu tworzyć nowe albo poprawiać istniejące.\n\nStan połączenia pokazuje pasek stanu Studia (`MCP: gotowe`), a **Pomoc → Połącz z Claude (MCP)…** otwiera okno z adresem HTTP, tokenem, statusem Claude Desktop i Claude Code, przyciskiem **Połącz ponownie** oraz sekcją dla ChatGPT. Token HTTP Studia jest w `%APPDATA%\\com.flaruno.studio\\mcp-token.txt`. Rejestracja jest idempotentna i nie rusza innych wpisów w konfiguracji Claude.\n\n### Serwer MCP\n\n- **15 narzędzi** z polskimi opisami: gry (`flaruno_list_games`, `flaruno_get_game`, `flaruno_create_game`, `flaruno_update_game`, `flaruno_delete_game`, `flaruno_check_game`), świat (`flaruno_set_blocks`, `flaruno_remove_blocks`, `flaruno_set_coins`, `flaruno_set_models`, `flaruno_set_terrain`) i skrypty (`flaruno_add_script`, `flaruno_update_script`, `flaruno_delete_script`, `flaruno_set_legacy_scripts`).\n- **Zasoby** `flaruno://docs/guide`, `flaruno://docs/format`, `flaruno://docs/scripts`, `flaruno://games/{id}` oraz **prompt** `stworz_gre`.\n- **Dwie ery protokołu**: starsza (`initialize`, wersje do `2025-11-25`) i nowoczesna, bezstanowa (`2026-07-28`: `server/discover`, `_meta`, nagłówki `MCP-Protocol-Version`, `Mcp-Method`, `Mcp-Name`).\n- **Tryby**: `flaruno-studio.exe --mcp [--dir <katalog>]` (stdio bez okna), wbudowany HTTP Studia, a w wydaniu także samodzielny `flaruno-mcp.exe` (stdio domyślnie, `--http`, `--host`, `--port`, `--token`, `--allow-origin`, `/health`).\n- **Bezpieczeństwo**: nasłuch domyślnie tylko na loopbacku, token 48 znaków hex, sprawdzanie `Origin` (loopback, Claude, ChatGPT i `--allow-origin`), limit ciała żądania 8 MiB.\n- **Zmiany z MCP na żywo**: Studio co ~2 s sprawdza pliki gier — cicho wczytuje zmiany, gdy nie ma niezapisanych zmian, ostrzega przy brudnym projekcie, pokazuje nowe gry i zgłasza usunięcie otwartej.\n\n### ChatGPT i tunel HTTPS\n\nChatGPT przyjmuje zdalne serwery MCP po HTTPS z endpointem `/mcp`. Serwer FLARUNO może zostać na `127.0.0.1`, a tunel wystawia go na świat:\n\n```powershell\ncloudflared tunnel --url http://127.0.0.1:8788\n```\n\nW ChatGPT dodaj własny łącznik MCP z adresem `https://<losowa-nazwa>.trycloudflare.com/mcp` i nagłówkiem `Authorization: Bearer <token>` (adres i token widać w oknie MCP Studia; przy `flaruno-mcp.exe --http` token podajesz sam).\n\n### Studio — nowy wygląd i motywy\n\n- Płaskie powierzchnie bez gradientów i zbędnych cieni, spójne promienie, segmentowe zakładki i wyraźny aktywny stan narzędzia.\n- **Motyw czarny i jasny**: przełącznik w pasku menu oraz **Widok → Motyw czarny / Motyw jasny**; wybór jest zapamiętywany i wczytuje się przed pierwszym rysowaniem okna (bez mignięcia), a scena 3D zmienia kolorystykę razem z interfejsem.\n- Układ bez nakładania i poziomego przewijania przy 1024×640 i 1440×900, czytelny przy 912×670.\n- Wszystkie dotychczasowe funkcje i skróty działają bez zmian.\n\n### Zgodność i aktualizacja\n\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.13.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają bez zmian.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj je w jednym folderze — aktualizator pobiera Player i Studio, a `flaruno-mcp.exe` jest dodatkiem do wydania. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.13.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "nowy-wyglad-studia-i-mcp",
   "kind": "post",
   "title": "Nowy wygląd Studia i MCP: Claude tworzy gry w FLARUNO",
   "date": "2026-12-28T12:00:00Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "MCP",
    "Claude"
   ],
   "excerpt": "FLARUNO 0.13.0: nowy, płaski interfejs Studia z motywem czarnym i jasnym oraz serwer MCP dla Claude i ChatGPT — 15 narzędzi do czytania i edytowania gier, automatyczne łączenie z Claude Desktop i Claude Code, zmiany z MCP wczytywane na żywo i opcjonalny flaruno-mcp.exe.",
   "emoji": "🤖",
   "accent": "pink",
   "pinned": false,
   "body": "# Nowy wygląd Studia i MCP: Claude tworzy gry w FLARUNO\n\nFLARUNO 0.13.0 to dwie duże zmiany naraz: **FLARUNO Studio** ma nowy, płaski interfejs z motywem czarnym i jasnym, a w Studiu i w opcjonalnym pliku `flaruno-mcp.exe` pojawił się **serwer MCP (Model Context Protocol)**. Dzięki niemu Claude i ChatGPT mogą czytać oraz edytować Twoje gry: bloki, monety, modele 3D, teren i skrypty.\n\n## Najprościej: uruchom Studio i połącz Claude\n\n1. Otwórz **FLARUNO Studio**. W tle startuje wbudowany serwer MCP — HTTP na `127.0.0.1`, domyślnie port `8788` (przy zajętym porcie 8789–8797, na końcu port losowy), zawsze z tokenem — i Studio sama dopisuje serwer `flaruno` do **Claude Desktop** (gdy jest zainstalowany) oraz **Claude Code**.\n2. W Claude napisz: **„połącz się z FLARUNO”**.\n3. Gotowe — Claude widzi listę Twoich gier i może od razu tworzyć nowe albo poprawiać istniejące.\n\nStan połączenia pokazuje pasek stanu Studia (**MCP: gotowe**). Kliknięcie wskaźnika albo **Pomoc → Połącz z Claude (MCP)…** otwiera okno z adresem HTTP, tokenem, statusem Claude Desktop i Claude Code, przyciskiem **Połącz ponownie** oraz sekcją dla ChatGPT. Jeśli Claude Desktop był już otwarty w chwili dodawania wpisu, zamknij go i otwórz ponownie. Rejestracja jest idempotentna — kolejne uruchomienia Studia niczego nie nadpisują, a inne wpisy w konfiguracji Claude zostają nietknięte.\n\nToken serwera HTTP Studia znajdziesz w `%APPDATA%\\com.flaruno.studio\\mcp-token.txt` oraz w oknie MCP. Bez tokenu serwer nikogo nie wpuści.\n\n## Co potrafi serwer MCP\n\nSerwer udostępnia **15 narzędzi** z polskimi opisami i schematami argumentów:\n\n- **Gry** — `flaruno_list_games` (lista z liczbą bloków, monet, modeli i skryptów), `flaruno_get_game` (pełny `game.json`), `flaruno_create_game` (nowa gra z tytułem, autorem, opisem, celem, punktem startowym i płytą podłogi), `flaruno_update_game`, `flaruno_delete_game` (z potwierdzeniem `confirm: true`) oraz `flaruno_check_game` (walidacja z błędami, ostrzeżeniami i statystykami).\n- **Świat** — `flaruno_set_blocks` i `flaruno_remove_blocks` (tryby `add`/`replace`, kolory `#rrggbb`), `flaruno_set_coins` (z celem gry), `flaruno_set_models` (7 kształtów: sześcian, kula, walec, stożek, piramida, klin, torus — z pozycją, obrotem, skalą, kolorem i kolizją) oraz `flaruno_set_terrain` (heightmapa z kolorami albo generator: równina, równiny, wzgórza, góry, wydmy, szum).\n- **Skrypty** — `flaruno_add_script`, `flaruno_update_script` i `flaruno_delete_script` dla Script, LocalScript i ModuleScript w JavaScript albo Lua (z usługą, nazwą, kodem i przełącznikiem włączony) oraz `flaruno_set_legacy_scripts` dla starych skryptów globalnych.\n\nDo tego dochodzą **zasoby** `flaruno://docs/guide`, `flaruno://docs/format` i `flaruno://docs/scripts` (przewodnik, format `game.json`, API skryptów), `flaruno://games/{id}` z pełną grą jako JSON oraz **prompt** `stworz_gre` z opcjonalnym tematem, który prowadzi krok po kroku od pustego katalogu do gotowej gry.\n\nSerwer pracuje bezpośrednio na katalogu `Dokumenty\\FLARUNO\\games\\<id>\\game.json` i obsługuje dwie ery protokołu: starszą (`initialize`, wersje do `2025-11-25`) oraz nowoczesną, bezstanową (`2026-07-28` — `server/discover`, `_meta`, nagłówki `MCP-Protocol-Version`, `Mcp-Method` i `Mcp-Name`).\n\n## Zmiany z MCP na żywo w Studiu\n\nStudio co około 2 sekundy sprawdza, czy pliki gier zmieniły się na dysku. Zmiana w innej grze odświeża listę gier, a zmiana w otwartej grze — gdy nie masz niezapisanych zmian — jest cicho wczytywana z komunikatem w konsoli i powiadomieniem. Nowa gra utworzona przez Claude od razu pojawia się na liście, a usunięcie otwartej gry jest zgłaszane.\n\nGdy w otwartej grze masz **niezapisane zmiany**, Studio ostrzega, że MCP zmienił plik — zapisz wtedy swoje zmiany albo je porzuć, zanim Claude będzie edytował dalej. Zapis Studia może nadpisać to, co zdążył zapisać MCP, więc najbezpieczniej trzymać jedną grę pod kontrolą jednej strony naraz.\n\n## Nowy wygląd Studia\n\nNowy interfejs jest płaski i spokojniejszy: bez gradientów i zbędnych cieni, za to ze spójnymi promieniami, wyraźnym aktywnym stanem narzędzia i segmentowymi zakładkami. Do tego doszedł **motyw jasny** obok domyślnego czarnego:\n\n- przełącznik w pasku menu oraz pozycje **Motyw czarny** i **Motyw jasny** w menu **Widok**,\n- wybór jest zapamiętywany i wczytuje się przed pierwszym rysowaniem okna (bez mignięcia),\n- scena 3D, widżety i panele zmieniają kolorystykę razem z interfejsem.\n\nUkład okna działa bez nakładania i bez przewijania poziomego przy 1024×640 i 1440×900, a przy 912×670 pozostaje czytelny. Wszystkie dotychczasowe funkcje — wstążka, Eksplorator, Toolbox, Terrain Editor, Inspektor, edytor skryptów, Play/Stop, publikacja — działają i mają te same skróty.\n\n## ChatGPT i samodzielny `flaruno-mcp.exe`\n\nChatGPT przyjmuje zdalne serwery MCP po publicznym HTTPS z endpointem `/mcp`. Serwer FLARUNO może zostać na `127.0.0.1`, a tunel wystawia go na świat. Port, adres i token wbudowanego serwera Studia znajdziesz w oknie MCP (sekcja „ChatGPT i inni klienci”):\n\n```powershell\ncloudflared tunnel --url http://127.0.0.1:8788\n```\n\nAlbo uruchom samodzielną binarkę `flaruno-mcp.exe` z własnym, długim tokenem:\n\n```powershell\nflaruno-mcp --http --host 127.0.0.1 --port 8788 --token <dlugi-losowy-token>\ncloudflared tunnel --url http://127.0.0.1:8788\n```\n\nW ChatGPT dodaj własny łącznik MCP z adresem `https://<losowa-nazwa>.trycloudflare.com/mcp` i nagłówkiem `Authorization: Bearer <token>`. Jeśli klient nie pozwala dodać nagłówka, serwer przyjmuje też token w adresie (`?token=<token>`), ale to mniej bezpieczne — token trafia wtedy do historii i logów. Nazwa losowego adresu `trycloudflare` zmienia się przy każdym uruchomieniu tunelu, a serwer akceptuje tylko znane nagłówki `Origin` (loopback, Claude, ChatGPT i ewentualne `--allow-origin`).\n\n`flaruno-mcp.exe` (opcjonalny plik w tym wydaniu) działa też w trybie **stdio**: JSON-RPC po jednej linii na wejściu i wyjściu, bez okna i bez portu — dla klientów uruchamiających serwer jako proces potomny. Samo Studio ma ten tryb pod `flaruno-studio.exe --mcp [--dir <katalog>]` — właśnie w ten sposób łączy się z nim Claude Desktop i Claude Code.\n\n## Zgodność i aktualizacja\n\n- Format `game.json` się nie zmienił — stare gry, zapisy i skrypty działają bez zmian.\n- **Wysyłka e-maili przez Brevo w wydaniu 0.13.0 nadal nie jest aktywna** — brakuje klucza API (`FLARUNO_BREVO_API_KEY`) i zweryfikowanego nadawcy (`FLARUNO_MAIL_FROM`) w kompilacji. Konta bez e-maila i logowanie hasłem działają normalnie.\n- Pobierz nowe `flaruno-player.exe` i `flaruno-studio.exe` (opcjonalnie także `flaruno-mcp.exe`) i trzymaj pliki w jednym folderze — albo po prostu kliknij przycisk wersji w aplikacji. Sumy SHA-256 wszystkich plików są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.13.0 przy sprawdzaniu aktualizacji."
  },
  {
   "id": "znajomi-jak-w-robloxie",
   "kind": "post",
   "title": "Znajomi jak w Robloxie: panel, dołączanie do gier i ostatnio spotkani gracze",
   "date": "2026-12-26T12:00:00Z",
   "category": "Multiplayer",
   "tags": [
    "Multiplayer",
    "Player",
    "Znajomi"
   ],
   "excerpt": "FLARUNO 0.12.0: wysuwany panel znajomych z zakładkami Znajomi, Zaproszenia i Dodaj, dołączanie do gier z oknem potwierdzenia zmiany gry, sekcja Znajomi online oraz lista ostatnio spotkanych graczy.",
   "emoji": "🎮",
   "accent": "violet",
   "pinned": false,
   "body": "# Znajomi jak w Robloxie: panel, dołączanie do gier i ostatnio spotkani gracze\n\nFLARUNO 0.12.0 przebudowuje znajomych w Playerze na wzór Robloxa: zamiast osobnej zakładki w menu masz **wysuwany panel znajomych** dostępny nad każdym widokiem — także w trakcie gry — z zakładkami **Znajomi**, **Zaproszenia** i **Dodaj**. Do tego dochodzi dołączanie do gry znajomego z potwierdzeniem zmiany gry oraz lista osób, z którymi ostatnio grałeś.\n\nProtokół w chmurze się nie zmienił — nadal są to wiadomości retained na publicznym brokerze MQTT, więc znajomi z 0.11.0 i 0.12.0 widzą się nawzajem.\n\n## Panel znajomych\n\nPigułka **Znajomi** w prawym górnym rogu pokazuje licznik znajomych online (zielona kropka) i czerwoną plakietkę z liczbą oczekujących zaproszeń. Kliknięcie wysuwa panel z prawej strony:\n\n- **Znajomi** — wyszukiwarka (nie zwraca uwagi na wielkość liter ani polskie znaki: `ł` szuka jak `l`, bez ogonków), przypięta sekcja **Zaproszenia do znajomych**, gdy ktoś czeka, oraz grupy **Grają teraz**, **Online** i **Offline**. Przy grających jest przycisk **Dołącz** i informacja, w co grają; przy każdym wpisie **Usuń** z potwierdzeniem.\n- **Zaproszenia** — przychodzące (**Akceptuj** / **Odrzuć**) i wysłane (**Anuluj**).\n- **Dodaj** — formularz z nickiem po małpce, Twój własny nick z kopiowaniem do schowka oraz **Ostatnio graliście razem**.\n\nPanel zamyka się klawiszem Esc, kliknięciem w tło albo krzyżykiem. Niezalogowany użytkownik widzi w nim przycisk **Zaloguj się / utwórz konto**.\n\n## Dołączanie do gry znajomego\n\nPrzycisk **Dołącz** robi to samo co wejście ręczne do gry, w którą gra znajomy — uruchamia ją i wchodzi do tego samego pokoju (pokój to identyfikator gry):\n\n- gdy jesteś w katalogu, gra startuje od razu,\n- gdy grasz w **tej samej grze**, Player tylko wznawia grę z komunikatem, że jesteście w tym samym pokoju,\n- gdy grasz w **innej grze**, pojawia się okno **Dołączyć do gry „Tytuł”?** z ostrzeżeniem, jaką grę opuścisz: **Zmień grę i dołącz** albo **Zostań**. Esc i kliknięcie tła zamykają tylko okno.\n\nGra znajomego musi być dostępna tak jak dla Ciebie: lokalnie, w pobranych grach albo opublikowana w katalogu chmury. Gdy to nieopublikowana gra znajomego, Player podpowie, żeby poprosić go o publikację albo plik `game.json`.\n\n## W grze i w pauzie\n\nNa górnym pasku gry jest teraz przycisk **Znajomi** z licznikiem online. Otwiera panel i od razu pauzuje grę. W pauzie działa też osobny przycisk **Znajomi**, a Esc zamyka panel lub okno i zostawia pauzę — gra nie wznawia się przypadkiem. W pauzie klawisze nie sterują postacią, więc Spacja i Enter obsługują przyciski okien (np. **Wróć do gry**).\n\n## Ostatnio graliście razem\n\nPlayer zapamiętuje lokalnie (w `localStorage`) graczy, których spotkałeś w pokojach multiplayera. Lista **Ostatnio graliście razem** jest w widoku Znajomych, a skrócona wersja z przyciskiem **Dodaj** — w zakładce **Dodaj** panelu. Nie zobaczysz tam siebie, obecnych znajomych ani osób, którym już wysłałeś zaproszenie; jeśli ktoś zaprosił Ciebie, przy wpisie pojawi się **Akceptuj**.\n\n## Znajomi online na stronie głównej\n\nGdy któryś ze znajomych gra, na stronie **Odkrywaj** pojawia się sekcja **Znajomi online** z kartami gier: tytuł, informacja „Gra teraz”, kto gra i przycisk **Dołącz** — bez wchodzenia w panel.\n\n## Co pod spodem\n\nBez zmian w chmurze: `flaruno/v1/friends/<nick>`, `flaruno/v1/friend-requests/<do>/<od>`, `flaruno/v1/friend-events/<do>/<od>` i `flaruno/v1/presence/<nick>` na publicznym brokerze MQTT. Nowa wersja to głównie wygodniejsze UI, okno potwierdzenia zmiany gry i lokalna lista ostatnio spotkanych graczy."
  },
  {
   "id": "wydanie-0-12-0",
   "kind": "release",
   "releaseTag": "v0.12.0",
   "version": "0.12.0",
   "title": "FLARUNO 0.12.0 — Znajomi jak w Robloxie — Znajomi jak w Robloxie: panel znajomych, dołączanie do gier i ostatnio spotkani gracze",
   "shortTitle": "Znajomi jak w Robloxie: panel znajomych, dołączanie do gier i ostatnio spotkani gracze",
   "date": "2026-12-26T07:43:05Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Znajomi"
   ],
   "excerpt": "Wysuwany panel znajomych z zakładkami Znajomi, Zaproszenia i Dodaj, dołączanie do gier znajomych z potwierdzeniem zmiany gry, sekcja Znajomi online, lista ostatnio spotkanych graczy i wygodniejsza obsługa w grze.",
   "emoji": "🎮",
   "accent": "violet",
   "pinned": false,
   "body": "## FLARUNO 0.12.0 — Znajomi jak w Robloxie\n\nTo wydanie przebudowuje znajomych w FLARUNO Player na wzór Robloxa: **wysuwany panel znajomych** z zakładkami, **dołączanie do gier z potwierdzeniem zmiany gry**, sekcję **Znajomi online** i listę **Ostatnio graliście razem**. Protokół w chmurze się nie zmienił.\n\n### Panel znajomych\n\n- **Pigułka Znajomi w górnym pasku** — licznik znajomych online (zielona kropka) i czerwona plakietka liczby oczekujących zaproszeń. Otwiera panel wysuwany z prawej strony nad każdym widokiem, także w grze.\n- **Zakładka Znajomi** — wyszukiwarka (wielkość liter i polskie znaki bez znaczenia: `ł` jak `l`), przypięta sekcja **Zaproszenia do znajomych**, grupy **Grają teraz**, **Online** i **Offline** z awatarami, statusem i przyciskami **Dołącz** / **Usuń** (z potwierdzeniem).\n- **Zakładka Zaproszenia** — przychodzące (**Akceptuj** / **Odrzuć**) i wysłane (**Anuluj**).\n- **Zakładka Dodaj** — formularz `@nick` z walidacją konta w chmurze, Twój nick do zapraszania z kopiowaniem oraz **Ostatnio graliście razem**.\n- Panel zamyka się klawiszem Esc, kliknięciem tła albo krzyżykiem; niezalogowany widzi przycisk **Zaloguj się / utwórz konto**.\n\n### Dołączanie do gier\n\n- **Dołącz** uruchamia tę samą grę i wchodzi do jej pokoju (pokój = identyfikator gry).\n- W katalogu gra startuje od razu, a przy tej samej grze Player tylko wznawia wspólny pokój z komunikatem.\n- Przy innej grze pojawia się okno **Dołączyć do gry „Tytuł”?** z ostrzeżeniem, jaką grę opuścisz: **Zmień grę i dołącz** / **Zostań**. Esc i kliknięcie tła zamykają tylko okno.\n- **Sekcja Znajomi online** na stronie Odkrywaj pokazuje karty gier znajomych z przyciskiem **Dołącz**.\n- **Ostatnio graliście razem** — gracze spotkani w pokojach multiplayera są zapamiętywani lokalnie (do 24) i można ich dodać jednym kliknięciem.\n\n### W grze i w pauzie\n\n- Przycisk **Znajomi** na górnym pasku gry otwiera panel i automatycznie pauzuje grę; w pauzie działa osobny przycisk **Znajomi** z licznikiem online.\n- Esc w grze zamyka panel lub okno i zostawia pauzę (gra nie wznawia się przypadkiem); w pauzie klawisze nie sterują postacią, więc Spacja i Enter obsługują przyciski (np. **Wróć do gry**).\n- Widok **Znajomi** w menu po lewej został przebudowany: wyszukiwarka, podsumowanie (online / w grze / offline), **Znajomi online**, **Ostatnio graliście razem** i poradnik.\n\n### Zgodność i aktualizacja\n\n- Protokół znajomych w chmurze bez zmian (`friends.js`): retained `flaruno/v1/friends/<nick>`, `flaruno/v1/friend-requests/<do>/<od>`, `flaruno/v1/friend-events/<do>/<od>`, `flaruno/v1/presence/<nick>` — znajomi z 0.11.0 i 0.12.0 widzą się nawzajem.\n- Stare zapisy `game.json`, stare profile, konta bez e-maila, skrypty i multiplayer działają bez zmian.\n- **Wysyłka e-maili przez Brevo nadal nieaktywna** w tym wydaniu (brak klucza API i zweryfikowanego nadawcy w kompilacji) — ekrany i logika są gotowe.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.12.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "znajomi-w-playerze",
   "kind": "post",
   "title": "Znajomi w Playerze: zaproszenia, status online i dołączanie do gier",
   "date": "2026-12-25T12:00:00Z",
   "category": "Multiplayer",
   "tags": [
    "Multiplayer",
    "Player",
    "Znajomi"
   ],
   "excerpt": "Nowa zakładka Znajomi w FLARUNO Player: zapraszanie po nicku po małpce, akceptowanie i odrzucanie zaproszeń, status online i „gra teraz w…”, przycisk Dołącz do gry znajomego oraz dodawanie znajomych z listy graczy w HUD.",
   "emoji": "🤝",
   "accent": "violet",
   "pinned": false,
   "body": "# Znajomi w Playerze: zaproszenia, status online i dołączanie do gier\n\nFLARUNO Player w wydaniu **0.11.0** dostaje zakładkę **Znajomi** — zapraszasz znajomych po unikalnym nicku po małpce, widzisz, kto jest online i w co gra, a jednym kliknięciem dołączasz do jego gry. Wszystko działa przez tę samą chmurę FLARUNO (publiczny broker MQTT), bez własnego serwera i bez wpisywania adresów.\n\n## Jak dodać znajomego\n\n1. Zaloguj się do Playera i kliknij **Znajomi** w menu po lewej. Przy pozycji w menu pojawia się czerwony licznik oczekujących zaproszeń.\n2. W polu **Dodaj znajomego** wpisz nick po małpce drugiej osoby, np. `@malpa_kuba`, i kliknij **Zaproś**. Wielkość liter nie ma znaczenia.\n3. Player sprawdza w chmurze, czy konto o takim nicku istnieje. Od razu podpowie też, gdy próbujesz dodać siebie, gdy osoba jest już Twoim znajomym albo gdy zaproszenie już czeka.\n4. Druga osoba widzi zaproszenie w zakładce **Znajomi** — może je **Zaakceptować** albo **Odrzucić**. Wysłane zaproszenia są na liście **Wysłane zaproszenia**, gdzie możesz je **Anulować**.\n\nZaprosić można też bezpośrednio z gry: w liście graczy w HUD (przycisk **online**) przy nieznajomym pojawia się **Dodaj do znajomych**, a przy osobie, która już Cię zaprosiła — **Akceptuj**. Znajomi mają plakietkę **Znajomy**, a wysłane zaproszenie — **Zaproszono**.\n\n## Status online i dołączanie do gry\n\nNa liście znajomych każdy wpis ma awatar w kolorach postaci i status:\n\n- **Online w Playerze** (zielona kropka) — znajomy ma otwartego Playera,\n- **Gra teraz w „Tytuł”** (złota kropka) — znajomy jest w grze; przy wpisie zapala się przycisk **Dołącz**,\n- **Offline** — brak aktywnej sesji.\n\nKliknięcie **Dołącz** uruchamia tę samą grę i wchodzi do jej pokoju w chmurze — tak samo, jakbyście oboje weszli do gry ręcznie. Player szuka gry najpierw wśród gier lokalnych i pobranych z chmury, a gdy jej nie ma, odświeża katalog. Jeśli znajomy gra w swoją nieopublikowaną grę, Player podpowie, żeby poprosić go o publikację albo plik `game.json`.\n\nUsunięcie znajomego jest dwustopniowe: **Usuń** → potwierdzenie **Usuń** (albo **Anuluj** / Esc). Osoba znika z listy u obu graczy.\n\n## Co siedzi pod spodem\n\nZnajomi korzystają z wiadomości **retained** na brokerze MQTT, więc lista przetrwa ponowne uruchomienie Playera i jest widoczna na każdym komputerze tego samego konta:\n\n- `flaruno/v1/friends/<nick>` — zaakceptowana lista znajomych,\n- `flaruno/v1/friend-requests/<do>/<od>` — oczekujące zaproszenie,\n- `flaruno/v1/friend-events/<do>/<od>` — odpowiedź (akceptacja, odrzucenie, usunięcie),\n- `flaruno/v1/presence/<nick>` — obecność i informacja o grze.\n\nObecność jest odświeżana co 10 sekund i wygasa po 30 sekundach ciszy; wylogowanie i zamknięcie Playera czyszczą ją od razu (testament MQTT). Lista znajomych jest buforowana w `localStorage`, a po zerwaniu połączenia Player sam łączy się ponownie i dociąga aktualny stan z chmury.\n\n## Bezpieczeństwo\n\nTo nadal publiczny broker bez autoryzacji — jak cała chmura FLARUNO. Lista znajomych, zaproszenia i obecność są jawne, a ktoś znający temat może nadpisać cudzy wpis. Nie używaj znajomych do prywatnych rozmów ani ważnych danych."
  },
  {
   "id": "wydanie-0-11-0",
   "kind": "release",
   "releaseTag": "v0.11.0",
   "version": "0.11.0",
   "title": "FLARUNO 0.11.0 — Znajomi w Playerze: zaproszenia, status online i dołączanie do gier",
   "shortTitle": "Znajomi w Playerze: zaproszenia, status online i dołączanie do gier",
   "date": "2026-12-25T08:27:44Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Znajomi"
   ],
   "excerpt": "Nowa zakładka Znajomi w FLARUNO Player: zapraszanie po nicku po małpce, akceptowanie i odrzucanie zaproszeń, status online i „gra teraz w…”, przycisk Dołącz do gry znajomego oraz dodawanie znajomych z listy graczy w HUD.",
   "emoji": "🤝",
   "accent": "violet",
   "pinned": false,
   "body": "## FLARUNO 0.11.0 — Znajomi w Playerze\n\nTo wydanie dodaje **znajomych** w FLARUNO Player: zapraszanie po nicku po małpce, akceptowanie i odrzucanie zaproszeń, status online i „gra teraz w…”, dołączanie do gier znajomych oraz dodawanie znajomych z listy graczy w HUD.\n\n### Znajomi w Playerze\n\n- **Nowa zakładka Znajomi** w menu po lewej (z czerwoną plakietką liczby oczekujących zaproszeń) — lista znajomych, zaproszenia przychodzące i wysłane, poradnik oraz Twój nick do zapraszania.\n- **Dodawanie po nicku po małpce** — wpisz np. `@malpa_kuba` i kliknij **Zaproś**. Player sprawdza konto w chmurze (`flaruno/v1/account/<nick>`), a gdy konta nie ma, gdy to Ty, gdy osoba już jest znajomym albo zaproszenie czeka — pokazuje czytelny komunikat.\n- **Zaproszenia** — przychodzące można **Zaakceptować** lub **Odrzucić**, wysłane **Anulować**. Po akceptacji osoba od razu trafia na listy obu graczy.\n- **Status znajomych** — zielona kropka **Online w Playerze**, złota **Gra teraz w „…”** z przyciskiem **Dołącz**, szara **Offline**. Obecność jest wysyłana co 10 s i wygasa po 30 s bez odświeżenia; wylogowanie i zamknięcie Playera czyszczą ją od razu (testament MQTT).\n- **Dołącz do gry znajomego** — przycisk **Dołącz** uruchamia tę samą grę i wchodzi do jej pokoju w chmurze. Player szuka gry wśród lokalnych i pobranych z chmury, w razie potrzeby odświeża katalog; gdy gry nie ma (np. nieopublikowana gra znajomego), podpowiada, żeby poprosić o publikację albo plik `game.json`.\n- **Usuwanie** — dwustopniowe potwierdzenie (**Usuń** → **Usuń** / **Anuluj** / Esc); osoba znika u obu graczy.\n- **W grze** — w liście graczy w HUD przy nieznajomym jest **Dodaj do znajomych**, przy osobie, która Cię zaprosiła — **Akceptuj**, a znajomi mają plakietkę **Znajomy** (wysłane zaproszenie — **Zaproszono**).\n\n### Co nowego pod spodem\n\n- Nowy moduł `apps/web/player/friends.js`: klient MQTT oparty na retained wiadomościach `flaruno/v1/friends/<nick>`, `flaruno/v1/friend-requests/<do>/<od>`, `flaruno/v1/friend-events/<do>/<od>` i `flaruno/v1/presence/<nick>`, z ponownym łączeniem (1/2/4/8/15 s), dociąganiem stanu z chmury po połączeniu i buforowaniem listy w `localStorage`.\n- Obecność zawiera informację o grze (`setGame`), więc znajomi widzą „Gra teraz w…” bez dodatkowego kanału.\n\n### Zgodność i aktualizacja\n\n- Stare zapisy `game.json`, stare profile, konta bez e-maila, skrypty i multiplayer działają bez zmian.\n- **Wysyłka e-maili przez Brevo nadal nieaktywna** w tym wydaniu (brak klucza API i zweryfikowanego nadawcy w kompilacji) — ekrany i logika są gotowe.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.11.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "start-strony",
   "kind": "post",
   "title": "Witaj na nowej stronie FLARUNO!",
   "date": "2026-12-24T23:00:00Z",
   "category": "Ogłoszenia",
   "tags": [
    "Ogłoszenia"
   ],
   "excerpt": "Ruszyła oficjalna strona FLARUNO — aktualności, pełny changelog, dokumentacja skryptów, pobieranie z sumami SHA-256 i opisy obu aplikacji w jednym miejscu.",
   "emoji": "🌐",
   "accent": "blue",
   "pinned": false,
   "body": "# Witaj na nowej stronie FLARUNO!\n\nFLARUNO ma teraz swoje miejsce w sieci. Na tej stronie znajdziesz wszystko, co dotyczy **FLARUNO Player** i **FLARUNO Studio** — od najnowszych wydań, przez pełny changelog, po dokumentację skryptów i pliki do pobrania.\n\n## Co znajdziesz na stronie\n\n- **[Aktualności](aktualnosci.html)** — wpisy o wydaniach, nowych funkcjach, poradniki i ogłoszenia. Możesz je filtrować po kategoriach i przeszukiwać.\n- **[Changelog](changelog.html)** — całą historię wydań od pierwszego publicznego **Blockverse 0.2.0** (19 grudnia 2026) do **FLARUNO 0.10.0** (24 grudnia 2026), z plikami i sumami SHA-256 każdego wydania.\n- **[Skrypty](skrypty.html)** — dokumentację starego API oraz nowego API w stylu Robloxa (usługi, `Instance.new`, `Vector3`, `Color3`, zdarzenia, `task.*`) z przykładami w JavaScript i Lua.\n- **[Pobierz](pobierz.html)** — najnowsze pliki `.exe`, kroki instalacji, weryfikację SHA-256, informacje o aktualizatorze i archiwum starszych wydań.\n- **[Player](player.html)** i **[Studio](studio.html)** — co potrafią obie aplikacje, jak działają konta i multiplayer oraz jak tworzyć i publikować gry.\n- **[O projekcie](o-projekcie.html)** — architektura, technologie, bezpieczeństwo i plan rozwoju.\n\n## Co nowego w 0.10.0\n\nNajnowsze wydanie z 24 grudnia 2026 to przede wszystkim **skrypty w stylu Robloxa** w JavaScript i Lua: usługi `Workspace`, `Players`, `Lighting`, `ReplicatedStorage`, `ServerScriptService`, `StarterGui` i `RunService`, `Instance.new(\"Part\")`, `Vector3` i `Color3`, zdarzenia `Connect`/`Once`/`Wait`/`Fire`, `task.wait`/`spawn`/`delay`, `Players.PlayerAdded` oraz `RunService.Heartbeat`.\n\nCzęści tworzone przez skrypty są renderowane w świecie 3D i mają kolizje zarówno w Playerze, jak i w teście **Play/Stop** w Studiu. Edytor skryptów dostał autouzupełnianie API (**Ctrl+Spacja**), automatyczne domykanie nawiasów i cudzysłowów, wcięcia po Enter, komentarze **Ctrl+/** oraz numer linii przy błędzie składni Lua. Do tego doszły ulepszenia wydajności: numeryczne klucze bloków, rzadsze aktualizacje macierzy statycznych obiektów, limit animacji odległych monet i adaptacyjny `pixelRatio`. Szczegóły opisuje [changelog](changelog.html#v0-10-0) i wpis [o skryptach w stylu Robloxa](artykul.html?wpis=wydanie-0-10-0).\n\n## E-maile przez Brevo — status\n\nKonta graczy mają opcjonalny **e-mail**: można dodać go po zalogowaniu, potwierdzić 6-cyfrowym kodem i logować się kodem zamiast hasła. **Wysyłka e-maili przez Brevo nie jest jeszcze aktywna** — wydanie 0.10.0 zostało zbudowane bez klucza API i adresu nadawcy. Ekrany, walidacja adresów i logika wysyłki są gotowe; usługa zostanie włączona po skonfigurowaniu zmiennych `FLARUNO_BREVO_API_KEY` oraz `FLARUNO_MAIL_FROM` przy budowaniu kolejnego wydania. Konta bez e-maila, logowanie hasłem i reszta gry działają bez zmian.\n\n## Zaczynaj\n\n- [Pobierz FLARUNO 0.10.0](pobierz.html)\n- [Przeczytaj changelog](changelog.html)\n- [Zobacz, jak pisać skrypty](skrypty.html)\n- [Repozytorium na GitHubie](https://github.com/HyperZmylka/flaruno)"
  },
  {
   "id": "przewodnik-skrypty-roblox",
   "kind": "post",
   "title": "Przewodnik: skrypty w stylu Robloxa w FLARUNO",
   "date": "2026-12-24T22:20:00Z",
   "category": "Poradniki",
   "tags": [
    "Poradniki",
    "Skrypty",
    "Studio",
    "Player"
   ],
   "excerpt": "Usługi, Instance.new, Vector3 i Color3, zdarzenia, task.wait i ModuleScript — jak w jednym skrypcie połączyć nowe API z tym starym i co dzieje się w grze.",
   "emoji": "🧩",
   "accent": "violet",
   "pinned": false,
   "body": "# Przewodnik: skrypty w stylu Robloxa w FLARUNO\n\nOd wydania **0.10.0** skrypty w Studiu i Playerze mają API znane z Robloxa. Działa ono w **JavaScript** i **Lua (Lua 5.3 przez Fengari)** obok starego API `game.say`, `spawn_coin`, `on_update` — obie rodziny możesz mieszać w jednym skrypcie.\n\n## Od czego zacząć\n\nSkrypty dodajesz w Studiu w **Eksploratorze** przyciskiem **+** (albo z menu kontekstowego usługi):\n\n- **Script** — logika uruchamiana na starcie gry (domyślnie w `ServerScriptService`),\n- **LocalScript** — logika po stronie gracza, uruchamiana po skryptach Script (domyślnie w `StarterGui`),\n- **ModuleScript** — kod wielokrotnego użytku, ładowany przez `require(\"Nazwa\")` (domyślnie w `ReplicatedStorage`).\n\nKolejność startu jest stała: stare skrypty globalne JavaScript, stare skrypty globalne Lua, potem Script, a na końcu LocalScript. ModuleScripty nie startują same.\n\n## Usługi\n\nZamiast sięgać po zmienne globalne, pobierz usługę z `game`:\n\n```js\nconst Players = game.GetService(\"Players\");\nconst RunService = game.GetService(\"RunService\");\nconst Lighting = game.GetService(\"Lighting\");\n```\n\nW Lua używasz dwukropka:\n\n```lua\nlocal Players = game:GetService(\"Players\")\nlocal RunService = game:GetService(\"RunService\")\nlocal Lighting = game:GetService(\"Lighting\")\n```\n\nDostępne usługi to `Workspace`, `Players`, `Lighting`, `ReplicatedStorage`, `ServerScriptService`, `StarterGui` i `RunService`. Skrót `workspace` (oraz `game.Workspace`) wskazuje świat gry.\n\n## Tworzenie części\n\nNowe części powstają przez `Instance.new(\"Part\")`. Ustawienie `Parent = workspace` dodaje je do świata 3D: są renderowane i mają kolizje zarówno w Playerze, jak i w teście **Play/Stop** w Studiu.\n\n```js\n// Script „Platforma” (ServerScriptService)\nconst RunService = game.GetService(\"RunService\");\n\nconst platform = Instance.new(\"Part\");\nplatform.Name = \"Platforma\";\nplatform.Size = new Vector3(6, 1, 6);\nplatform.Position = new Vector3(0, 4, 0);\nplatform.Color = Color3.fromRGB(90, 170, 255);\nplatform.Parent = workspace;\n\nlet angle = 0;\nRunService.Heartbeat.Connect((dt) => {\n  angle += dt;\n  platform.Position = new Vector3(Math.sin(angle) * 3, 4, 0);\n});\n```\n\nTo samo w Lua — zwróć uwagę na `Vector3.new` i `Color3.fromRGB`:\n\n```lua\n-- Script „Platforma” (ServerScriptService)\nlocal RunService = game:GetService(\"RunService\")\n\nlocal platform = Instance.new(\"Part\")\nplatform.Name = \"Platforma\"\nplatform.Size = Vector3.new(6, 1, 6)\nplatform.Position = Vector3.new(0, 4, 0)\nplatform.Color = Color3.fromRGB(90, 170, 255)\nplatform.Parent = workspace\n\nlocal angle = 0\nRunService.Heartbeat:Connect(function(dt)\n  angle = angle + dt\n  platform.Position = Vector3.new(math.sin(angle) * 3, 4, 0)\nend)\n```\n\nCzęści mają właściwości `Name`, `Parent`, `ClassName`, `FullName`, `Position`, `Size`, `Color`, `Transparency`, `Anchored`, `CanCollide` i inne. Zmiana właściwości w trakcie gry od razu działa na scenie, a `Destroy()` usuwa obiekt.\n\n## Zdarzenia i gracze\n\nZdarzenia to sygnały (`Signal`) z metodami `Connect`, `Once`, `Wait` i `Fire`. Poza własnymi zdarzeniami z `BindableEvent` i `RemoteEvent` dostępne są `ChildAdded`, `ChildRemoved`, `Destroying`, `Changed`, `GetPropertyChangedSignal(\"Position\")`, `Players.PlayerAdded`, `Players.PlayerRemoving` oraz `RunService.Heartbeat`, `Stepped` i `RenderStepped`.\n\n```js\nconst Players = game.GetService(\"Players\");\n\nPlayers.PlayerAdded.Connect((player) => {\n  print(\"Dołączył:\", player.Name);\n  playersList.push(player.Name);\n});\n\nPlayers.PlayerRemoving.Connect((player) => {\n  print(\"Wyszedł:\", player.Name);\n});\n```\n\n```lua\nlocal Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n  print(\"Dołączył:\", player.Name)\nend)\n\nPlayers.PlayerRemoving:Connect(function(player)\n  print(\"Wyszedł:\", player.Name)\nend)\n```\n\n`PlayerAdded` dostaje gracza z polem `Name`. W Playerze lokalny gracz jest zgłaszany na starcie, a zdalni gracze przy dołączaniu i opuszczaniu pokoju w multiplayerze. W Studiu podczas testu jest tylko `LocalPlayer`.\n\n## Czekanie bez blokowania gry\n\n`task.wait(sekundy)` w JavaScript zwraca Promise, a w Lua wstrzymuje bieżący wątek (każdy skrypt i callback Lua ma własny wątek, więc gra działa dalej). Bez argumentu czeka jedną klatkę.\n\n```js\nconst part = Instance.new(\"Part\");\npart.Parent = workspace;\ntask.delay(2, () => part.Destroy());\n```\n\n```lua\nlocal part = Instance.new(\"Part\")\npart.Parent = workspace\ntask.wait(2)\npart:Destroy()\n```\n\nDostępne są też `task.spawn(fn, ...)`, `task.delay(s, fn)`, `task.defer(fn)` i `task.cancel(zadanie)`. `:Wait()` na zdarzeniu działa podobnie jak `task.wait`, ale zwraca argumenty wywołania `Fire`.\n\n## Moduły i require\n\nModuleScript w JavaScript zwraca wartość przez `module.exports`, a w Lua przez `return`. Ładuje go `require(\"Nazwa\")` w obu językach (w JavaScript też `game.require(\"Nazwa\")`). Moduł jest wykonywany raz, a wynik jest pamiętany.\n\n```js\n// ModuleScript „Nagroda” (ReplicatedStorage)\nmodule.exports = { bonus: 5, dodaj: (wynik) => wynik + 5 };\n```\n\n```js\n// Script „Start” (ServerScriptService)\nconst nagroda = require(\"Nagroda\");\ngame.say(\"Bonus: \" + nagroda.dodaj(1));\n```\n\n```lua\n-- ModuleScript „LuaMod” (ReplicatedStorage)\nlocal M = {}\nfunction M.hello(name) return \"Cześć \" .. name end\nreturn M\n```\n\n```lua\n-- LocalScript (StarterGui)\nlocal mod = require(\"LuaMod\")\non_start(function() say(mod.hello(\"gracz\")) end)\n```\n\n## Dobre rady\n\n- **Sprawdzaj składnię przed testem.** W Studiu przycisk **Sprawdź składnię** (albo start Play) pokazuje błąd z numerem linii w Lua i komunikatem błędu w JavaScript.\n- **Błąd nie zatrzymuje gry.** Trafia do Konsoli w Studiu lub na czat w Playerze, z nazwą skryptu, typem i językiem.\n- **Używaj autouzupełniania.** W edytorze wpisz `game.`, `task.`, `Instance.` albo `part:` i naciśnij **Ctrl+Spacja**; lista podpowie dostępne pola i metody z krótkim opisem.\n- **Pamiętaj, że świat liczy się lokalnie.** Każdy gracz ma własne monety i wynik; wspólne są pozycje graczy i czat. Części tworzone skryptami istnieją lokalnie w każdym kliencie.\n- **Wolisz stare API?** Nadal działa bez zmian — możesz łączyć je z nowym w jednym skrypcie.\n\nPełna lista pól i metod jest na stronie [Skrypty i API](skrypty.html)."
  },
  {
   "id": "konta-e-mail-bezpieczenstwo",
   "kind": "post",
   "title": "Konta graczy, e-mail i bezpieczeństwo — co warto wiedzieć",
   "date": "2026-12-24T21:40:00Z",
   "category": "Konta",
   "tags": [
    "Konta",
    "Player"
   ],
   "excerpt": "Dwa nicki, hasło liczone tylko lokalnie, opcjonalny e-mail z kodem, publiczny rejestr kont i status wysyłki przez Brevo w wydaniu 0.10.0.",
   "emoji": "✉️",
   "accent": "gold",
   "pinned": false,
   "body": "# Konta graczy, e-mail i bezpieczeństwo — co warto wiedzieć\n\nKonto w FLARUNO Playerze ma **dwa nicki**, hasło i opcjonalny **e-mail**. Z konta korzystasz bez żadnego serwera do hostowania — rekord konta trafia do chmury FLARUNO (publiczny broker MQTT), a Player odczytuje go przy logowaniu.\n\n## Dwa nicki\n\n- **Nick** — zwykły nick widoczny w grze, na plakietce nad postacią i na czacie. **Może się powtarzać** — kilku graczy może mieć ten sam.\n- **Nick po małpie** (`@nick`) — **unikalny login** konta; wielkość liter nie ma znaczenia. Dozwolone są litery (także polskie), cyfry, kropka, kreska i podkreślnik (3–20 znaków). W formularzu jest przycisk **Wylosuj**.\n\nWiększość graczy widzi Cię po zwykłym nicku, ale w czacie pojawia się pełny zapis w rodzaju `Kuba (@kuba_malpa): wiadomość`. Nad głową postaci są dwa wiersze — zwykły nick i `@nick po małpie`. Wygląd postaci (strój, kolory, włosy) wynika z nicku po małpie, więc ta sama osoba wygląda tak samo u wszystkich.\n\n## Hasło nigdy nie opuszcza komputera\n\nHasło jest liczone lokalnie: w chmurze ląduje tylko losowa **sól (16 bajtów)** i **hash PBKDF2-SHA256 (120 000 iteracji)**. Logowanie liczy hash lokalnie i porównuje go stale-czasowo. Po zmianie hasła (przy logowaniu kodem z e-maila) zapisywana jest nowa sól i nowy hash, a stare hasło przestaje działać.\n\n## E-mail jest opcjonalny\n\n- Przy zakładaniu konta możesz podać e-mail. Gdy wysyłka jest skonfigurowana, Player sprawdza, czy adres i nick po małpie są wolne, wysyła **6-cyfrowy kod** ważny 10 minut (maks. 5 prób, ponowne wysłanie po 45 s) i w kolejnym oknie prosi o jego wpisanie. Konto powstaje dopiero po potwierdzeniu. Bez e-maila konto zakłada się od razu.\n- Po zalogowaniu e-mail możesz **dodać albo zmienić** (z kodem potwierdzającym) w panelu konta.\n- Zakładka **Kod z e-maila** pozwala zalogować się kodem, gdy zapomnisz hasła — nowe hasło można ustawić od razu przy logowaniu.\n- Jeden adres może być przypisany tylko do jednego konta.\n\n## Ważne: wysyłka Brevo nie jest jeszcze aktywna\n\nWysłanie kodu obsługuje usługa **Brevo** (`api.brevo.com`), wywoływana prosto z aplikacji. Klucz API i adres nadawcy są wstrzykiwane dopiero przy budowaniu wydania ze zmiennych `FLARUNO_BREVO_API_KEY` i `FLARUNO_MAIL_FROM` — nie ma ich w repozytorium.\n\n**Wydanie 0.10.0 zostało zbudowane bez tych zmiennych**, więc przy próbie wysłania kodu Player pokaże komunikat, że wysyłka e-maili nie jest skonfigurowana. Ekrany, walidacja i logika są gotowe, a usługa zostanie włączona po skonfigurowaniu nadawcy i zbudowaniu kolejnego wydania. Do tego czasu działają konta bez e-maila i logowanie hasłem.\n\n## Publiczny rejestr — co to oznacza w praktyce\n\n- Rekord konta jest publiczny: ktoś znający Twój nick po małpie może odczytać e-mail przypisany do konta (jest jawny), a także nadpisać rekord — nie znając hasła, może zablokować lub przejąć nick po małpie.\n- **Nie używaj tu ważnych haseł** i nie podawaj adresu e-mail, którego nie chcesz upublicznić. To logowanie do gry towarzyskiej, nie do banku.\n- Kody e-mail (6 cyfr) są losowane w Playerze, trzymane tylko w pamięci do 10 minut i nie są zapisywane w chmurze.\n- Konta z wersji 0.4.0 zapisane w `accounts.json` nie są przenoszone — trzeba założyć konto jeszcze raz.\n- Więcej o planach (własna chmura z sesjami i tokenami) znajdziesz w [planie rozwoju](artykul.html?wpis=plan-rozwoju)."
  },
  {
   "id": "wydanie-0-10-0",
   "kind": "release",
   "releaseTag": "v0.10.0",
   "version": "0.10.0",
   "title": "FLARUNO 0.10.0 — Skrypty w stylu Robloxa, szybsze granie i konta z e-mailem",
   "shortTitle": "Skrypty w stylu Robloxa, szybsze granie i konta z e-mailem",
   "date": "2026-12-24T21:14:33Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Studio",
    "Skrypty",
    "Konta",
    "Wydajność"
   ],
   "excerpt": "Skrypty w stylu Robloxa w JavaScript i Lua, edytor z autouzupełnianiem API, części tworzone przez skrypty z kolizjami, adaptacyjna wydajność oraz konta z opcjonalnym e-mailem.",
   "emoji": "🚀",
   "accent": "violet",
   "pinned": false,
   "body": "## FLARUNO 0.10.0 — Skrypty w stylu Robloxa, szybsze granie i konta z e-mailem\n\nTo wydanie łączy nowości **0.9.0** (konta z e-mailem) i **0.10.0** (skrypty oraz wydajność).\n\n### Skrypty w stylu Robloxa (Player i Studio)\n\n- **Usługi i obiekty**: `game.GetService(\"Players\")` / `game:GetService(\"Players\")` — Workspace, Players, Lighting, ReplicatedStorage, ServerScriptService, StarterGui, RunService; `Instance.new(\"Part\")`, `\"Folder\"`, `\"BindableEvent\"`, `\"RemoteEvent\"`, `\"StringValue\"`, `\"NumberValue\"`, `\"BoolValue\"`.\n- **Części w świecie**: `Name`, `Parent`, `Position`, `Size`, `Color`, `Transparency`, `Anchored`, `CanCollide` — części tworzone przez skrypty są renderowane i mają kolizje w Playerze oraz w teście Play/Stop; zmiany działają w locie, a `Destroy()` usuwa część.\n- **Vector3 i Color3** z operatorami (Lua) i metodami (JS): `Vector3.new`, `Color3.fromRGB`, `fromHex`, `ToHex`, `Magnitude`, `Unit` i inne.\n- **Zdarzenia**: `Connect`, `Once`, `Wait`, `Fire`, `ChildAdded`, `ChildRemoved`, `Destroying`, `Changed`, `GetPropertyChangedSignal`, `Players.PlayerAdded` / `PlayerRemoving` (zdalni gracze w multiplayerze; lokalny gracz na starcie), `RunService.Heartbeat/Stepped/RenderStepped`, `RemoteEvent` (`FireServer`/`FireClient`/`FireAllClients`, `OnServerEvent`/`OnClientEvent`).\n- **Zadania**: `task.wait(s)` (Promise w JS, wstrzymanie wątku w Lua), `task.spawn`, `task.delay`, `task.defer`, `task.cancel`; każdy skrypt i callback Lua działa w osobnym wątku, więc czekanie nie blokuje gry.\n- **Pozostałe**: `print`, `warn`, `script`, `workspace`, `require(\"Nazwa\")` (JS i Lua, także ModuleScript), `FindFirstChild`, `WaitForChild`, `GetChildren`, `GetDescendants`, `IsA`, `Destroy` i inne.\n- **Stare API i stare skrypty działają bez zmian** — można łączyć je z nowym API w jednym skrypcie.\n\n### Edytor skryptów w Studiu\n\n- **Autouzupełnianie API** z opisami — podpowiedzi w trakcie pisania, po `game.GetService(\"` lista usług; **Ctrl+Spacja** otwiera pełną listę, strzałki wybierają, **Tab/Enter** wstawia, **Esc** zamyka.\n- **Automatyczne domykanie** nawiasów i cudzysłowów, mądry Backspace, **Enter** z wcięciem nowej linii, **Ctrl+/** komentuje lub odkomentowuje zaznaczone linie.\n- Kolorowanie nowego API, zaktualizowane przykłady dla Script/LocalScript/ModuleScript, numer linii przy błędzie składni Lua, poprawiona pomoc API w Inspektorze → Skrypty.\n\n### Wydajność grania\n\n- Szybsze sprawdzanie kolizji bloków (numeryczne klucze zamiast łączenia tekstów) i rzadsze aktualizacje macierzy nieruchomych obiektów (bloki, teren, modele, części skryptów).\n- Monety daleko od gracza nie są co klatkę animowane ani sprawdzane.\n- **Adaptacyjna rozdzielczość**: przy spadku płynności gra obniża pixelRatio (do 0.75), a przy zapasie mocy podnosi z powrotem; pomiary przy karcie w tle są pomijane.\n- Szybsze próbkowanie wysokości terenu i mniej tymczasowych obiektów w pętli gry (kamera).\n\n### Konta z e-mailem (z 0.9.0)\n\n- Opcjonalny e-mail na koncie: potwierdzenie 6-cyfrowym kodem, dodawanie i zmiana w panelu konta oraz logowanie kodem z e-maila (z opcjonalną zmianą hasła).\n- Walidacja i normalizacja adresów, zgodność ze starymi profilami i kontami bez e-maila.\n- **Uwaga:** w tym wydaniu wysyłka e-maili przez Brevo nie jest jeszcze aktywna (brak klucza API w kompilacji) — ekrany i logika są gotowe, a wysyłka zostanie włączona w kolejnym wydaniu po skonfigurowaniu nadawcy.\n\n### Zgodność i aktualizacja\n\n- Stare zapisy `game.json`, stare profile, konta bez e-maila oraz stare skrypty JavaScript/Lua działają bez zmian.\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji; sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.10.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "plan-rozwoju",
   "kind": "post",
   "title": "Co dalej z FLARUNO? Plan rozwoju",
   "date": "2026-12-24T20:30:00Z",
   "category": "Ogłoszenia",
   "tags": [
    "Ogłoszenia"
   ],
   "excerpt": "Wspólny stan gry, skrypty w rdzeniu Rusta, własna chmura, więcej funkcji edytora i podpisany instalator — pięć kierunków na kolejne wydania.",
   "emoji": "🗺️",
   "accent": "cyan",
   "pinned": false,
   "body": "# Co dalej z FLARUNO? Plan rozwoju\n\nFLARUNO 0.10.0 domyka duży etap: są dwie aplikacje desktopowe, edytor 3D z terenem i modelami, Eksplorator z usługami i skryptami, multiplayer w chmurze, konta z opcjonalnym e-mailem oraz aktualizacje z weryfikacją SHA-256. Co dalej? Poniżej pięć kierunków, nad którymi projekt będzie pracował. To plany bez sztywnych terminów — kolejność może się zmieniać.\n\n## 1. Wspólny stan gry\n\nDziś świat i monety liczą się lokalnie u każdego gracza, a wspólne są pozycje postaci i czat. Kolejnym krokiem jest **autorytatywny serwer**, który będzie pilnował zbierania monet, wyników i respawnu, a także umożliwi wspólne cele drużynowe.\n\n## 2. Skrypty w rdzeniu Rusta\n\nSkrypty wykonują się teraz w WebView: JavaScript przez `new Function`, a Lua przez Fengari. Docelowo logika skryptów trafi do rdzenia w Rust (`rquickjs`, `mlua`) z piaskownicą i limitami czasu czy pamięci — to bezpieczniejsze i bardziej przewidywalne środowisko dla kodu gier.\n\n## 3. Własna chmura i konta\n\nMultiplayer, katalog gier i konta korzystają z publicznego brokera MQTT (HiveMQ) z założenia bez serwera. Użytkownicy z publicznego brokera wiedzą, że tematy są jawne. Własna chmura ma dać sesje i tokeny, moderację oraz bezpieczniejsze odzyskiwanie haseł.\n\n## 4. Więcej funkcji edytora\n\nStudio ma już Move/Rotate/Scale, siedem kształtów modeli, Terrain Editor, Eksplorator i edytor skryptów. W planach są m.in. zaznaczanie obszaru, wgrywanie paczek oraz własne modele i dźwięki.\n\n## 5. Instalator i podpis\n\nPliki `.exe` nie są podpisane certyfikatem, więc Windows SmartScreen może ostrzec przy pierwszym uruchomieniu. Docelowo wydania mają dostać podpisany instalator Windows i podpisane aktualizacje; dziś integralność zapewniają HTTPS GitHuba i sumy SHA-256 z `SHA256SUMS.txt`.\n\n## Przy okazji: e-maile przez Brevo\n\nWysyłka kodów e-mail przez Brevo jest zaimplementowana, ale w wydaniu 0.10.0 nieaktywna — brakuje klucza API i zweryfikowanego adresu nadawcy w kompilacji. Gdy zostaną skonfigurowane, wystarczy zbudować wydanie z `FLARUNO_BREVO_API_KEY` i `FLARUNO_MAIL_FROM`, żeby logowanie kodem i potwierdzanie adresów zaczęły działać.\n\nMasz pomysł na kierunek rozwoju? Otwórz zgłoszenie albo zajrzyj do kodu w [repozytorium FLARUNO](https://github.com/HyperZmylka/flaruno)."
  },
  {
   "id": "multiplayer-bez-serwera",
   "kind": "post",
   "title": "Jak działa multiplayer FLARUNO bez hostowania serwera",
   "date": "2026-12-24T12:00:00Z",
   "category": "Multiplayer",
   "tags": [
    "Multiplayer",
    "Player"
   ],
   "excerpt": "Pokoje per gra, obecność przez hello/state/bye, czat z limitem i automatyczne wznawianie połączenia — wszystko przez publiczny broker MQTT.",
   "emoji": "📡",
   "accent": "violet",
   "pinned": false,
   "body": "# Jak działa multiplayer FLARUNO bez hostowania serwera\n\nW FLARUNO nie ma przycisku „Hostuj serwer” ani pola z adresem. Po wejściu do gry **Player sam łączy się z chmurą** i pokazuje pozostałych graczy w tej samej grze oraz wspólny czat. Jak to możliwe bez własnego serwera?\n\n## Publiczny broker MQTT jako chmura\n\nPlayer łączy się z publicznym brokerem **HiveMQ** przez bezpieczny WebSocket (`wss://broker.hivemq.com:8884/mqtt`). Ruch wychodzi z komputera na zewnątrz, więc działa też za routerem i NAT-em oraz między komputerami w różnych sieciach.\n\nKażda gra ma osobny pokój — temat `flaruno/v1/rooms/<id gry>/events`. Gracze widzą tylko osoby grające w tę samą grę. Wystarczy, że obaj wejdziecie do tego samego świata: gry przykładowe mają te same identyfikatory, a własną grę można skopiować znajomemu jako plik `game.json` albo stworzyć u siebie grę o tym samym ID.\n\n## Co jest synchronizowane\n\n- **Pozycja i obrót postaci** — wysyłane około 12 razy na sekundę, rzadziej bez ruchu, płynnie interpolowane. Nowi gracze widzą wszystkich od razu po dołączeniu.\n- **Czat pokoju** — Enter otwiera czat, wiadomości widzą wszyscy w grze. Obowiązuje limit 3 wiadomości na 4 sekundy i do 200 znaków.\n- **Dołączanie i wychodzenie** — komunikaty na czacie i licznik graczy online.\n- **Tożsamość** — zwykły nick i `@nick po małpie` na dwóch wierszach nad głową; czat pokazuje wpisy w formacie `Kuba (@kuba_malpa): wiadomość`.\n\n## Jak działa obecność\n\nPo wejściu gracz wysyła `hello`, a pozostali odpowiadają swoim `state`. Potem każdy co ~1,2 sekundy odświeża swój stan, więc nowi gracze od razu widzą wszystkich. Wyjście z gry wysyła `bye`. Nagłe zerwanie połączenia wykrywa broker (testament MQTT — automatycznie dostarczone `bye`) albo klient po 6 sekundach ciszy od danego gracza.\n\nPo utracie łącza Player próbuje połączyć się ponownie: po 1 s, 2 s, 4 s, 8 s, a potem co 15 s. Wiadomości są walidowane i czyszczone, a własne publikacje nie dublują się na czacie. Identyfikator gracza jest losowy dla każdej sesji.\n\nFormat wiadomości (JSON, QoS 0):\n\n```text\nhello  {\"t\":\"hello\",\"id\":..,\"name\":\"..\",\"monkey\":\"..\",\"x\":..,\"y\":..,\"z\":..,\"ry\":..}\nstate  {\"t\":\"state\",\"id\":..,\"name\":\"..\",\"monkey\":\"..\",\"x\":..,\"y\":..,\"z\":..,\"ry\":..}\nchat   {\"t\":\"chat\",\"id\":..,\"name\":\"..\",\"monkey\":\"..\",\"text\":\"..\",\"at\":..,\"c\":\"...\"}\nbye    {\"t\":\"bye\",\"id\":..,\"name\":\"..\",\"monkey\":\"..\"}\n```\n\n## Ograniczenia, o których trzeba wiedzieć\n\n- HiveMQ to publiczny broker testowy — bez gwarancji dostępności i SLA. FLARUNO nie ma własnego serwera w chmurze.\n- QoS 0 nie gwarantuje dostarczenia pojedynczej wiadomości (stan postaci i tak jest odświeżany).\n- Tematy i wiadomości są publiczne. Ktoś może czytać czat, pisać pod cudzym nickiem albo zakłócać pokój; klient odrzuca uszkodzone dane, czyści znaki sterujące i ogranicza długości pól.\n- **Świat i monety liczą się lokalnie u każdego gracza** — nie ma wspólnego, autorytatywnego stanu gry. Wspólne zbieranie monet wymagałoby serwera gry (jest w planach).\n- Brak połączenia z chmurą nie blokuje gry: świat działa dalej offline, a czat jest wyłączony z komunikatem.\n\n## Skąd się to wzięło\n\nAutomatyczny multiplayer w chmurze pojawił się w wydaniu **0.5.0** (21 grudnia 2026), zastępując wcześniejsze hostowanie serwera WebSocket. Źródła dawnego `flaruno-server.exe` zostają w repozytorium, ale aplikacja nie jest już częścią wydań. Szczegóły zmian znajdziesz w [changelogu](changelog.html)."
  },
  {
   "id": "aktualizacje-sha256",
   "kind": "post",
   "title": "Jak FLARUNO się aktualizuje i jak samemu sprawdzić SHA-256",
   "date": "2026-12-23T10:30:00Z",
   "category": "Poradniki",
   "tags": [
    "Poradniki",
    "Player",
    "Studio"
   ],
   "excerpt": "Przycisk wersji, pobieranie z GitHub Releases, weryfikacja sum z SHA256SUMS.txt i ręczne sprawdzenie plików w PowerShellu.",
   "emoji": "🔐",
   "accent": "green",
   "pinned": false,
   "body": "# Jak FLARUNO się aktualizuje i jak samemu sprawdzić SHA-256\n\nObie aplikacje — Player i Studio — sprawdzają najnowsze wydanie na GitHubie przy starcie oraz po kliknięciu przycisku z wersją (np. `v0.10.0`) w prawym górnym rogu. Gdy jest nowsze wydanie, aplikacja pokazuje jego opis i proponuje aktualizację.\n\n## Jak działa aktualizator\n\n1. Aplikacja pobiera informacje o najnowszym wydaniu z GitHub Releases.\n2. Po kliknięciu **Zainstaluj i uruchom ponownie** pobiera pliki `.exe` do folderu tymczasowego.\n3. Sprawdza ich sumy **SHA-256** z pliku `SHA256SUMS.txt` dołączonego do wydania.\n4. Uruchamia pomocnik PowerShell, który po zamknięciu aplikacji podmienia pliki obok siebie i włącza aplikację ponownie.\n\nAktualizator nie wymaga uprawnień administratora, jeśli folder z aplikacją jest zapisywalny. Pobiera zawsze **najnowsze** wydanie, więc starsze wersje same zauważą nowe wydanie — nawet jeśli pominęły kilka numerów.\n\nAktualizację można też uruchomić z wiersza poleceń (bez otwierania okna):\n\n```powershell\n.\\flaruno-player.exe --update\n# wynik: %TEMP%\\flaruno-update-cli.log\n```\n\n## Jak samemu sprawdzić pliki\n\nPobierz z wydania `flaruno-player.exe`, `flaruno-studio.exe` oraz `SHA256SUMS.txt` i trzymaj je w jednym folderze. W PowerShellu w tym folderze wpisz:\n\n```powershell\nGet-FileHash .\\flaruno-player.exe -Algorithm SHA256\nGet-FileHash .\\flaruno-studio.exe -Algorithm SHA256\nGet-Content .\\SHA256SUMS.txt\n```\n\nFormat `SHA256SUMS.txt` jest prosty: hash małymi literami, dwie spacje i nazwa pliku. Hashe z `Get-FileHash` (kolumna `Hash`) muszą być identyczne jak te w pliku. Aktualne sumy dla 0.10.0 są też na stronie [Pobierz](pobierz.html).\n\n## SmartScreen i podpisy\n\nPliki `.exe` nie są podpisane certyfikatem, więc Windows SmartScreen może przy pierwszym uruchomieniu wyświetlić ostrzeżenie. Wybierz **Więcej informacji → Uruchom mimo to**. Bezpieczeństwo aktualizacji opiera się na HTTPS GitHuba i sumach SHA-256; podpisany instalator jest jednym z punktów [planu rozwoju](artykul.html?wpis=plan-rozwoju).\n\n## Co warto wiedzieć o wersjach\n\n- Numeracja `0.x.0` oznacza, że każde wydanie podnosi drugą cyfrę.\n- Wydanie **0.9.0** nie ukazało się osobno — jego zmiany (konta z e-mailem) są częścią **0.10.0**.\n- Każde wydanie ma własny wpis w [changelogu](changelog.html) z listą plików i sumami SHA-256.\n- Stare zapisy `game.json`, stare profile i skrypty działają bez zmian — aktualizacja nie wymaga ręcznego przenoszenia danych (`Dokumenty\\Blockverse` trafia automatycznie do `Dokumenty\\FLARUNO`)."
  },
  {
   "id": "wydanie-0-8-0",
   "kind": "release",
   "releaseTag": "v0.8.0",
   "version": "0.8.0",
   "title": "FLARUNO 0.8.0 — Nowy wygląd graczy i ulepszony Player",
   "shortTitle": "Nowy wygląd graczy i ulepszony Player",
   "date": "2026-12-23T09:13:18Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player"
   ],
   "excerpt": "Zaokrąglone postacie z twarzą, włosami i plecakiem, animacje chodu, skoku i lądowania, palety strojów z nicku po małpie oraz odświeżony katalog, HUD i czat w Playerze.",
   "emoji": "🧑‍🚀",
   "accent": "pink",
   "pinned": false,
   "body": "## FLARUNO 0.8.0 — Nowy wygląd graczy i ulepszony Player\n\n### Player\n\n- **Nowy wygląd graczy** — strój, kolory, skóra i włosy postaci wynikają z palety przypisanej do nicku po małpie (`palettes.js`: 8 strojów, odcienie skóry i włosów). Dzięki temu ta sama osoba wygląda tak samo u wszystkich graczy, a jej kolory widać też w liście graczy i w awatarze konta.\n- **Dopracowana postać** — zaokrąglone bryły z miękkim cieniowaniem, twarz (oczy z błyskiem, brwi, uśmiech, rumieńce), włosy z grzywką, bluza z plecakiem, szelkami i emblematem, rękawy z mankietami i dłońmi, nogawki oraz buty z podeszwą i sznurówką. Pod postacią jest miękki cień, a lokalny gracz ma dodatkowo pierścień w kolorze swojego stroju.\n- **Animacje** — chód i bieg (praca rąk i nóg, kołysanie), skok, sprężyste przygięcie przy lądowaniu oraz delikatny oddech na postoju. Plakietka nad głową ma akcentową kropkę, gradient i cień, a nick zwykły i `@nick po małpie` są czytelne z daleka.\n- **Katalog gier** — karty mają tag motywu (Natura, Skarb, Neon…), autora z awatarem w kolorach jego postaci oraz plakietkę źródła (**Chmura** / **Lokalna**), a liczniki odmieniają się poprawnie (1 gra, 2 gry, 5 gier). Karuzela polecanych światów sama przewija się co ok. 7 s i pauzuje na hover/fokus, przy otwartym oknie lub grze oraz przy ograniczeniu animacji.\n- **Filtry i wyszukiwanie** — nad siatką gier są filtry **Wszystkie**, **Oficjalne**, **Społeczność** i **Z chmury**; wyszukiwarka reaguje na **Ctrl+K** oraz klawisz **/** (także z innego widoku), a pusty wynik pokazuje podpowiedź.\n- **Szczegóły gry** — modal ma baner w kolorze motywu, emoji, autora, źródło, tryb i tabelę faktów (gra, źródło, autor, tryb, sterowanie); zamyka się przyciskiem **×**, kliknięciem tła lub **Esc**.\n- **HUD gry** — pasek postępu monet podświetla się i rośnie po zdobyciu monety („bump”), pokazuje stan ukończenia celu oraz liczbę monet; przycisk **online** otwiera listę graczy w pokoju z awatarami w kolorach ich postaci, znacznikiem **Ty** i informacją o braku połączenia; podpowiedź sterowania (klawisze w stylu `WASD`, `Spacja`, `Shift`, `Mysz`, `Enter`, `Esc`) znika automatycznie po ok. 9 s i wraca przy nowej grze.\n- **Pauza i czat** — ekran pauzy pokazuje statystyki (monety/cel, gracze online) oraz rozpiskę klawiszy; czat działa z **Enter**, lista graczy zamyka się pierwsza przy **Esc**, a komunikaty w grze (np. o zebranej monecie) pojawiają się pod górnym paskiem.\n- **Dopracowane UI** — awatary w sidebarze i w koncie w kolorach palety, czytelny fokus klawiatury, brak poziomego paska przewijania oraz układ dostosowany do węższych okien (chowanie skrótu Ctrl+K, podpisów w pasku gry i zwijanie klawiszy pauzy do jednej kolumny).\n\n### Studio\n\n- Podbita wersja do **0.8.0** — pełna zgodność z grami i skryptami zapisanymi wcześniej (bez zmian w działaniu).\n\n### Zgodność\n\n- Stare zapisy `game.json` (bez modeli, terenu i skryptów z Eksploratora) oraz stare skrypty JavaScript/Lua działają bez zmian. Nowe gry i skrypty są w pełni kompatybilne z wersją 0.7.0.\n\n### Aktualizacja\n\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.8.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "przewodnik-studio",
   "kind": "post",
   "title": "Przewodnik po Studiu: od bloku do opublikowanej gry",
   "date": "2026-12-22T18:00:00Z",
   "category": "Poradniki",
   "tags": [
    "Poradniki",
    "Studio",
    "Skrypty"
   ],
   "excerpt": "Krok po kroku: nowa gra, budowanie i modele, Move/Rotate/Scale, teren, Eksplorator ze skryptami, test Play/Stop, publikacja i uruchomienie w Playerze.",
   "emoji": "🛠️",
   "accent": "pink",
   "pinned": false,
   "body": "# Przewodnik po Studiu: od bloku do opublikowanej gry\n\nFLARUNO Studio to desktopowy edytor 3D w duchu Roblox Studio. Poniżej szybka ścieżka od pustej sceny do gry, w którą zagrasz w Playerze — sam albo ze znajomymi.\n\n## 1. Nowa gra i budowa świata\n\nOtwórz **FLARUNO Studio** i utwórz nową grę (albo wczytaj istniejącą z listy). Wstążka narzędzi grupuje wszystko, co potrzebne:\n\n- **Buduj** (`B`) — stawia bloki na siatce: na podłodze, terenie albo przy istniejącym bloku. Kolor wybierasz w Toolboxie albo w zakładce **Zasoby** (15 kolorów).\n- **Moneta** (`C`) — dodaje monetę do zebrania.\n- **Model** (`M`) — dodaje bryłę 3D: sześcian, kulę, walec, stożek, piramidę, klin albo torus. Model ma nazwę, kolor, kształt, pozycję, obrót, skalę i przełącznik **Kolizja (solidna bryła)**.\n- **Usuń** (`X`) — usuwa zaznaczony obiekt; **Cofnij** (`Ctrl+Z`) obejmuje przekształcenia, dodawanie, usuwanie, edycję właściwości i całe pociągnięcie terenu. **Ctrl+D** duplikuje obiekt.\n\n## 2. Move, Rotate, Scale\n\nZaznaczony obiekt (model, monetę albo blok) przekształcasz własnym gizmo 3D w widoku:\n\n- **Przesuń** (`W`) — strzałki osi X/Y/Z przesuwają po jednej osi, a środkowa kula swobodnie w poziomie,\n- **Obróć** (`E`) — trzy pierścienie obracają model wokół osi X/Y/Z (co 1°),\n- **Skaluj** (`R`) — uchwyty skalują pojedynczą oś, a środkowy sześcian wszystkie naraz (zakres 0,1–8).\n\nDokładne wartości wpiszesz też w panelu **Właściwości**.\n\n## 3. Terrain Editor\n\nWybierz **Teren** (`T`). Pędzel działa w czterech trybach: **Podnieś**, **Obniż**, **Wygładź** (wyrównuje wysokości sąsiadów) i **Maluj** (koloruje teren wybranym kolorem), z regulacją rozmiaru (1–5) i siły (0,2–1,5). Teren to heightmapa 25×25 na obszarze 24×24 jednostek; tworzy się przy pierwszym malowaniu, a **Usuń teren** wraca do płaskiej planszy. Po terenie można chodzić.\n\n## 4. Eksplorator i skrypty\n\nEksplorator pokazuje świat jako drzewo usług: **Workspace**, **Players**, **Lighting**, **ReplicatedStorage**, **ServerScriptService** i **StarterGui**. Przycisk **+** w nagłówku (albo menu kontekstowe pod PPM) dodaje **Script**, **LocalScript** lub **ModuleScript** w JavaScript albo Lua do właściwej usługi.\n\nW edytorze skryptów masz m.in.:\n\n- **autouzupełnianie API** z opisami — wpisz `game.`, `task.`, `Instance.` albo wybierz usługę i naciśnij **Ctrl+Spacja**,\n- automatyczne domykanie nawiasów i cudzysłowów, wcięcia po **Enter** i komentarze **Ctrl+/**,\n- **Sprawdź składnię** z numerem linii błędu w Lua, **Przykład** dopasowany do typu skryptu oraz **▶ Testuj** (`Ctrl+Enter`).\n\nNowe API w stylu Robloxa (`game.GetService(\"Players\")`, `Instance.new(\"Part\")`, `Vector3`, `Color3`, `RunService.Heartbeat`, `task.wait`) działa tak samo w Studiu i w Playerze. Opisy znajdziesz na stronie [Skrypty i API](skrypty.html), a praktyczne wprowadzenie w [przewodniku po skryptach](artykul.html?wpis=przewodnik-skrypty-roblox).\n\n## 5. Test Play/Stop\n\nNaciśnij zielony **Play** (`F5`), żeby zagrać od razu w oknie Studia. Przed startem Studio sprawdza składnię niepustych skryptów — przy błędzie otwiera winny skrypt i nie zaczyna testu. W trybie testu działają fizyka (**WASD**, **Spacja** — skok, **Shift** — bieg, **mysz** — kamera), monety, modele, teren, kolizje i wszystkie skrypty. W Eksploratorze → **Players** pojawia się `LocalPlayer`. Zatrzymasz test przyciskiem **Stop** albo klawiszem **Esc**.\n\n## 6. Zapis, publikacja i granie\n\n- **Zapisz** (`Ctrl+S`) zapisuje grę lokalnie w `Dokumenty\\FLARUNO\\games\\<id>\\game.json` — razem z blokami, monetami, modelami, terenem, skryptami z Eksploratora (`scriptItems`) i starymi skryptami globalnymi.\n- **Opublikuj** wysyła pełny świat do katalogu FLARUNO w chmurze (temat MQTT `flaruno/v1/catalog/<id gry>`, limit ok. 220 KB). Katalog jest publiczny — nie umieszczaj w grach prywatnych danych.\n- **Player** zapisuje grę i otwiera **FLARUNO Player** od razu z uruchomioną grą.\n\nOpublikowana gra pojawi się u wszystkich w Playerze w sekcji **Odkrywaj** z plakietką „z chmury”. Wystarczy, że znajomi wejdą w tę samą grę, żeby zobaczyć się nawzajem i pisać na wspólnym czacie."
  },
  {
   "id": "wydanie-0-7-0",
   "kind": "release",
   "releaseTag": "v0.7.0",
   "version": "0.7.0",
   "title": "FLARUNO 0.7.0 — Eksplorator jak w Roblox Studio i skrypty w usługach",
   "shortTitle": "Eksplorator jak w Roblox Studio i skrypty w usługach",
   "date": "2026-12-22T09:33:40Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "Player",
    "Skrypty"
   ],
   "excerpt": "Drzewo usług Workspace, Players, Lighting, ReplicatedStorage, ServerScriptService i StarterGui, skrypty Script, LocalScript i ModuleScript w JavaScript i Lua oraz wspólny runtime w Playerze.",
   "emoji": "🗂️",
   "accent": "blue",
   "pinned": false,
   "body": "## FLARUNO 0.7.0 — Eksplorator jak w Roblox Studio i skrypty w usługach\n\n### Studio\n- **Nowy Eksplorator** — drzewo „Świat” z usługami **Workspace**, **Players**, **Lighting**, **ReplicatedStorage**, **ServerScriptService** i **StarterGui**: ikony, liczniki, zwijanie usług oraz wyszukiwarka filtrująca usługi i ich dzieci. Workspace pokazuje obiekty sceny (bloki, monety, modele) i informację o terenie, Players — `LocalPlayer` w trakcie testu, Lighting — źródła światła, a usługi skryptowe — swoje skrypty (w ServerScriptService także stare skrypty globalne).\n- **Script, LocalScript i ModuleScript** w JavaScript i Lua — dodawanie przyciskiem **+** w nagłówku Eksploratora (wybór języka i typu; skrypt trafia do zaznaczonej usługi lub do właściwej domyślnej), menu kontekstowe (PPM), zmiana nazwy (F2 albo Inspektor), duplikowanie (Ctrl+D), przenoszenie między usługami, włączanie/wyłączanie, usuwanie (Del, z potwierdzeniem przy niepustym kodzie) i unikalne nazwy.\n- **Edytor skryptów** — aktywny skrypt widać na chipie (np. `ReplicatedStorage › Moduł`), edytor pokazuje język skryptu, przykłady zależą od typu skryptu, a sprawdzanie składni działa jak wcześniej. Stare skrypty globalne są nadal dostępne jako „Skrypty globalne”.\n- **Inspektor** — właściwości skryptu (nazwa, typ, język, usługa-rodzic, przełącznik włączony) oraz opis usługi po jej kliknięciu.\n- **Play/Stop** — przed startem Studio sprawdza składnię skryptów (przy błędzie otwiera winny skrypt i pokazuje komunikat), w czasie testu w Players widać `LocalPlayer`, a skrypty z Eksploratora działają razem ze starymi. Błędy skryptów trafiają do Konsoli z nazwą skryptu, typem i językiem.\n- **Ulepszone UI** — odświeżony ciemny, zadokowany edytor z fioletowym akcentem, zielonym przyciskiem Play, paskiem dokumentu i dopracowanymi panelami.\n- **Zapis i publikacja** — `game.json` i katalog chmury zawierają teraz `scriptItems` (nowe skrypty) obok starych pól `scripts`.\n\n### Player\n- **Wspólny runtime skryptów** — Script i LocalScript uruchamiają się na starcie (po starych skryptach globalnych), a ModuleScript jest ładowany przez `require(\"Nazwa\")` / `game.require(\"Nazwa\")` (JavaScript: `module.exports`, Lua: `return`). Błędy skryptów pojawiają się na czacie gry z nazwą skryptu.\n- Pełna zgodność ze starszymi zapisami i skryptami globalnymi JavaScript/Lua.\n\n### Aktualizacja\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.7.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "wydanie-0-6-0",
   "kind": "release",
   "releaseTag": "v0.6.0",
   "version": "0.6.0",
   "title": "FLARUNO 0.6.0 — Edytor 3D dla twórców: Move/Rotate/Scale, modele, teren",
   "shortTitle": "Edytor 3D dla twórców: Move/Rotate/Scale, modele, teren",
   "date": "2026-12-22T07:49:57Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Studio",
    "Player"
   ],
   "excerpt": "Gizmo 3D do przesuwania, obracania i skalowania, 7 kształtów modeli z kolizją, Terrain Editor z pędzlami, edytor skryptów, test Play/Stop i publikowanie gier w chmurze.",
   "emoji": "🧱",
   "accent": "cyan",
   "pinned": false,
   "body": "## FLARUNO 0.6.0 — edytor 3D dla twórców\n\n### Studio\n- **Move, Rotate, Scale** — własne gizmo 3D dla modeli, monet i bloków: przesuwanie po osiach i swobodne w poziomie, obrót pierścieniami X/Y/Z, skalowanie pojedynczych osi lub wszystkich naraz. Cofnij (Ctrl+Z), duplikowanie (Ctrl+D), usuwanie (Del).\n- **Bloki i modele 3D** — 7 kształtów modeli (sześcian, kula, walec, stożek, piramida, klin, torus) z nazwą, kolorem, obrotem, skalą i kolizją (solidna bryła). Modele można dodawać z Toolboxa i edytować w panelu właściwości.\n- **Terrain Editor** — heightmapa 25×25 z pędzlami: Podnieś, Obniż, Wygładź i Maluj (rozmiar 1–5, siła 0,2–1,5). Teren tworzy się przy pierwszym malowaniu, a całe pociągnięcie cofa jedno Ctrl+Z.\n- **Edytor skryptów** — zakładka w dolnym panelu z osobnymi edytorami JavaScript i Lua (Fengari): numery linii, kolorowanie składni, Tab = 2 spacje, sprawdzanie składni, przykłady i przycisk „Testuj” (Ctrl+Enter).\n- **Play / Stop** — test gry od razu w oknie Studia: fizyka (WASD, Spacja, Shift, mysz), monety, modele, teren, kolizje i skrypty JS/Lua. Esc lub Stop kończy test.\n- **Eksplorator i Właściwości** — drzewo świata z wyszukiwarką (bloki, monety, modele) oraz panel właściwości zaznaczonego obiektu.\n- **Zapis i publikowanie gier** — zapis lokalny oraz publikacja w katalogu FLARUNO w chmurze (MQTT, retained `flaruno/v1/catalog/<id>`). Gra zapisuje bloki, monety, modele, teren, skrypty, punkt startowy i cel.\n\n### Player\n- Renderuje **modele 3D** i **teren** opublikowanych i lokalnych gier; solidne modele blokują gracza, a po terenie można chodzić.\n- Katalog **łączy gry lokalne z grami z chmury** (plakietka „z chmury”), a opublikowane gry uruchamiają się od razu z pobranymi danymi.\n- Zgodność ze starszymi zapisami gier (`models` i `terrain` mają wartości domyślne).\n\n### Aktualizacja\n- Pobierz `flaruno-player.exe` i `flaruno-studio.exe` z tego wydania (trzymaj je w jednym folderze) albo użyj aktualizacji w aplikacji. Sumy SHA-256 są w `SHA256SUMS.txt`.\n- Wcześniejsze wersje same zauważą wydanie 0.6.0 przy sprawdzaniu aktualizacji.\n"
  },
  {
   "id": "wydanie-0-5-0",
   "kind": "release",
   "releaseTag": "v0.5.0",
   "version": "0.5.0",
   "title": "FLARUNO 0.5.0 — Multiplayer i konta w chmurze — bez serwera",
   "shortTitle": "Multiplayer i konta w chmurze — bez serwera",
   "date": "2026-12-21T05:23:53Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Multiplayer",
    "Konta"
   ],
   "excerpt": "Automatyczny multiplayer bez hostowania serwera, konta graczy w chmurze z hasłem liczącym się tylko lokalnie, wspólny czat i obecność oraz lżejsze wydanie bez flaruno-server.exe.",
   "emoji": "📡",
   "accent": "green",
   "pinned": false,
   "body": "## Co nowego w 0.5.0\n\n- **Multiplayer działa automatycznie** — bez hostowania serwera i bez wpisywania adresów. Po wejściu do gry Player sam łączy się z chmurą i pokazuje pozostałych graczy w tej samej grze oraz wspólny czat.\n- **Konta w chmurze** — rejestracja i logowanie (nick widoczny w grze + unikalny nick po małpie + hasło) działa na każdym komputerze. Hasło nigdy nie opuszcza komputera: w chmurze jest tylko sól i hash PBKDF2-SHA256 (120 000 iteracji).\n- **Bez serwera** — Player nie ma już przycisku hostowania, ustawień serwera ani wbudowanego serwera. Wydanie zawiera tylko `flaruno-player.exe` i `flaruno-studio.exe`; `flaruno-server` zostaje w źródłach jako dawny serwer.\n- **Obecność i czat** — pozycje i obrót postaci (~12 razy na sekundę, płynna interpolacja), czat z limitem 3 wiadomości na 4 s i 200 znakami, komunikaty dołączania/wychodzenia, licznik online, automatyczne ponowne łączenie po utracie sieci.\n- **Aktualizacje** — pobieranie z GitHub Releases z weryfikacją SHA-256 z `SHA256SUMS.txt`. Aktualizator z 0.4.0 pomija brakujący `flaruno-server.exe` i podmienia Playera oraz Studio.\n\n## Ważne\n\n- Konta z 0.4.0 zapisane w `accounts.json` nie są przenoszone — trzeba założyć konto jeszcze raz.\n- Multiplayer i konta korzystają z publicznego brokera MQTT (HiveMQ, QoS 0, bez SLA). Tematy są publiczne: nie używaj ważnych haseł, a nick w grze można podszyć.\n- Świat i monety są liczone lokalnie u każdego gracza; wspólne są pozycje graczy i czat.\n\n## Pliki\n\n- `flaruno-player.exe`\n- `flaruno-studio.exe`\n- `SHA256SUMS.txt`\n"
  },
  {
   "id": "wydanie-0-4-0",
   "kind": "release",
   "releaseTag": "v0.4.0",
   "version": "0.4.0",
   "title": "FLARUNO 0.4.0 — Konta z dwoma nickami i pewniejszy multiplayer",
   "shortTitle": "Konta z dwoma nickami i pewniejszy multiplayer",
   "date": "2026-12-20T07:47:35Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Konta",
    "Multiplayer"
   ],
   "excerpt": "Konta graczy z dwoma nickami (zwykły może się powtarzać, po małpie jest unikalnym loginem), dwa wiersze nad głową, czat z pełną tożsamością i poprawki łączenia.",
   "emoji": "🪪",
   "accent": "gold",
   "pinned": false,
   "body": "# FLARUNO 0.4.0 — konta z dwoma nickami i pewniejszy multiplayer\n\n## Konta graczy: logowanie i rejestracja\n- W Playerze zamiast samego nicku jest teraz **konto z dwoma nickami** i hasłem:\n  - **Nick** — zwykły nick widoczny w grze i na czacie; **może się powtarzać**,\n  - **Nick po małpie** (`@nick`) — **unikalny login**, nie może się powtarzać\n    (wielkość liter nie ma znaczenia); w formularzu jest przycisk **Wylosuj**,\n  - **Hasło** — min. 4 znaki, zapisywane na serwerze tylko jako hash z losową solą.\n- Konto klikasz w lewym dolnym rogu: widać oba nicki, można się wylogować.\n- Stary profil z jednym nickiem jest podpowiadany przy zakładaniu konta.\n- Konta trzyma serwer multiplayer: wbudowany zapisuje je w `Dokumenty\\FLARUNO\\accounts.json`,\n  samodzielny `flaruno-server.exe` w `flaruno-accounts.json` obok programu\n  (albo pod `--accounts <plik>` / `FLARUNO_ACCOUNTS`).\n- W oknie logowania jest link **Zmień serwer kont** — można od razu wskazać serwer znajomego.\n- Nowe endpointy serwera: `POST /api/register` i `POST /api/login`.\n\n## Multiplayer\n- Gracze widzą się nawzajem z **dwoma wierszami nad głową**: zwykły nick i `@nick po małpie`.\n- Czat pokazuje wpisy jako `Kuba (@kuba_malpa): wiadomość`, a komunikaty dołączenia/wyjścia\n  też zawierają oba nicki.\n- Drugie okno Playera sprawdza `/health`, zanim uzna port 8787 za zajęty — pewniej łączy się\n  z serwerem działającym już w innym oknie.\n- `/health` zwraca dodatkowo liczbę kont.\n\n## Aktualizacja\n- FLARUNO 0.3.0 samo zaproponuje aktualizację do 0.4.0 (weryfikacja SHA-256 z `SHA256SUMS.txt`).\n- Pliki wydania: `flaruno-player.exe`, `flaruno-studio.exe`, `flaruno-server.exe`, `SHA256SUMS.txt`.\n"
  },
  {
   "id": "wydanie-0-3-0",
   "kind": "release",
   "releaseTag": "v0.3.0",
   "version": "0.3.0",
   "title": "FLARUNO 0.3.0 — Blockverse zmienia się w FLARUNO",
   "shortTitle": "Blockverse zmienia się w FLARUNO",
   "date": "2026-12-20T06:18:35Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Studio"
   ],
   "excerpt": "Nowa marka, nowe pliki .exe, nowy wygląd Playera w stylu game store'u i nowoczesny edytor 3D Studia z pływającymi panelami oraz automatyczne przenoszenie danych z Dokumenty\\Blockverse.",
   "emoji": "✨",
   "accent": "violet",
   "pinned": false,
   "body": "# FLARUNO 0.3.0\n\nBlockverse zmienia nazwę na **FLARUNO** — nowa marka, nowy wygląd i nowe pliki.\n\n## Co nowego\n\n- **Nowa nazwa i pliki**: `flaruno-player.exe`, `flaruno-studio.exe`, `flaruno-server.exe`. Dane przenoszą się automatycznie z `Dokumenty\\Blockverse` do `Dokumenty\\FLARUNO` przy pierwszym uruchomieniu.\n- **FLARUNO Player — interfejs w stylu game store'u**: granatowo-fioletowe zaokrąglone okno, sidebar z logo, nawigacją, listą „Szybki start” i profilem gracza, pasek wyszukiwania oraz karuzela polecanych światów (środkowa karta powiększona, sąsiednie wystają po bokach). Okładki gier generują się z gradientów i emoji, więc katalog działa bez internetu.\n- **FLARUNO Studio — nowoczesny edytor 3D**: widok sceny na całoekranie i pływające szklane panele — górny pasek z zakładkami **Scena / Skrypty**, lewy **Eksplorator sceny** z wyszukiwarką, paletą kolorów i licznikami, prawy **Inspektor** z sekcjami opisu, punktu startowego i sterowania, dolny pływający pasek narzędzi (Buduj / Moneta / Usuń / Cofnij / Wyśrodkuj).\n- **Nowa ikona aplikacji** — fioletowy znak FLARUNO z literą F i sześciokątem.\n- **Poprawki i stabilność**: wyświetlanie niezapisanych zmian, wybór gier z listy bez przypadkowego resetu sceny, lepsze dopasowanie pasków narzędzi do mniejszego okna.\n\n## Bez zmian (działa dalej)\n\n- Multiplayer przez WebSocket (pokoje per gra, synchronizacja pozycji, wspólny czat) — wbudowany serwer w Playerze i samodzielny `flaruno-server.exe`.\n- Automatyczne aktualizacje z weryfikacją SHA-256.\n- Skrypty gier w JavaScript i Lua (Fengari).\n\n## Pobieranie\n\nPobierz wszystkie pliki wydania i trzymaj je w jednym folderze:\n\n- `flaruno-player.exe` — katalog i granie,\n- `flaruno-studio.exe` — edytor 3D,\n- `flaruno-server.exe` — opcjonalny serwer multiplayer,\n- `SHA256SUMS.txt` — sumy kontrolne.\n\nPliki nie są podpisane certyfikatem — Windows SmartScreen może wyświetlić ostrzeżenie przy pierwszym uruchomieniu. Aktualizator sprawdza zgodność plików z `SHA256SUMS.txt`.\n"
  },
  {
   "id": "wydanie-0-2-0",
   "kind": "release",
   "releaseTag": "v0.2.0",
   "version": "0.2.0",
   "title": "Blockverse 0.2.0 — Pierwsze publiczne wydanie Blockverse",
   "shortTitle": "Pierwsze publiczne wydanie Blockverse",
   "date": "2026-12-19T11:18:01Z",
   "category": "Wydania",
   "tags": [
    "Wydania",
    "Player",
    "Studio",
    "Multiplayer",
    "Skrypty"
   ],
   "excerpt": "Start platformy: Blockverse Player z katalogiem gier i graniem 3D, Blockverse Studio z edytorem bloków i skryptami JavaScript/Lua, multiplayer i automatyczne aktualizacje.",
   "emoji": "🎉",
   "accent": "blue",
   "pinned": false,
   "body": "Pierwsze publiczne wydanie platformy **Blockverse**: Player, Studio i serwer multiplayera.\n\n## Co nowego\n\n- **Blockverse Player** (`blockverse-player.exe`) — katalog gier, nick, granie w światy 3D (WASD, mysz, skok, bieg, czat), ustawienia serwera multiplayer i automatyczne aktualizacje.\n- **Blockverse Studio** (`blockverse-studio.exe`) — edytor 3D: budowanie bloków, monety, punkt startowy, skrypty JavaScript i Lua oraz „Zapisz i zagraj” (od razu otwiera Player z grą).\n- **Multiplayer** (`blockverse-player.exe` z wbudowanym serwerem lub samodzielny `blockverse-server.exe`) — osobny pokój na każdą grę, pozycje i obroty innych graczy (15 Hz), wspólny czat z limitem wiadomości, licznik graczy online, automatyczne łączenie i wznawianie połączenia.\n- **Aktualizacje** — obie aplikacje sprawdzają najnowsze wydanie na GitHubie; przycisk z wersją (`v0.2.0`) pokazuje opis zmian i instaluje aktualizację po weryfikacji SHA-256.\n- **Skrypty** — JavaScript oraz Lua (Fengari) z obsługą błędów.\n\n## Pobieranie\n\nPobierz wszystkie pliki `.exe` z tego wydania do jednego folderu i uruchom `blockverse-player.exe` lub `blockverse-studio.exe`.\n\n- `SHA256SUMS.txt` zawiera sumy kontrolne plików.\n- Pliki `.exe` nie są podpisane certyfikatem — Windows SmartScreen może ostrzec przy pierwszym uruchomieniu (Więcej informacji → Uruchom mimo to).\n- Przy pierwszym hostowaniu w sieci LAN Windows zapyta o dostęp zapory — trzeba zezwolić w sieciach prywatnych.\n\n## Multiplayer w skrócie\n\n- **Ten sam komputer:** nic nie ustawiasz — Player sam uruchamia wbudowany serwer na `0.0.0.0:8787`, drugie okno Playera łączy się automatycznie.\n- **LAN:** host klika **Serwer → Hostuj serwer** i podaje znajomym adres `ws://<IP-hosta>:8787/ws`; znajomi wpisują go w **Serwer** i grają w tę samą grę.\n- **Internet:** przekieruj port TCP `8787` na routerze albo uruchom `blockverse-server.exe` na serwerze/VPS.\n\nWięcej szczegółów: [README](https://github.com/HyperZmylka/blockverse#blockverse).\n"
  }
 ],
 "categories": [
  "Wszystkie",
  "Wydania",
  "Player",
  "Studio",
  "Skrypty",
  "Konta",
  "Multiplayer",
  "Poradniki",
  "Ogłoszenia"
 ]
};
