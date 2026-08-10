# Muistipeli

Tässä repositoryssa on toteutettu yksinkertainen muistipeli JavaScriptillä. 

- Pelin alussa on käytössä 16 korttia, jotka on asetettu kuvapuoli alaspäin.
- Pelaaja voi kääntää kaksi korttia kerrallaan.
- Jos kortit ovat pari, ne jäävät kuvapuoli ylöspäin.
- Jos kortit eivät ole pari, ne käännetään takaisin kuvapuoli alaspäin.
- Peli jatkuu, kunnes kaikki parit on löydetty.


## Moduulien käyttö

Koodi on organisoitu seuraaviin moduuleihin:

- `game.js`: Pelin aloitus ja päälogiikka.
- `board.js`: Pelilaudan luominen ja korttien käsittely.
- `card.js`: Korttien luominen ja kääntäminen.

## ⚠️ Tärkeää!
Peli toimii **VAIN** HTTP-palvelimen kautta (Live Server, Python HTTP, jne.).

❌ Ei toimi: tiedoston avaaminen kaksoisnapsauttamalla (file://)
✅ Toimii: http://localhost:5500

Ongelma: selaimet estävät ES-moduulit (import/export) CORS-turvakäytännön vuoksi paikallisesti avattaessa.

## ⚠️ Important!
The game works **ONLY** via HTTP server (Live Server, Python HTTP, etc.).

❌ Doesn't work: opening the file by double-clicking (file://)
✅ Works: http://localhost:5500

Issue: browsers block ES modules (import/export) due to CORS security policy when opening locally.
