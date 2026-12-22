# Veröffentlichung bei Ionos

Anleitung, um das Portfolio auf `denis-bode.de` zu veröffentlichen.

## 1. Bauen

```powershell
npm run build
```

Das Ergebnis liegt in `dist/portfolio/browser/`. Der Ordner enthält `index.html`, die Skripte, die Bilder,
`send-mail.php` und die versteckte Datei `.htaccess`.

## 2. Hochladen

- Lade den **Inhalt** von `dist/portfolio/browser/` in das Hauptverzeichnis der Domain `denis-bode.de` hoch
  (nicht den Ordner `browser` selbst).
- Achte darauf, dass `.htaccess` mit hochgeladen wird. Sie beginnt mit einem Punkt, manche FTP-Programme
  blenden solche Dateien aus. Dort muss „Versteckte Dateien anzeigen“ eingeschaltet sein.
- Bei einem neuen Stand zuerst bauen, dann alles überschreiben. Alte Dateien mit Hash im Namen
  (`main-XXXX.js`) können danach gelöscht werden.

## 3. Mailadresse für das Kontaktformular

Auf dem Server (nicht im Repository!) die Datei `send-mail.config.php` neben `send-mail.php` anlegen:

```php
<?php
return [
    'siteEmail' => 'deine-adresse@denis-bode.de',
];
```

Die Adresse dient als Empfänger **und** als Absender. Sie muss zur Domain gehören
(zum Beispiel `kontakt@denis-bode.de`, als Postfach oder als Weiterleitung auf ein anderes Postfach), sonst
lehnt Ionos den Absender oft ab oder die Mail landet im Spam.

Das Skript braucht **PHP 8.1 oder neuer**. Im Ionos-Kundenbereich beim Hosting-Paket die PHP-Version
auf 8.2 oder höher stellen.

Ohne Mailversand prüfen, ob PHP läuft und die Konfiguration gefunden wird: `GET /send-mail.php` liefert
405, ein POST mit ungültigen Daten 400 (ohne Konfiguration 500 „Mail is not configured“).
`send-mail.config.example.php` kann auf dem Server gelöscht werden.

## 3a. Verstecktes Projekt-Menü

Fünf schnelle Klicks auf das Logo im Header öffnen ein Menü, mit dem sich Projekte für **alle Besucher**
aus dem Portfolio schalten lassen. `project-visibility.php` speichert die Auswahl in
`project-visibility.json` neben sich. Speichern geht nur mit Passwort.

Einmalig einrichten:

```powershell
python tools/make-visibility-config.py ..\server-files
```

Das Werkzeug fragt zweimal nach dem Passwort (mindestens 10 Zeichen) und schreibt
`project-visibility.config.php`. Darin steht nur ein gesalzener Hash, nicht das Passwort. Die Datei
neben `project-visibility.php` auf den Server laden. Sie steht in `.gitignore` und gehört nicht ins Repository.

Zu wissen:

- Ausgeblendete Projekte stehen weiterhin im ausgelieferten Code der Seite. Das Menü blendet sie nur aus.
- Ohne Konfigurationsdatei antwortet das Skript beim Speichern mit 500 „Not configured“.
- Lokal mit `ng serve` gibt es kein PHP: Alle Projekte sind sichtbar, Speichern meldet einen Fehler.
- Passwort ändern: Werkzeug erneut ausführen und die Datei neu hochladen.

## 4. HTTPS

- Im Ionos-Kundenbereich unter **Domains & SSL** das SSL-Zertifikat für `denis-bode.de` und `www.denis-bode.de`
  aktivieren. Für jede Subdomain gibt es ein eigenes Zertifikat.
- Die Weiterleitung auf `https://denis-bode.de` übernimmt die `.htaccess`.
  Aktiviere sie erst, wenn das Zertifikat läuft, sonst ist die Seite nicht erreichbar.

## 5. Projekte auf Subdomains

Für jedes Projekt eine Subdomain anlegen und auf einen eigenen Ordner zeigen lassen:

| Projekt | Subdomain |
| --- | --- |
| Join | `join.denis-bode.de` |
| El Pollo Loco | `elpolloloco.denis-bode.de` |
| Pokédex | `pokedex.denis-bode.de` |
| PollApp | `pollapp.denis-bode.de` |

Angular-Projekte brauchen in ihrem Ordner ebenfalls eine `.htaccess` mit der Weiterleitung auf `index.html`,
sonst gibt es beim Neuladen einer Unterseite einen 404-Fehler.

### Join (`join.denis-bode.de`)

Join besteht aus fertigen HTML-Seiten und braucht keinen Build und keine Routen-Weiterleitung. Im Projektordner
liegt eine `.htaccess` (HTTPS, Header, Cache), die mit hochgeladen wird.

**Hochladen** (alles in den Ordner der Subdomain):

- `index.html`, `addTask.html`, `board.html`, `card.html`, `contacts.html`, `help.html`, `legalNotice.html`,
  `privacyPolicy.html`, `signUp.html`, `summary_guest.html`
- die Ordner `assets`, `css`, `scripts` und die Dateien `script.js`, `firebase-config.js`, `robots.txt`
- die versteckte Datei `.htaccess`

**Nicht hochladen:** `node_modules`, `out` (JSDoc), `.git`, `README.md`, `jsdoc.json`, `up.sh`, `up.bat`,
`Join Checkliste.pdf`, `Doku.md`.

**Vorher prüfen**

- `firebase-config.js` muss die URL deiner eigenen Realtime Database enthalten. Die Zeile von Nick bleibt
  auskommentiert.
- Die Regeln der Realtime Database müssen Lesen und Schreiben erlauben, sonst bleibt das Board leer.
  Beachte: Wer die Adresse kennt, kann dann Daten ändern. Für ein Demo-Projekt mit Beispieldaten ist das üblich.
- `robots.txt` mit `Disallow: /` ist Absicht: Übungsprojekte sollen bei Google nicht auftauchen.
  Die Akademie stellt die Datei sonst wieder her.

**Danach prüfen:** Die Seite lädt über `https://join.denis-bode.de`, das Board zeigt Aufgaben,
Kontakte lassen sich anlegen, der Gast-Zugang funktioniert, und die Konsole zeigt keine Fehler.

### El Pollo Loco (`elpolloloco.denis-bode.de`)

Das Spiel besteht aus fertigen Dateien und braucht keinen Build. Der Ordner `11 El pollo Loco/upload` ist der
Stand zum Hochladen. Ich habe ihn mit dem Quellordner `El pollo loco` verglichen: Er ist identisch, nur ohne
`docs`, `models`, JSDoc und Konfigurationsdateien. Darin liegt jetzt auch eine `.htaccess`.

**Hochladen:** den ganzen **Inhalt** von `upload` (nicht den Ordner selbst) in den Ordner der Subdomain:
`audio`, `classes`, `fonts`, `img`, `js`, `levels`, `styles`, `index.html`, `impressum.html` und die versteckte
Datei `.htaccess`. Das sind etwa 6,5 MB.

**Nicht hochladen:** den Quellordner `El pollo loco` mit `.git`, `docs`, `models`, `jsdoc-theme`, `.vscode`.

**Danach prüfen:** Der Startbildschirm lädt über `https://elpolloloco.denis-bode.de`, Start, Pause und
Sprachwechsel funktionieren, Sound geht (bei Chrome erst nach einem Klick), Info und Story öffnen sich,
die Konsole zeigt keine Fehler und das Spiel lässt sich bis zum Sieg oder Game Over durchspielen.

### Pokédex (`pokedex.denis-bode.de`)

Der Pokédex ist eine statische Seite ohne Build. Die Daten lädt der Browser direkt von der PokéAPI, der Server
braucht dafür nichts. Im Projektordner `08 Pokedex` liegt eine `.htaccess`.

**Hochladen:** `assets`, `legal`, `scripts`, `styles`, `index.html`, `script.js`, `style.css`, `templates.js`
und die versteckte Datei `.htaccess`. `LICENSE` darfst du mit hochladen, nötig ist sie nicht.

**Nicht hochladen:** `.git`, `.agents`, `.gitignore`, `README.md`.

**Danach prüfen:** Die Karten laden (das braucht Internet für die PokéAPI), „Load more“ lädt weitere, Suche ab
3 Zeichen und die Typ-Filter funktionieren, der Detail-Dialog zeigt alle Tabs, Impressum und Datenschutz im
Ordner `legal` öffnen sich, und die Konsole zeigt keine Fehler.

### Golden Basar (`golden-basar.denis-bode.de`)

Hier läuft keine App. Die Subdomain leitet nur auf die echte Seite `golden-basar.de` weiter. Lade dafür die eine
Datei `golden-basar/.htaccess` (liegt neben dem Ordner `portfolio`) in den Ordner `/golden-basar` bei Ionos.
Danach muss `https://golden-basar.denis-bode.de` auf `https://golden-basar.de` springen. Die Karte im Portfolio
hat bewusst keinen GitHub-Button, weil der Code nicht öffentlich ist.

## 6. Nach dem Hochladen prüfen

- `http://denis-bode.de` und `http://www.denis-bode.de` leiten auf `https://denis-bode.de` weiter.
- `https://denis-bode.de/impressum` und `/datenschutz` laden auch nach F5 (kein 404).
- Kontaktformular absenden: Erfolgsmeldung erscheint, die Mail kommt an (auch den Spam-Ordner ansehen).
- Alle Live-Links und GitHub-Links in den Projektkarten öffnen.
- Keine Fehler in der Browser-Konsole, kein horizontales Scrollen bei 320 px.
- Testimonials: Erlaubnis für Zitat, Namen und Foto liegt vor (Foto für Nick Balzer fehlt noch).
