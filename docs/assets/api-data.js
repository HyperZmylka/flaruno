/* Dane do przeglądarki API na stronie skrypty.html. */
window.FLARUNO_API = [
  // --- Usługi ---
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("Players") / game:GetService("Players")', desc: "Pobiera usługę gry. Dostępne: Workspace, Players, Lighting, ReplicatedStorage, ServerScriptService, StarterGui, RunService." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("Workspace") · workspace', desc: "Świat gry: bloki, monety, modele, teren i części tworzone skryptami. Skrót workspace działa też bez GetService." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("Players")', desc: "Gracze: LocalPlayer, GetPlayers(), zdarzenia PlayerAdded i PlayerRemoving. W multiplayerze obejmuje też zdalnych graczy." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("Lighting")', desc: "Oświetlenie sceny widoczne w widoku 3D, w teście Play/Stop i w Playerze." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("ReplicatedStorage")', desc: "Wspólne obiekty i skrypty, np. ModuleScripty ładowane przez require." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("ServerScriptService")', desc: "Skrypty serwerowe (Script) oraz stare skrypty globalne JavaScript/Lua." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("StarterGui")', desc: "Interfejsy i logika po stronie gracza — LocalScripty." },
  { group: "Usługi", kind: "usługa", lang: "both", name: 'game.GetService("RunService")', desc: "Zdarzenia pętli gry (Heartbeat, Stepped, RenderStepped) oraz IsServer() i IsClient()." },

  // --- Instancje ---
  { group: "Instancje", kind: "konstruktor", lang: "both", name: 'Instance.new("Part")', desc: "Tworzy część 3D. Ustawienie Parent = workspace dodaje ją do świata — jest renderowana i ma kolizje w Playerze oraz w Play/Stop." },
  { group: "Instancje", kind: "konstruktor", lang: "both", name: 'Instance.new("Folder")', desc: "Pusty pojemnik na inne instancje (organizacja drzewa obiektów)." },
  { group: "Instancje", kind: "konstruktor", lang: "both", name: 'Instance.new("BindableEvent")', desc: "Zdarzenie lokalne. Sygnał dostępny w polu Event (Connect, Once, Wait, Fire)." },
  { group: "Instancje", kind: "konstruktor", lang: "both", name: 'Instance.new("RemoteEvent")', desc: "Zdarzenie klient–serwer: OnServerEvent, OnClientEvent, FireServer, FireClient, FireAllClients." },
  { group: "Instancje", kind: "konstruktor", lang: "both", name: 'Instance.new("StringValue") · "NumberValue" · "BoolValue"', desc: "Obiekty przechowujące wartość w polu Value (tekst, liczbę lub wartość logiczną)." },

  // --- Właściwości ---
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Name · ClassName · FullName", desc: "Nazwa instancji, nazwa typu (np. Part) i pełna ścieżka w drzewie." },
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Parent", desc: "Rodzic instancji. Przypisanie części (Part) do workspace dodaje ją do świata 3D." },
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Position · Size", desc: "Położenie i rozmiar części jako Vector3. Zmiany działają w locie, również w trakcie gry." },
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Color · Transparency", desc: "Kolor (Color3) i przezroczystość (0–1) części." },
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Anchored · CanCollide", desc: "Czy część jest nieruchoma i czy ma kolizje z graczem." },
  { group: "Właściwości", kind: "właściwość", lang: "both", name: "Value · Enabled · Disabled · Source", desc: "Wartość obiektów Value, stan włączenia skryptu i źródło skryptu." },

  // --- Vector3 i Color3 ---
  { group: "Vector3 i Color3", kind: "typ", lang: "both", name: "Vector3.new(x, y, z)", desc: "Wektor 3D: pola X, Y, Z (oraz x, y, z), Magnitude (długość) i Unit (wektor jednostkowy); stałe zero, one, xAxis, yAxis, zAxis." },
  { group: "Vector3 i Color3", kind: "operator", lang: "both", name: "Vector3 + Vector3 · * liczba · - · /", desc: "Działania na wektorach: w Lua przez przeciążone operatory, w JavaScript także metody Add, Sub, Mul, Div." },
  { group: "Vector3 i Color3", kind: "typ", lang: "both", name: "Color3.fromRGB(r, g, b) · Color3.new(r, g, b)", desc: "Kolor z zakresu 0–255 (fromRGB) albo 0–1 (new). Pola R, G, B." },
  { group: "Vector3 i Color3", kind: "typ", lang: "both", name: 'Color3.fromHex("#rrggbb")', desc: "Kolor z zapisu szesnastkowego (obsługuje też zapis skrócony #rgb)." },
  { group: "Vector3 i Color3", kind: "metoda", lang: "both", name: "toHex() / :ToHex() · toString() / :ToString()", desc: "toHex zwraca kolor jako #rrggbb (małe litery), a toString — zapis w rodzaju Color3(r, g, b). W Lua wywołuj przez dwukropek." },

  // --- Zdarzenia ---
  { group: "Zdarzenia", kind: "metoda", lang: "both", name: ":Connect(fn)", desc: "Podłącza funkcję do sygnału i zwraca połączenie. Funkcja dostaje argumenty przekazane w Fire." },
  { group: "Zdarzenia", kind: "metoda", lang: "both", name: ":Once(fn)", desc: "Jak Connect, ale funkcja wykona się tylko raz." },
  { group: "Zdarzenia", kind: "metoda", lang: "both", name: ":Wait()", desc: "Czeka na następne Fire i zwraca jego argument (przy kilku argumentach — listę). W Lua wstrzymuje bieżący wątek, w JS zwraca Promise." },
  { group: "Zdarzenia", kind: "metoda", lang: "both", name: ":Fire(...)", desc: "Wywołuje sygnał z podanymi argumentami." },
  { group: "Zdarzenia", kind: "zdarzenie", lang: "both", name: "ChildAdded · ChildRemoved", desc: "Dodanie lub usunięcie dziecka instancji." },
  { group: "Zdarzenia", kind: "zdarzenie", lang: "both", name: "Destroying · Changed · GetPropertyChangedSignal(name)", desc: "Niszczenie instancji, zmiana dowolnej właściwości oraz sygnał konkretnej właściwości (np. Position)." },
  { group: "Zdarzenia", kind: "zdarzenie", lang: "both", name: "Players.PlayerAdded · Players.PlayerRemoving", desc: "Dołączenie i wyjście gracza (argument: gracz z polem Name). Lokalny gracz jest zgłaszany na starcie, zdalni w multiplayerze." },
  { group: "Zdarzenia", kind: "zdarzenie", lang: "both", name: "RunService.Heartbeat · Stepped · RenderStepped", desc: "Zdarzenia pętli gry przekazujące czas klatki (dt)." },
  { group: "Zdarzenia", kind: "zdarzenie", lang: "both", name: "RemoteEvent.OnServerEvent · OnClientEvent", desc: "Odbieranie wywołań zdarzenia zdalnego po drugiej stronie." },
  { group: "Zdarzenia", kind: "metoda", lang: "both", name: "RemoteEvent:FireServer(...) · FireClient(player, ...) · FireAllClients(...)", desc: "Wysyłanie zdarzenia zdalnego do serwera, jednego klienta lub wszystkich klientów." },

  // --- Zadania ---
  { group: "Zadania", kind: "funkcja", lang: "both", name: "task.wait(s) · task.wait()", desc: "Czeka podaną liczbę sekund (bez argumentu — jedną klatkę). W JavaScript zwraca Promise, w Lua wstrzymuje wątek skryptu." },
  { group: "Zadania", kind: "funkcja", lang: "both", name: "task.spawn(fn, ...)", desc: "Uruchamia funkcję w osobnym wątku (w Lua) lub natychmiast (w JS) z podanymi argumentami." },
  { group: "Zadania", kind: "funkcja", lang: "both", name: "task.delay(s, fn, ...)", desc: "Wywołuje funkcję po s sekundach." },
  { group: "Zadania", kind: "funkcja", lang: "both", name: "task.defer(fn, ...)", desc: "Odkłada wywołanie funkcji do końca bieżącej klatki." },
  { group: "Zadania", kind: "funkcja", lang: "both", name: "task.cancel(zadanie)", desc: "Anuluje zaplanowane zadanie zwrócone przez task.delay/spawn/defer." },

  // --- Metody instancji ---
  { group: "Metody instancji", kind: "metoda", lang: "both", name: "FindFirstChild(name) · WaitForChild(name)", desc: "Szuka dziecka po nazwie. WaitForChild czeka, aż się pojawi (Promise w JS, wstrzymanie wątku w Lua)." },
  { group: "Metody instancji", kind: "metoda", lang: "both", name: "GetChildren() · GetDescendants()", desc: "Zwraca listę bezpośrednich dzieci lub wszystkich potomków." },
  { group: "Metody instancji", kind: "metoda", lang: "both", name: "FindFirstChildOfClass(cls) · FindFirstChildWhichIsA(cls)", desc: "Szuka pierwszego dziecka o danej klasie (ClassName) lub dziedziczącego po typie." },
  { group: "Metody instancji", kind: "metoda", lang: "both", name: "IsA(cls) · IsDescendantOf(obj) · FindFirstAncestor(name)", desc: "Sprawdza typ i pokrewieństwo w drzewie instancji." },
  { group: "Metody instancji", kind: "metoda", lang: "both", name: "Destroy() · ClearAllChildren()", desc: "Usuwa instancję z drzewa (część znika ze świata) lub usuwa wszystkie jej dzieci." },

  // --- Globalne ---
  { group: "Globalne", kind: "funkcja", lang: "both", name: "print(...) · warn(...)", desc: "Wypisuje komunikat do Konsoli w Studiu lub na czat w Playerze." },
  { group: "Globalne", kind: "funkcja", lang: "both", name: 'require("Nazwa") · game.require("Nazwa")', desc: "Ładuje ModuleScript o podanej nazwie (raz; wynik jest pamiętany). JavaScript zwraca module.exports, Lua — wartość z return." },
  { group: "Globalne", kind: "obiekt", lang: "both", name: "script", desc: "Bieżący skrypt: Name, Parent, Enabled, Source." },
  { group: "Globalne", kind: "metoda", lang: "both", name: "Players.LocalPlayer · Players.GetPlayers()", desc: "Lokalny gracz (z polem Name) i lista wszystkich znanych graczy." },
  { group: "Globalne", kind: "metoda", lang: "both", name: "RunService.IsServer() · RunService.IsClient()", desc: "Sprawdza, czy skrypt działa po stronie serwera, czy klienta." },
  { group: "Globalne", kind: "moduł", lang: "js", name: "module.exports = ...", desc: "Wartość zwracana przez ModuleScript w JavaScript (w Lua służy do tego return)." },

  // --- Stare API ---
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.say(text) / say(text)", desc: "Wiadomość na czacie gry (lokalna)." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.spawnCoin(x, y, z) / spawn_coin(x, y, z)", desc: "Dodaje monetę do świata." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.setScore(n) / set_score(n) · game.addScore(n) / add_score(n)", desc: "Ustawia lub zwiększa wynik gry." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.getScore() / get_score()", desc: "Zwraca aktualny wynik." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.setGoal(n) / set_goal(n)", desc: "Ustawia cel gry (liczbę monet do zdobycia)." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.win() / win()", desc: "Kończy grę zwycięstwem." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.teleport(x, y, z) / teleport(x, y, z)", desc: "Przenosi gracza na podaną pozycję." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.coinCount() / coin_count()", desc: "Liczba monet znajdujących się na mapie." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.playerPos() / player_x() · player_y() · player_z()", desc: "Aktualna pozycja gracza." },
  { group: "Stare API", kind: "zdarzenie", lang: "both", name: "game.onStart(fn) / on_start(fn) · game.onUpdate(fn) / on_update(fn)", desc: "Rejestruje funkcję wywoływaną na starcie gry oraz w każdej klatce." },
  { group: "Stare API", kind: "funkcja", lang: "both", name: "game.require(name) / require(name)", desc: "Ładuje ModuleScript (dawniej: stary moduł JS/Lua)." },
];
