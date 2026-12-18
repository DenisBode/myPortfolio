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

Die Adresse sollte ein Postfach der Domain sein, sonst lehnt Ionos den Absender oft ab.
`send-mail.config.example.php` kann auf dem Server gelöscht werden.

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
| El Pollo Loco | `el-pollo-loco.denis-bode.de` |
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

## 6. Nach dem Hochladen prüfen

- `http://denis-bode.de` und `http://www.denis-bode.de` leiten auf `https://denis-bode.de` weiter.
- `https://denis-bode.de/impressum` und `/datenschutz` laden auch nach F5 (kein 404).
- Kontaktformular absenden: Erfolgsmeldung erscheint, die Mail kommt an (auch den Spam-Ordner ansehen).
- Alle Live-Links und GitHub-Links in den Projektkarten öffnen.
- Keine Fehler in der Browser-Konsole, kein horizontales Scrollen bei 320 px.
- Platzhalter ersetzt: E-Mail in `src/app/core/data/profile.ts`, Anschrift und Telefon im Impressum
  und in der Datenschutzerklärung.
