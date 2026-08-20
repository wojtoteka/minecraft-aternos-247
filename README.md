# Minecraft Aternos 24/7

Bot anty-AFK utrzymujący serwer Minecraft przy życiu. Darmowe hostingi (np. Aternos) wyłączają serwer, gdy przez chwilę nikt na nim nie gra — ten bot loguje się jako zwykły gracz i wykonuje drobne ruchy, więc serwer widzi aktywność i nie zasypia.

## Co robi

- **Symuluje aktywnego gracza** — co 3 sekundy skacze, robi krok do przodu i losowo rozgląda się na boki. Ruch nie jest w pełni regularny, więc nie wygląda jak zablokowany klawisz.
- **Automatyczny fallback na tryb offline** — jeśli logowanie premium nie przejdzie, bot sam przełącza się na `auth: 'offline'` i próbuje ponownie, zamiast się wywalić.
- **Odporność na rozłączenia** — obsługa zdarzeń `error` i `kicked` z automatycznym ponownym połączeniem.
- **Czytelna konsola** — zdarzenia i błędy wypisywane są w ramkach kolorowanych przez `chalk`.

## Stos

[`mineflayer`](https://github.com/PrismarineJS/mineflayer) (klient Minecrafta w Node.js) · `chalk`

## Uruchomienie

```bash
npm install
cp config.example.json config.json    # wpisz adres serwera i nick bota
node index.js
```

`config.json` jest w `.gitignore`, więc adres Twojego serwera zostaje na Twojej maszynie.

| Pole | Znaczenie |
|---|---|
| `host` | Adres serwera, np. `mojserwer.aternos.me` |
| `port` | Port serwera |
| `username` | Nick, pod którym loguje się bot |
| `version` | Wersja Minecrafta, np. `1.21.4` |

## Uwaga

Trzymanie serwera w nieskończoność bywa sprzeczne z regulaminem darmowych hostingów — sprawdź zasady swojego dostawcy przed uruchomieniem. Projekt powstał do celów prywatnych i edukacyjnych.
