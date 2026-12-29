# Release Notes

Alle wichtigen Änderungen an Safe Home. English version: [CHANGELOG.md](CHANGELOG.md)

## 1.34.0 – Eigene Widgets bringen das Dashboard nicht mehr zum Absturz

### Neu
- **Fehlerhafte Widgets werden einzeln angehalten:** An ihrer Stelle stehen der Grund und *Erneut versuchen*, der Rest des Dashboards läuft weiter. Das greift, wenn ein Widget sich ständig neu aufbaut oder fünfmal hintereinander Fehler meldet.
- **Absturz-Schutz:** Stürzt die Seite ab oder friert sie ein, während ein eigenes Widget startet, bleibt es beim nächsten Öffnen angehalten. So kommst du immer wieder ins Dashboard.

### Geändert
- **Widgets laufen durch:** Wenn sich die Karte neu zeichnet, werden eigene Widgets nicht mehr aus- und wieder eingehängt. Kameras, Karten und Diagramme starten dadurch nicht mehr ständig neu.
- **Alarm zuerst:** Zustand und Knöpfe erscheinen vor den eigenen Widgets, diese laden danach der Reihe nach.
- **Eigener Rahmen:** Ein Widget kann nicht mehr über andere Bereiche hinausragen.

### Behoben
- Ein Widget, das immer wieder einen Neuaufbau anforderte, konnte das ganze Dashboard einfrieren.

## 1.33.0 – Kopfzeile und Menü bleiben stehen

### Behoben
- **Einstellungsseite:** Kopfzeile und Menü bleiben beim Scrollen oben stehen. Bisher ließen sie sich aus dem Bild schieben.
- **Handy:** Die Kopfzeile liegt nicht mehr unter der Statusleiste (Uhrzeit, Akku), und der Knopf *Speichern* nicht mehr hinter der Navigationsleiste.
- Auf dem Handy im Querformat bleibt nur die Kopfzeile stehen, damit genug Platz für den Inhalt ist.

## 1.32.0 – Haus, Wohnung oder dein eigener Name

### Neu
- **Du bestimmst, wie dein Hauptbereich heißt:** *Haus*, *Wohnung* oder ein eigener Name, z. B. *Büro*.
  - Einstellen unter *Haus → Wie heißt dieser Bereich?*, bei einer neuen Einrichtung gleich im ersten Schritt.
  - Der Name gilt auf der Seite, auf den Karten, in Meldungen, im Verlauf und in der App (ab 0.20.0).
  - Ohne Auswahl heißt der Bereich *Haus*. Einstellungen, Entitäten und Automationen bleiben unverändert.

## 1.30.0 – Einstellungen neu geordnet, Teilbereiche zusammen mit dem Haus

### Neu
- **Teilbereiche „Zusammen mit dem Haus“:** Garage und Co. gehen automatisch mit scharf und unscharf. Je Teilbereich wählst du, ob bei *Unterwegs*, bei *Nacht* oder bei beidem.
  - Egal, ob du das Haus schaltest oder die Automatik. Einzeln schalten geht weiterhin jederzeit.
  - Mit Uhrzeit und Personen kombinierbar.
  - Bestehende Teilbereiche verhalten sich wie bisher, bis du es einschaltest.
  - Gut zu wissen: Wer das Haus ausschaltet, schaltet mitgehende Teilbereiche mit aus – auch wenn sie sonst einen eigenen PIN verlangen.
- **Einstellungen auf fünf Seiten:** *Übersicht*, *Haus*, *Teilbereiche*, *Meldungen* und *Personen*. Haus und Teilbereiche sind nicht mehr gemischt.
  - Jeder Teilbereich hat eine eigene Seite mit allem, was dazugehört.
  - Haus und Teilbereiche stellen dieselben Fragen: *Welche Sensoren? Wann scharf? Wie viel Zeit? Was passiert bei Alarm?* Darunter steht immer, was gerade eingestellt ist.
  - Seltenes steht am Ende unter *Feinheiten*.
- **Meldungen antippen statt Tabelle:** Zu jedem Ereignis tippst du an, wer es erfährt. Auf dem Handy ist jetzt alles ohne seitliches Wischen sichtbar.
- **Verlauf und Schalten auf der Übersicht:** Haus und Teilbereiche lassen sich direkt dort schalten. Der Verlauf aktualisiert sich von selbst.
- **Auch nach dem Ausschalten von Hand (Nacht):** Auf Wunsch geht das Haus nach der Wartezeit wieder auf Nacht. Standard: aus.
- **Karten:** Offene Sensoren aus Teilbereichen erscheinen jetzt ebenfalls, mit dem Namen des Teilbereichs.
- **Direkte Adressen** wie `/safe-home?zone=z1`, die auch die Android-App nutzt.

### Behoben
- **Neustart während eines Alarms:** Der Alarm ging verloren. Jetzt läuft er weiter, mit Sirene, Restzeit und WhatsApp-Eskalation.
- **Neustart während eines Countdowns:** Beim Verlassen war sofort scharf, beim Heimkommen war der Countdown weg. Beides läuft jetzt weiter; die Zeit zum Ausschalten beginnt neu.
- **Neustart mit unbekanntem Standort:** Konnte wie eine Heimkehr aussehen und ausschalten.
- **Heimkommen, wenn schon jemand zuhause ist:** *Unterwegs* wird jetzt auch dann automatisch ausgeschaltet. Kurze GPS-Aussetzer schalten nichts aus.
- **Geplante Schaltungen** („Alle weg“, „wieder Nacht“) und der Zähler für falsche PINs überstehen einen Neustart.
- **Urlaubsmodus** schaltet kein Licht mehr aus, das gerade für den Alarm leuchtet.
- **Alarmlicht bei zwei Bereichen im Alarm** geht danach wieder zuverlässig aus.
- **Test-Alarm:** Speicherst du währenddessen, wird er sauber zurückgestellt.

### Beim Update
- Alle Einstellungen werden übernommen, du musst nichts neu einrichten.
- *Hauptbereich* heißt jetzt überall *Haus*.

## 1.29.0 – Karten: lange drücken, Vibration und Nachtansicht

### Neu
- **Lange drücken = sofort scharf:** Hältst du *Unterwegs* oder *Nacht* auf einer Karte etwa eine halbe Sekunde gedrückt, schaltet Safe Home ohne Ausgangsverzögerung scharf. Der Knopf füllt sich dabei. Das gilt auch für *Scharf* bei Teilbereichen.
  - Ist zum Scharfschalten ein PIN nötig, wird er weiterhin abgefragt.
  - Läuft die Ausgangsverzögerung schon, wird nur der Rest übersprungen.
- **Vibration beim Tippen:** Jeder Tipp auf den Karten vibriert kurz, langes Drücken stärker. Im Karten-Editor abschaltbar. Voraussetzung ist der Schalter *Vibration* in deinem Home-Assistant-Profil.
- **Nachtansicht:** Zu einstellbaren Zeiten (Standard 22:00–06:30) wird die Karte schwarz und zeigt nur noch Uhr und Zustand, stark gedimmt.
  - Ein Tipp zeigt die normale Karte. Eine Minute nach der letzten Berührung wird es wieder dunkel.
  - Bei Alarm, Eingangsverzögerung und Haushalts-Meldungen erscheint sofort die normale Karte.
  - *Ganzen Bildschirm schwarz* überdeckt auch Kopfzeile, Seitenleiste und andere Karten – gedacht für Wandtablets. Bei *Tablet* und *Custom* ist das vorausgewählt.
  - Die Uhr wandert jede Minute ein wenig, damit sich auf OLED-Displays nichts einbrennt.
  - Verfügbar für *Standard*, *Tablet*, *Quadrat* und *Custom*. Einschalten im Karten-Editor.

## 1.28.0 – Schalter „Einfach / Alle Einstellungen“ entfernt

### Entfernt
- **Schalter *Einfach / Alle Einstellungen*:** Er blendete nur wenige, meist ohnehin eingeklappte Einstellungen aus und brachte keinen spürbaren Mehrwert. Die Safe-Home-Seite zeigt wieder alle Einstellungen wie vor 1.27.0. Wer weniger sehen möchte, nutzt wie bisher *Deaktivierte Unteroptionen ausblenden* unter *Info*.

### Unverändert
- Einstellungen, die vom Standard abweichen, bleiben mit einem Punkt, *„Standard: …“* und einem Knopf zum Zurücksetzen markiert.

## 1.27.0 – Bereiche, Berichte, Urlaubsmodus und einfachere Einstellungen

### Neu
- **Ein Sensor in mehreren Bereichen:** Jeder Sensor kann dem Hauptbereich **und** beliebig vielen Teilbereichen gehören (bisher genau einem Bereich). Er löst nur in den Bereichen aus, die gerade scharf sind.
  - Beispiel Garagentor im Hauptbereich und im Teilbereich „Garage“: Ist nur die Garage scharf, meldet nur die Garage. Ist nur das Haus auf *Unterwegs*, meldet nur der Hauptbereich.
  - Sind beide scharf, gehen beide in den Alarm. Es gibt aber **nur eine gemeinsame Meldung** mit allen betroffenen Bereichen, und die Sirene wird nur einmal eingeschaltet.
- **Beliebig viele Teilbereiche:** Die Grenze von drei Teilbereichen ist weg. Bestehende Teilbereiche bleiben unverändert.
- **Was passiert als Nächstes?** Eine Zeile zeigt den nächsten geplanten Schritt, z. B. *„22:30 → Nacht (Zeitplan)“*, *„Alle weg → 17:58 Unterwegs“* oder *„Garage: 22:00 → scharf“*.
  - Berücksichtigt werden Verzögerungen, Alarmdauer, Anwesenheit, Nachtzeit, Wochenplan, Zeitpläne der Teilbereiche und der Urlaubsmodus.
  - Zu sehen in der Übersicht der Safe-Home-Seite, auf den Karten *Standard* und *Tablet* und als Attribut `next_event`.
- **Alarmberichte:** Für jeden Alarm entsteht ein Bericht mit Uhrzeiten. Er zeigt:
  - welcher Sensor zuerst ausgelöst hat und welche danach
  - Sirene an, stumm und aus, Alarmlicht
  - jede Push-Nachricht, WhatsApp und Ansage, jeweils mit ✓ oder ✗
  - wer entschärft hat
  - das Kamerabild vom Moment des Alarms, falls eine Kamera eingestellt ist

  Die **letzten 10 Berichte bleiben auch nach einem Neustart erhalten**. Du findest sie in der Übersicht unter *Letzte Alarme* und als Attribut `reports`, z. B. für die Android-App.
- **Probelauf** (zusätzlich zum bisherigen Funktionstest): Der Probelauf spielt einen kompletten Alarm von einem Sensor durch – Auslösung, Push, WhatsApp, Ansagen und Licht. Die **Sirene bleibt aus**, und alle Meldungen tragen **„TEST“**.
  - Danach siehst du jeden Schritt mit ✓ oder ✗.
  - Nach 2 Minuten wird automatisch zurückgestellt.
  - Die bisherigen Einzeltests und *Alarm von einem Sensor auslösen* bleiben unverändert.
- **Urlaubsmodus:** Ein neuer Schalter *Urlaubsmodus*. Solange er an ist und die Anlage auf *Unterwegs* oder *Nacht* steht, täuscht Safe Home Anwesenheit vor:
  - Ausgewählte Lichter gehen im Zeitfenster zufällig für 10–45 Minuten an und aus.
  - Rollläden fahren auf Wunsch zu festen Zeiten hoch und runter.
  - Beim Entschärfen gehen nur die Lichter aus, die Safe Home selbst eingeschaltet hat.

  Einstellbar unter *Automatik*. Der Schalter steht auch auf der Karte und in der App.

### Geändert
- **Benachrichtigungen als Tabelle:** Unter *Alarm-Aktionen → Benachrichtigungen* stehen die Ereignisse als Zeilen und die Kanäle als Spalten.
  - Ereignisse: Alarm, Eingangsverzögerung, Scharf & unscharf, Entwarnung, offene Sensoren, Sensor nicht erreichbar, falscher PIN, Batterie, Haushalt.
  - Kanäle: jedes Smartphone einzeln, WhatsApp und Ansage.
  - Ein Haken pro Feld legt fest, was wohin geht. Mit dem **Stift bearbeitest du den Text direkt in der Tabelle**.
  - Der eigene Bereich *Texte & Vorlagen* entfällt. Alle bisherigen Texte bleiben erhalten.
  - Die bisherigen Einzel-Schalter (z. B. *Auch beim Scharf- und Unscharfschalten*, *WhatsApp-Entwarnung*, *Haushalt melden per*) sind in der Tabelle aufgegangen. Deine Einstellungen werden beim Update automatisch übernommen.
- **Einfach und Alle Einstellungen:** Oben rechts auf der Safe-Home-Seite schaltest du zwischen **Einfach** und **Alle Einstellungen** um.
  - *Einfach* (Standard) zeigt nur die wichtigen Entscheidungen.
  - Was vom Standard abweicht, ist mit einem **Punkt** markiert. Darunter steht *„Standard: …“* mit einem Knopf zum Zurücksetzen.
  - Sind im einfachen Modus geänderte Einstellungen ausgeblendet, steht am Schalter z. B. *„3 geändert“*.
- **Hauptbereich und Teilbereiche klar getrennt:** Auf der Seite *Bereiche & Sensoren* hat jeder Bereich einen eigenen Block in eigener Farbe mit seinen Sensoren.
  - Teilbereiche: Eingangsverzögerung je Sensor direkt im Block.
  - In der Sensortabelle zeigen farbige Plaketten, zu welchen Bereichen ein Sensor gehört. Ein Tipp darauf ordnet ihn zu oder entfernt ihn.
- **Ersteinrichtung mit 5 Fragen statt 5 Formularseiten:**
  1. Welche Sensoren?
  2. Sirene und Licht?
  3. Wer bekommt Meldungen?
  4. Automatisch scharf?
  5. PIN?

  Alles Weitere stellst du später auf der Safe-Home-Seite ein. *Konfigurieren* in den Integrationen zeigt dieselben fünf Fragen.

### Behoben
- Ist ein Sensor in mehreren scharfen Bereichen nicht erreichbar, kommt nur noch eine Meldung.
- Release Notes: Die Überschriften von 1.23.0, 1.24.0 und 1.25.0 fehlten.

## 1.26.0 – Sirene stumm überall

### Verbessert
- **Karte Quadrat:** neue Taste **Sirene stumm** (Lautsprecher mit X) oben rechts, solange eine Sirene läuft – sie schaltet den akustischen Alarm ab, der Alarm selbst bleibt bis zum Entschärfen bestehen.
- **Alle Karten:** *Sirene stumm* erscheint jetzt auch bei einem Alarm **nur in einem Teilbereich** (bisher nur beim Alarm der Hauptanlage).

## 1.25.0 – Anzeigenamen für die Android-App

### Neu
- Die Alarmanlage stellt die **Anzeigenamen aller ihrer Sensoren und Personen** jetzt als Attribut `entity_names` bereit – genau so, wie Safe Home sie selbst anzeigt (eigener Name, sonst der Name aus Home Assistant). Die Android-App von Safe Home nutzt das und zeigt damit keine Entitäts-IDs mehr statt der Namen.

## 1.24.0 – Sirenen-Zeitfenster für die Android-App

### Neu
- Die Alarmanlage stellt das **Zeitfenster für den akustischen Alarm** jetzt als Attribut `siren_window` bereit (`enabled`, `start`, `end`). Die Android-App von Safe Home kann ihren Warnton im Vollbild damit auf dasselbe Zeitfenster beschränken.

## 1.23.0 – Sirene heult beim Umschalten auf Zuhause nicht mehr

### Behoben
- **Sirene ging beim Entschärfen an:** Bei jedem Wechsel auf *Zuhause* (von Unterwegs oder Nacht) bekamen alle Sirenen einen „Aus“-Befehl – auch wenn sie gar nicht liefen. Manche Sirenen (z. B. Tuya/Zigbee) lösen darauf selbst aus. Weil sich der Zustand der Sirene nicht änderte, stand im Logbuch nichts.
- Safe Home schaltet jetzt nur noch Sirenen aus, die es selbst eingeschaltet hat oder die gerade laufen. Eine laufende Sirene wird beim Entschärfen und Stummschalten weiterhin sicher ausgeschaltet – auch nach einem Neustart.

## 1.22.0 – Eigene Texte, eigene Sensornamen, rote Alarm-Karten

### Neu
- **Texte & Vorlagen:** Unter *Alarm-Aktionen → Texte & Vorlagen* bestimmst du den Wortlaut von Push, WhatsApp und Ansagen selbst. Aktiviert wird das mit **Eigene Vorlagen festlegen** – ohne Häkchen bleibt alles wie bisher.
  - **47 Vorlagen in sechs Gruppen:** Alarm, Eingangsverzögerung, Scharf & unscharf, Hinweise, Haushalt und Texte je Melder-Art (Auslöser und Durchsage für Tür, Fenster, Bewegung, Präsenz, Wasser, Kamera).
  - Jedes Feld ist mit dem **bisherigen Standardtext vorausgefüllt**. Leere oder unveränderte Texte nutzen weiter den Standard; **Standard** setzt ein Feld zurück, *Alle Texte auf Standard* alles.
  - **Platzhalter** wie `{sensor}`, `{cause}`, `{mode}`, `{zone}`, `{time}`, `{date}`, `{name}` zum Antippen, mit Erklärung und **Live-Vorschau**. Unbekannte Platzhalter bleiben stehen, fehlerhafte Klammern führen nie zu einem Fehler.
  - Der WhatsApp-Alarmtext ist jetzt Teil der Vorlagen. Ein bisher eigener Text bleibt gültig und erscheint dort vorausgefüllt.
- **Eigene Sensornamen:** Mit *Eigene Vorlagen festlegen* hat jeder Sensor unter *Bereiche & Sensoren* und *Haushalt* ein Feld **Eigener Name**.
  - Er wird in Push, WhatsApp, Ansagen, Protokoll und auf allen Dashboard-Karten verwendet.
  - Ist keiner gesetzt, gilt der Name aus Home Assistant.
- **Alarm färbt die ganze Karte rot:** Bei einem Alarm (Hauptbereich oder Teilbereich) wird bei allen Karten der komplette Hintergrund rot und pulsiert leicht. Beim Entschärfen ist alles wieder normal. Im Home-Assistant-Design wird die Rotfärbung aus dessen Fehlerfarbe abgeleitet.

### Geändert
- **README komplett überarbeitet:** *„Safe Home – deine autonome Alarmanlage“*, mit Überblick, Galerie, Schnellstart und neu gegliederten Kapiteln. Veraltete Angaben (z. B. Menüpfade, Anzahl der Karten) sind korrigiert.
- **Neue Bilder** in `docs/`: alle Karten, der Alarmzustand, Badge, Quadrat, die Einstellungsseite und der Vorlagen-Editor.

### Behoben
- Karten: Lange Wörter wie *„Anwesenheit“* brechen bei schmalen Karten jetzt mit Silbentrennung um statt mitten im Wort.
- Einstellungsseite auf dem Smartphone: Der Titel *„Safe Home“* wurde seit 1.21.0 abgeschnitten. Die Kopfzeile ist jetzt kompakter.

## 1.21.0 – Übersichtlichere Einstellungsseite

### Neu
- **Kurzfassung in zugeklappten Abschnitten:** Statt der festen Beschreibung zeigt jeder zugeklappte Abschnitt, was eingestellt ist, z. B. *„1 Sirene · Unterwegs + Nacht · Alarm 3 Min.“*, *„1 Smartphone · kritisch“* oder *„WhatsApp – Aus“*. Die Kurzfassung aktualisiert sich beim Zuklappen.
- **Deaktivierte Unteroptionen ausblenden:** Neue Option unter *Info → Darstellung* (Standard: an). Ist eine Funktion ausgeschaltet, werden ihre Einstellungen ausgeblendet, bis du sie einschaltest. Das gilt u. a. für:
  - WhatsApp (Empfänger, Optionen, Nachrichtentext)
  - Haushalt (*Melden per* und Sensoren)
  - Sprachansagen, Alexa und Wiederholung der Ansage
  - Batterie-Überwachung
  - Zeitfenster der Sirene
  - Benachrichtigungs-Optionen, solange kein Smartphone gewählt ist
  - Anwesenheit, Wochenplan und Nachtmodus, wenn sie aus oder pausiert sind
  - PIN-Funktion (PIN-Bereiche, Einstellungen und *PINs verwalten*)
- **„Erweitert“:** Selten genutzte Einstellungen stehen hinter einem Link *Erweitert* im Abschnitt:
  - *Sirene & Licht:* Zeitfenster, Sirene je Sensor, danach wieder scharf
  - *Benachrichtigungen:* Entschärfen-Taste, Kamerabild
  - *WhatsApp:* eigener Nachrichtentext
  - *PIN-Eingabe:* Sperre nach falschen PINs

  Bei einem Fehler darin öffnet sich *Erweitert* automatisch.

### Geändert
- **6 statt 8 Reiter:**
  - **Protokoll** steht jetzt in der **Übersicht**: die letzten 5 Ereignisse, mit *Alle anzeigen* alle 30, weiterhin filterbar.
  - **Testen** steht als **Funktionstest** in der **Übersicht**, inklusive *Alarm von einem Sensor auslösen*.
  - **Info** öffnet sich über das **ⓘ** oben rechts. Ein zweiter Tipp darauf führt zurück zum vorherigen Reiter.
- **Verzögerungen als kompakte Tabelle:** Verlassen und Heimkommen für Unterwegs und Nacht in vier kleinen Feldern statt vier Eingabezeilen über die volle Breite.
- **Alarm- und Sirenendauer** stehen nebeneinander.
- **Erklärtexte eingeklappt:**
  - *So handelt Safe Home selbstständig* ist jetzt das aufklappbare *Wie arbeitet die Automatik?*.
  - Die TextMeBot-Anleitung steht in den *Wichtigen Hinweisen zu WhatsApp*.
  - Der Dauerhinweis bei *PINs verwalten* entfällt.
- **Info:**
  - Das Android-Widget ist zugeklappt.
  - Ist die Dashboard-Ressource in Ordnung, steht dort nur noch eine grüne Zeile. Das ausführliche Kästchen erscheint nur bei einem Problem.

### Behoben
- Ablauf-Grafik der Verzögerungen: Bei 0 Sekunden überlappten sich die Beschriftungen. Bei 0 s entfällt der Abschnitt jetzt, und es steht *„sofort überwacht“* da. Auf dem Smartphone werden lange Beschriftungen gekürzt.
- Der Titel oben bricht auf schmalen Bildschirmen nicht mehr um.

## 1.20.0 – Reiterleiste bleibt stehen

### Behoben
- **Einstellungsseite auf dem Smartphone:** Nach dem Antippen eines Reiters sprang die waagerechte Reiterleiste wieder ganz an den Anfang. Sie bleibt jetzt an ihrer Position. Ein nur halb sichtbarer Reiter wird beim Antippen ganz ins Bild geschoben, damit der nächste Reiter direkt erreichbar ist.

## 1.19.0 – Home-Assistant-Design (Beta) & Design „Safe Home“

### Neu
- **Home-Assistant-Design (Beta):** Unter *Info → Darstellung* gibt es die neue, gelb mit **(Beta)** markierte Option **Home-Assistant-Design verwenden**.
  - Sie schaltet die Safe-Home-Seite und **alle Karten** (Standard, Kompakt, Tablet, Quadrat, Custom, Badge) zwischen dem eigenen Safe-Home-Look und den Farben deines aktiven Home-Assistant-Designs um, hell wie dunkel.
  - Gedacht gegen Darstellungsprobleme, z. B. mit eigenen Themes. Die Zustandsfarben bleiben erhalten.
  - Die Seite wechselt sofort beim Anhaken; für die Karten gilt die Einstellung nach dem Speichern, auf allen Geräten.
  - Auf hellem Hintergrund wird automatisch das rote Logo verwendet.
- **Design „Safe Home“:** Safe Home trägt beim Start automatisch ein eigenes Home-Assistant-Design ein, angelehnt an die Farben der Anwendung, mit hellem und dunklem Modus. Auswählbar unter *Profil → Design → Safe Home*. Nach „Designs neu laden“ wird es automatisch wieder eingetragen.

### Geändert
- *Info → Darstellung:* Jede Option hat jetzt ihren Hinweis direkt darunter.

## 1.18.0 – PINs je Bereich

### Neu
- **PIN-Funktion an/aus:** Unter *Sicherheit → PIN-Eingabe* gibt es einen neuen Hauptschalter. Ist er aus, wird nirgends ein PIN verlangt, und alle PIN-Einstellungen sind ausgegraut.
- **PIN je Bereich:** Unter *PIN verlangen für* hakst du den Hauptbereich und jeden Teilbereich einzeln an.
  - Ein Bereich ohne Haken braucht keinen PIN.
  - Ein Bereich, dem kein aktiver PIN zugeordnet ist, braucht ebenfalls keinen PIN. Die Seite weist darauf hin.
- **Bereiche je PIN:** Jeder Benutzer- und Gast-PIN hat die neue Zeile **Darf schalten**, mit je einem Häkchen für den Hauptbereich und jeden Teilbereich. Der Handwerker-PIN kann so z. B. nur für die *Garage* gelten.
  - Standard sind alle Bereiche, bestehende PINs funktionieren also unverändert weiter.
  - Ein PIN, der in einem anderen Bereich verwendet wird, wird abgewiesen, das Protokoll vermerkt *„PIN von … gilt nicht für …“*.
- Die Karten fragen den PIN bei jedem Teilbereich einzeln ab, passend zu diesen Einstellungen.

## 1.17.0 – Übersichtlichere Einstellungsseite

Keine Änderungen an den Funktionen. Die Einstellungsseite ist neu sortiert, die Texte sind kürzer.

### Geändert
- **Der Reiter *Kernzeiten* entfällt:**
  - Die **Verzögerungen** (mit Live-Ablauf) stehen jetzt in *Bereiche & Sensoren*.
  - Der **Wochenplan** steht jetzt unter *Automatik*, neben Anwesenheit und Nachtmodus. Damit ist auf einen Blick sichtbar, dass er Vorrang vor dem Nachtmodus hat.
  - **Alarmdauer, Sirenendauer und „danach wieder scharf“** stehen jetzt unter *Alarm-Aktionen → Sirene & Licht*.
- **Alarm-Aktionen** in neuer Reihenfolge:
  1. **Sirene & Licht**: Sirenen, Alarmlicht, Sirenen-Regeln, Sirene je Sensor, Dauer.
  2. **Benachrichtigungen**.
  3. **Sprachansagen**.
  4. **WhatsApp**.
  5. **Testen**.
- **Haushalt:** Die Schalter für Push, WhatsApp und Ansage bei Haushalts-Alarm stehen jetzt im Reiter *Haushalt* unter **Melden per**, zusammen mit der Entwarnung.
- **Name der Alarmanlage:** Er wird in der Kachel des Hauptbereichs unter *Bereiche* bearbeitet, nicht mehr unter *Sicherheit*.
- **Sicherheit:** Der erste Abschnitt heißt jetzt **PIN-Eingabe**.
- **Bereiche & Sensoren:** *Verhalten* und *Batterien* sind zu **Überwachung** zusammengefasst.
- **Kürzere Texte:** Bezeichnungen und Beschreibungen sind durchgehend kürzer. Beispiele: *„Automatisch scharf, wenn alle weg sind“* und *„Kritisch – klingelt auch bei Lautlos“*. Abschnittsbeschreibungen haben höchstens einen Satz.

## 1.16.0 – Batterie-Überwachung & Wochenplan vor Nachtmodus

### Neu
- **Batterie-Überwachung der Sensoren:** Safe Home prüft die Batterien aller überwachten Sensoren, im Hauptbereich und in den Teilbereichen.
  - Genutzt wird die Batterie-Entität desselben Geräts (in % oder *Batterie schwach*) oder das Attribut `battery_level` des Sensors.
  - Eine schwache Batterie erscheint als gelber Chip in den Karten und unter *Bereiche & Sensoren → Batterien*. Sie steht außerdem im Protokoll, und du bekommst eine Push-Nachricht.
  - **Einstellungen:** *Batterien der Sensoren überwachen* (an/aus), *Warnen ab Ladestand* (5–90 %, Standard 20 %) und *Push-Benachrichtigung bei schwacher Batterie* (an/aus).
  - Jede Batterie wird nur einmal gemeldet, auch über Neustarts hinweg, bis sie gewechselt wurde. Als gewechselt gilt sie ab 5 % über der Schwelle.

### Geändert
- **Der Wochenplan hat Vorrang vor dem Nachtmodus-Zeitplan:** Solange der Wochenplan aktiv ist, ist der Nachtmodus-Zeitplan pausiert.
  - Der Abschnitt *Nachtmodus* unter *Automatik* ist ausgegraut, mit Hinweis und Link zu den *Kernzeiten*.
  - Der Schalter in der Karte zeigt *Pausiert (Wochenplan)*.
  - So überschneiden sich die Schaltzeiten nicht mehr.

## 1.15.0 – Quadrat-Karte: Status, Personen & Wischen

### Neu
- **Quadrat-Karte – Inhalt der Mitte wählbar:** bis zu drei Elemente, jedes im Karteneditor einzeln zuschaltbar:
  - **Status**: der aktuelle Modus als großes Symbol, mit Countdown-Ring während einer Verzögerung.
  - **Personen**: Avatare, farbig wenn die Person zuhause ist, dazu *„2 von 3 zuhause“*.
  - **Panik-Taste**: die runde SOS-Taste, jetzt auch abschaltbar.
- **Anordnung:** *Alles auf einer Ansicht* (nebeneinander, automatisch verkleinert) oder *Zum Wischen (links/rechts)*.
  - Beim Wischen ist jeweils ein Element zu sehen, darunter Seitenpunkte zum Antippen. Wischen geht per Finger und mit der Maus.
  - Die gewählte Seite bleibt erhalten, wenn sich der Status ändert.
- Standardmäßig sieht die Karte aus wie in 1.14.0: Nur die Panik-Taste ist eingeschaltet.

## 1.14.0 – Quadrat-Karte

### Neu
- **Safe Home – Quadrat** (`custom:safe-home-square-card`): eine Karte im Format 1:1 für kleine Bedien-Displays.
  - Sie zeigt nur den Status (mit Countdown-Ring während einer Verzögerung) und die Modi **Zuhause**, **Unterwegs** und **Nacht**. Das PIN-Ziffernfeld füllt die ganze Karte.
  - Eine große **runde Panik-Taste** (SOS): 2 Sekunden halten, dabei füllt sich ein Ring um die Taste. Wer vorher loslässt, löst nichts aus.
  - Während eines Alarms steht statt der Taste die Ursache des Alarms.
  - Alles passt sich der Kartengröße an, ab etwa 200 px.
  - Option `show_panic: false` blendet die Panik-Taste aus. Im Karteneditor lässt sich die Karte auch als Layout *Quadrat* wählen.

## 1.13.0 – PIN-Schutz

### Neu
- **PIN auch zum Stummschalten der Sirene:** *Sirene stumm* in den Karten öffnet jetzt das Ziffernfeld.
  - Option *Sicherheit → PIN auch zum Stummschalten der Sirene verlangen*, standardmäßig an.
  - Automationen und Skripte, die `safe_home.silence` aufrufen, brauchen keinen PIN. Der Dienst hat das neue optionale Feld `code`.
- **Sperre nach falschen PINs:**
  - Nach 5 falschen Eingaben in Folge ist die PIN-Eingabe 5 Minuten gesperrt. Beide Werte lassen sich unter *Sicherheit* einstellen, 0 bedeutet nie sperren.
  - Während der Sperre wird auch der richtige PIN abgewiesen, beim Entschärfen, Scharfschalten, bei Teilbereichen und beim Stummschalten.
  - Beim Sperren kommt sofort eine **kritische Push-Nachricht** *„🔐 Mehrere falsche PINs“*, auch wenn *Bei falscher PIN-Eingabe benachrichtigen* ausgeschaltet ist.
  - Das Ziffernfeld zeigt *„Zu viele falsche PINs – noch X Min. gesperrt“*, das Protokoll vermerkt jeden abgewiesenen Versuch.
  - Ein richtiger PIN setzt den Zähler zurück, und die Sperre übersteht einen Neustart von Home Assistant.

### Behoben
- Die Taste *Sirene stumm* in den Karten hat die PIN-Prüfung bisher ganz übersprungen.

## 1.12.0 – Sirenen je Teilbereich & ausklappbare Einstellungen

### Neu
- **Sirene je Teilbereich:** Jeder Teilbereich hat unter *Bereiche & Sensoren* die neue Einstellung *Sirene*:
  - **Wie Hauptbereich**: die Sirenen unter *Alarm-Aktionen*. Das ist der Standard und entspricht dem bisherigen Verhalten.
  - **Eigene Sirenen**: Nur die hier gewählten Sirenen ertönen, z. B. nur die Außensirene an der Garage. Jede Sirene, jeder Schalter und jedes Skript lässt sich hinzufügen.
  - **Keine Sirene**: ein stiller Alarm. Benachrichtigungen, Alarmlicht und Ansage laufen trotzdem.
  - Eine Sirene geht erst aus, wenn kein Bereich sie mehr braucht. Sind Hauptbereich und Garage gleichzeitig im Alarm und du entschärfst die Garage, läuft die gemeinsame Sirene weiter.
- **Ausklappbare Einstellungen:** Die Abschnitte in den Reitern (z. B. *Alarm-Aktionen*) sind standardmäßig zugeklappt und öffnen sich per Tipp auf die Überschrift. Jeder Abschnitt merkt sich, ob er auf- oder zugeklappt ist. Enthalten die Einstellungen Fehler, klappen alle Abschnitte automatisch auf.
- **Info → Darstellung → „Einstellungen standardmäßig ausklappen“:** zeigt wieder alle Abschnitte offen an. Die Einstellung gilt je Browser bzw. Gerät.

## 1.11.0 – Strengere Eingangsverzögerung & Hinweis in Schleife

### Geändert
- **Sofortiger Alarm während der Eingangsverzögerung:** Meldet ein Melder **ohne** Verzögerung, während die Eingangsverzögerung läuft (z. B. Bewegung im Wohnzimmer nach dem Öffnen der Haustür), beginnt der Alarm jetzt **sofort**. Bisher kam er erst am Ende des Countdowns. Das gilt für den Hauptbereich und alle Teilbereiche. Das Schließen der Tür beendet den Countdown weiterhin nicht, nur das Entschärfen.

### Neu
- **Hinweis-Ansage in Schleife:** Die Ansage *„Bitte Alarmanlage innerhalb von 30 Sekunden ausschalten.“* wiederholt sich jetzt mit der Restzeit (*„… noch 20 Sekunden.“*), bis du entschärfst oder der Alarm beginnt.
  - Der Abstand ist einstellbar unter *Alarm-Aktionen → Sprachansagen → Hinweis wiederholen alle … Sekunden*. Standard sind 10 s, 0 bedeutet nur einmal.
  - Das funktioniert mit TTS-Lautsprechern und Alexa, im Hauptbereich und in Teilbereichen.
  - In den letzten 3 Sekunden vor dem Alarm kommt kein Hinweis mehr, damit er sich nicht mit der Alarm-Ansage überschneidet.

## 1.10.0 – Weißes Logo bei den Badges

### Geändert
- Das **Safe-Home-Badge** zeigt jetzt standardmäßig das **weiße** Safe-Home-Logo. Für helle Dashboards gibt es die Option *Rotes Logo (für helle Hintergründe)* (`red_logo: true`). Sie ersetzt `white_logo` aus 1.9.0.

## 1.9.0 – Badge-Karte & Teilbereiche ausblenden

### Neu
- **Safe Home – Badge** (`custom:safe-home-badge-card`): eine kleine Karte mit **transparentem Hintergrund**.
  - Sie zeigt das Safe-Home-Logo und den aktuellen Status in seiner Farbe: grün *Zuhause*, orange *Unterwegs*, lila *Nacht*. *ALARM* und die Eingangsverzögerung blinken.
  - Optional: Teilbereiche als farbige Punkte (auf Wunsch mit Namen) und der Name der Alarmanlage.
  - Ein Tipp öffnet die Details der Alarmanlage.
  - Sie lässt sich auch als echtes Home-Assistant-**Badge** in der Badge-Leiste einsetzen: `custom:safe-home-badge`. Ein visueller Editor ist dabei.
- **Teilbereiche ganz ausblenden:** Die *Custom*- und die *Tablet*-Karte haben die dritte Option *Ausblenden* (`zones_display: hidden`). Liste, Punkte und das Widget *Teilbereiche* verschwinden. Nur das rote Banner bei einem Alarm im Teilbereich bleibt, damit kein Alarm übersehen wird.

## 1.8.0 – PINs verwalten & animierte Rollos

### Neu
- **PINs verwalten** unter *Sicherheit*:
  - Jeder **Home-Assistant-Benutzer** kann einen eigenen PIN bekommen.
  - **Gast-PINs** haben einen Namen und optional *Gültig ab* und *Gültig bis*, so lassen sich Zugänge planen. Jeder Gast-PIN lässt sich per Häkchen ausschalten, ein Status zeigt *Aktiv*, *Geplant*, *Abgelaufen*, *Deaktiviert* oder *Unbegrenzt*.
  - 🎲 erzeugt einen zufälligen 6-stelligen PIN, der noch nicht vergeben ist, 👁 zeigt den PIN an.
  - Diese PINs **ersetzen den allgemeinen PIN**. Ein vorhandener allgemeiner PIN wird als *Bisheriger PIN* übernommen.
  - Protokoll und Benachrichtigungen zeigen, wessen PIN verwendet wurde. Ein geplanter, abgelaufener oder deaktivierter Gast-PIN wird abgelehnt, und das Protokoll nennt den Grund.
  - Die PINs gelten für den Hauptbereich und alle Teilbereiche.
- **Animierte Rollos:** Im Karteneditor unter *Rollos* wählst du zwischen **Klassisch (Balken)** und **Animiertes Rollo**.
  - Die animierte Darstellung zeigt jedes Rollo als kleines Fenster. Der Rollladen bedeckt genau den geschlossenen Anteil, die Öffnung in Prozent steht im Fenster.
  - Während das Rollo fährt, rollen die Lamellen.
  - Das Fenster ist so groß wie die Tasten, die Karte wird also nicht größer.

### Geändert
- Das einzelne Feld *PIN-Code* im Formular *Sicherheit* ist entfallen. *PINs verwalten* ersetzt es.

### Hinweise zum Update
- Keine inkompatiblen Änderungen. Ein vorhandener allgemeiner PIN funktioniert weiter, bis du speicherst. Danach ist er der Eintrag *Bisheriger PIN*.

## 1.7.0 – Wochenplan, WhatsApp-Empfänger ein/aus

### Neu
- **Wochenplan** im Reiter *Kernzeiten*:
  - Ein Wochenkalender von Montag bis Sonntag. Balken für *Unterwegs* (orange) oder *Nacht* (lila) ziehst du per Maus oder Finger hinein. Außerhalb der Balken ist die Anlage unscharf.
  - An den Rändern ziehen ändert die Zeit, den Balken ziehen verschiebt ihn. Mit *Unscharf* radierst du Zeiten weg. Die Zeiten rasten auf 15 Minuten ein.
  - Abkürzungen: *Montag auf Di–Fr kopieren* und *Alles leeren*.
  - **Nur aktiv, wenn „Anwesenheit“ ausgeschaltet ist.** Sonst ist der Bereich ausgegraut, mit einem kurzen Hinweis und einem Link zur Automatik.
  - Zum Beginn eines Balkens wird scharf geschaltet (mit Ausgangsverzögerung). Zum Ende wird unscharf geschaltet, aber nur, wenn der Wochenplan scharf geschaltet hat. Über Mitternacht aneinanderstoßende Balken gelten als ein Zeitraum.
- **WhatsApp-Empfänger ein- und ausschalten:** Jeder Empfänger hat ein Häkchen *Aktiv*, z. B. um zeitweise nur eine Person zu benachrichtigen. Ein Zähler zeigt, wie viele Empfänger aktiv sind.
- **Wichtige Hinweise zu WhatsApp-Benachrichtigungen:** ein ausklappbares Feld mit Hinweisen zu TextMeBot:
  - TextMeBot ist ein **kostenpflichtiges Angebot eines Drittanbieters**. Preise und Bedingungen stehen auf [textmebot.com](https://textmebot.com).
  - Gesendet wird über das WhatsApp-Konto, das mit dem API-Key verbunden ist.
  - Es gibt keine Zustellgarantie.
  - Telefonnummern und Nachrichtentexte werden an TextMeBot weitergegeben.

### Geändert
- Der Schalter in den Karten heißt jetzt kurz **„Anwesenheit“**. Auf Englisch bleibt es **„Presence detection“**.

### Hinweise zum Update
- Keine inkompatiblen Änderungen. Bestehende WhatsApp-Empfänger sind aktiv. Der Wochenplan ist aus, bis du *Wochenplan verwenden* anhakst.

## 1.6.0 – Neue Bezeichnungen & Farbe für Unterwegs

### Geändert
- **„Unterwegs“ erscheint jetzt in Orange (`#FFBA5E`) statt Blau:**
  - In allen Karten: aktive Modus-Taste, Statusring und Leuchten, Hintergrundton und Badge.
  - Auf der Einstellungsseite und im Android-Widget.
- **Teilbereiche in derselben Farbe:** Ein scharfer Teilbereich zeigt einen orangefarbenen Punkt und eine orange umrandete Zeile, auch die Taste *Scharf* ist orange.
- In den Karten heißt der Schalter **„Home-Zone“** in der Automatik-Box jetzt **„Anwesenheit erkennen“**. Die Einstellungsseite verweist mit dem neuen Namen darauf.
- Der Reiter **„Zeiten“** auf der Einstellungsseite heißt jetzt **„Kernzeiten“**.

## 1.5.0 – Ansage bei jedem Alarm

### Behoben
- **Alexa (und alle anderen Lautsprecher) blieben bei einem Alarm stumm**, obwohl der Knopf *Ansage testen* funktionierte. Ursache: Sobald eine Sirenen-Regel griff, galt der Alarm als *stiller Alarm*, und dann entfiel auch die Ansage. Sirenen-Regeln sind z. B. das Zeitfenster außerhalb von 22–06 Uhr, ein Sensor ohne Sirene oder ein Modus ohne Sirene. Das betraf auch Alarme, die im Bereich *Testen* von einem Sensor ausgelöst wurden.
- Die Ansage kommt jetzt bei **jedem Alarm**, auch bei einem stillen Alarm: Nur die Sirene bleibt aus.

### Neu
- Option **Ansage auch bei stillem Alarm** (standardmäßig an). Schalte sie aus, wenn ein stiller Alarm ganz still bleiben soll.
- **Gründe im Protokoll:** Entfällt eine Ansage (stiller Alarm mit ausgeschalteter Option, oder keine Lautsprecher bzw. Alexa-Geräte ausgewählt) oder meldet Alexa Media Player einen Fehler, steht das im Protokoll. Beispiel: *„Alexa-Ansage fehlgeschlagen: …“*.

## 1.4.0 – Alarm von einem Sensor auslösen & Smartphone-Auswahl

### Neu
- **Echten Alarm von einem Sensor auslösen:** Unter *Alarm-Aktionen → Testen* gibt es einen neuen Bereich, in dem du einen Alarm ausgehend von einem angelegten Sensor auslöst.
  - Wählbar sind **Alarmanlage** (Hauptbereich und Teilbereiche, nach Bereich gruppiert) und **Haushalt**.
  - Ausgelöst wird mit zwei Klicks: *Alarm auslösen*, dann *Jetzt wirklich auslösen?*.
  - Alles läuft genau wie im Ernstfall: Sirenen, Alarmlicht, Ansage, Push mit Kamerabild, WhatsApp, Protokoll und das Alarm-Banner in den Karten. Die Texte passen zur Art des Sensors, z. B. *„Fenster geöffnet: Küche“*. Das Wort „Test“ taucht nirgends auf.
  - **Rückstellung** beendet den Alarm und stellt den Zustand davor wieder her: unscharf bleibt unscharf, *Nacht* oder *Unterwegs* wird wieder scharf, ein Teilbereich kehrt in seinen vorherigen Zustand zurück. WhatsApp-Empfänger erhalten die übliche Entwarnung. Bei Haushalts-Sensoren kommt die gewohnte Entwarnung.
  - Entschärfen über eine Karte beendet den Alarm ebenfalls. Ist die Alarmdauer abgelaufen, stellt Safe Home automatisch zurück, statt die Anlage scharf zu schalten.
- **Smartphone-Auswahl für Benachrichtigungen:** Das bisherige Feld für Benachrichtigungsdienste ist durch ein Dropdown-Menü im Safe-Home-Design ersetzt.
  - Es zeigt **nur Smartphones mit Companion App**, mit Gerätenamen, Modell und Betriebssystem (z. B. *„Pixel 8 von Max · Google Pixel 8 · Android 15“*).
  - Ausgewählte Geräte erscheinen als Chips, die du mit × wieder entfernst.
  - Früher eingetragene andere Dienste wie `telegram` bleiben sichtbar und lassen sich entfernen.

### Hinweise zum Update
- Keine inkompatiblen Änderungen. Deine ausgewählten Benachrichtigungsdienste bleiben unverändert.

## 1.3.0 – Alexa-Geräte

### Neu
- **Alexa-Geräte getrennt von den Lautsprechern:** Unter *Alarm-Aktionen → Sprachansagen* gibt es die neue Checkbox **Alexa-Geräte verwenden (Alexa Media Player)**. Sie ist **standardmäßig aus**. Erst wenn sie angehakt ist, lassen sich Echo-Geräte auswählen. Die Auswahl zeigt nur Geräte der Integration `alexa_media`.
- **Normale Alexa-Stimme:** Echo-Geräte bekommen die Ansage über `notify.alexa_media` (`type: tts`). Es wird kein TTS-Dienst übergeben, Alexa spricht also mit ihrer eigenen Stimme. Wer nur Alexa nutzt, braucht gar keinen Sprachausgabe-Dienst.
  - Lautsprecher (z. B. Sonos oder Google über TTS) und Alexa-Geräte lassen sich kombinieren. Jede Ansage geht an beide.
  - Das gilt für alle Ansagen: Alarm, Eingangsverzögerung, Haushalt, Teilbereiche und den Test-Knopf.
- **Echo versehentlich als Lautsprecher gewählt?** Die Einstellungsseite zeigt einen Hinweis. Safe Home schickt die Ansage trotzdem mit der Alexa-Stimme. Die Alexa-Checkbox wird dabei nicht automatisch angehakt.

### Verbessert
- **Lesbare Auswahllisten:** Alle Dropdown-Menüs auf der Einstellungsseite haben jetzt den dunkelblauen Seitenhintergrund statt Weiß, dazu einen Pfeil im Safe-Home-Stil. Das gilt für Art, Bereich, Haushalts-Zustand, die WhatsApp-Wartezeit und die Auswahlfelder von Home Assistant. Dasselbe gilt für eigene YAML-Widgets in der Custom-Karte. Bisher war die helle Schrift auf weißem Grund erst beim Darüberfahren lesbar.

### Hinweise zum Update
- Keine inkompatiblen Änderungen. Echo-Geräte, die bisher unter *Lautsprecher* ausgewählt waren, sprechen ab sofort automatisch mit der Alexa-Stimme. Sie werden nicht verschoben – bei Bedarf über die Alexa-Checkbox auswählen.

## 1.2.0 – Art der Sensoren & Sprachansagen

### Neu
- **Art für jeden Sensor:** Türkontakt, Fensterkontakt, Bewegungsmelder, Präsenzmelder, Wassersensor oder Kamera.
  - Auswählbar in der neuen Spalte **Art** im Reiter *Bereiche & Sensoren*. Binäre Sensoren im Reiter *Haushalt* haben sie ebenfalls.
  - Safe Home schlägt die Art anhand der Geräteklasse und des Entitätsnamens vor.
  - Die Art bestimmt auch das Symbol auf der Einstellungsseite.
- **Meldungen passend zum Sensor:** Push, WhatsApp und Protokoll nennen jetzt, was passiert ist, z. B. *„Fenster geöffnet: Küche“*, *„Bewegung erkannt: Flur“*, *„Wasser erkannt: Keller“*. Bisher stand dort *„Küche ausgelöst“*.
- **Sprachansagen mit eigenem Ein/Aus-Schalter** (*Alarm-Aktionen → Sprachansagen*):
  - Bei einem Alarm richtet sich die Ansage nach der Art des Melders, z. B. *„Achtung, möglicher Einbruch! Geöffnetes Fenster erkannt: Küche. Die Bewohner werden benachrichtigt.“* Bei einem Wassersensor heißt es *„Achtung, Wasseralarm! …“*.
  - Teilbereiche nennen den Bereich: *„Achtung, möglicher Einbruch im Bereich Garage! …“*.
  - Optional eine **Ansage während der Eingangsverzögerung**, die ans Ausschalten der Alarmanlage erinnert.
  - Optional eine **Ansage bei Haushalts-Alarm**, z. B. bei einem Wassersensor.
  - Eine **Vorschau** zeigt alle Ansagen mit deinen eigenen Sensornamen.
  - Sprachausgabe-Dienst und Lautsprecher erscheinen nur, wenn die Ansagen eingeschaltet sind. Dann sind ein Dienst und mindestens ein Lautsprecher Pflicht.
  - Bei einem stillen Alarm gibt es keine Ansage.

### Hinweise zum Update
- Keine inkompatiblen Änderungen.
  - Wer bereits Sprachausgabe-Dienst und Lautsprecher eingerichtet hatte, behält die Ansagen eingeschaltet.
  - Die Art der Sensoren wird automatisch vorgeschlagen. Bitte unter *Bereiche & Sensoren* kurz prüfen.
- Automationen, die im Feld `cause` nach dem alten Text *„… ausgelöst“* suchen, sollten den neuen Wortlaut oder das Ereignis `safe_home_triggered` verwenden.

## 1.1.0 – Teilbereiche

### Neu
- **Teilbereiche:** bis zu 3 Teilbereiche neben der Haupt-Alarmanlage, z. B. *Garage*, *Nebengebäude* oder *Werkstatt*. Die Alarmanlage mit Zuhause, Unterwegs und Nacht bleibt der **Hauptbereich** und zählt nicht als Teilbereich.
  - Jeder Teilbereich hat einen eigenen **Namen**, eigene **Sensoren** und eine eigene **Ausgangs- und Eingangsverzögerung**. Die Eingangsverzögerung lässt sich zusätzlich je Sensor festlegen.
  - Ein Teilbereich kennt nur **Scharf** und **Unscharf**.
  - **Kernzeiten:** zur Startzeit scharf und zur Endzeit unscharf, an den Wochentagen, die du auswählst (Mo–So).
  - **Eigene Anwesenheit:** scharf, wenn alle gewählten Personen weg sind, unscharf, sobald eine zurückkommt. Das funktioniert unabhängig vom Hauptbereich.
  - Jeder Teilbereich bekommt eine eigene Entität `alarm_control_panel.<name>` (`alarm_arm_away` / `alarm_disarm`) und nutzt denselben PIN wie der Hauptbereich.
  - Nach einem Neustart von Home Assistant ist der Teilbereich wieder so scharf wie vorher.
  - Die Regeln für offene Sensoren beim Scharfschalten, für nicht erreichbare Sensoren und für „wieder scharf nach Alarm“ gelten auch für Teilbereiche.
- **Alarme in Teilbereichen** laufen über dieselben Ausgänge wie beim Hauptbereich: Sirenen, Alarmlicht, Push mit Entschärfen-Knopf, Ansage, WhatsApp, Hinweis in Home Assistant und Protokoll. Jeder Alarm nennt den Bereich, z. B. *„🚨 ALARM – Garage“*.
  - Die Einstellungen unter *Akustischer Alarm* gelten auch hier (Zeitfenster, Sensoren ohne Sirene). Die Modus-Auswahl gilt nicht, weil Teilbereiche keine Modi haben.
  - Die Sirenen gehen erst aus, wenn kein Bereich sie mehr braucht.
- **Dashboard-Karten:**
  - **Kompakt:** bis zu 3 Punkte oben rechts, einer pro Teilbereich, gefärbt nach Zustand (grün unscharf, blau scharf, gelb Verzögerung, rot Alarm). Ein Tipp darauf klappt die Steuerung auf.
  - **Standard:** die Teilbereiche stehen direkt unter den Modus-Tasten.
  - **Tablet & Custom:** im Karteneditor wählbar, ob die Teilbereiche als Liste oder nur als Punkte erscheinen (`zones_display: inline | dots`). In der Custom-Karte ist die Liste ein eigenes Widget *Teilbereiche*, das du verschieben und in der Größe ändern kannst.
  - Bei einem Alarm in einem Teilbereich zeigt jede Karte ein rotes Banner mit Entschärfen-Knopf.
  - In jeder Karte kannst du Teilbereiche scharf und unscharf schalten, die Ausgangsverzögerung mit *Sofort* überspringen und das Scharfschalten abbrechen. Ist ein PIN gesetzt, wird er abgefragt.
- **Einstellungsseite:** Der Reiter *Sensoren* heißt jetzt **Bereiche & Sensoren**.
  - Dort legst du Teilbereiche an, benennst sie um oder löschst sie und stellst Verzögerungen, Kernzeiten und Anwesenheit ein.
  - Die Sensortabelle hat die neue Spalte **Bereich**. Darüber ordnest du jeden Sensor genau einem Bereich zu.
  - Wenn du einen Teilbereich löschst, gehören seine Sensoren wieder zum Hauptbereich.
- **Dienste & Ereignisse:**
  - `safe_home.skip_exit_delay` funktioniert auch für die Entitäten der Teilbereiche.
  - `safe_home_triggered` enthält zusätzlich `zone` und `zone_id` (mit `mode: zone`).
  - Die Haupt-Entität hat das neue Attribut `zones` mit dem Zustand aller Teilbereiche.

### Hinweise zum Update
- Keine inkompatiblen Änderungen. Deine bisherige Konfiguration bleibt unverändert. Teilbereiche sind optional.
- Starte Home Assistant nach dem Update neu. Die Dashboard-Ressource bekommt automatisch eine neue Versionsnummer, damit Browser und Companion App die neuen Karten laden.

## 1.0.0 – Erste Version

- Alarmanlage mit den Modi **Zuhause**, **Unterwegs** und **Nacht**, Ausgangs- und Eingangsverzögerung, Panikalarm und PIN.
- **Home-Zone-Automatik:**
  - Scharf, wenn alle weg sind (mit Verzögerung), unscharf bei Rückkehr.
  - Nachtmodus nach Zeitplan, abhängig davon, wer zuhause ist, und wieder scharf nach spätem Heimkommen.
  - Pro Automatik genau ein Schalter.
- **Alarm-Aktionen:**
  - Sirenen mit feinen Regeln: Modus, Zeitfenster, je Sensor, stiller Alarm.
  - Alarmdauer und Sirenendauer getrennt einstellbar.
  - Rotes Alarmlicht, Push (auch als kritische Benachrichtigung), Kameras und Sprachansage.
- **WhatsApp über TextMeBot:**
  - Mehrere Empfänger mit Eskalation über Wartezeiten.
  - Entwarnung und Statusmeldungen.
- **Haushalt:** Überwachung von Wassersensoren u. Ä. mit wählbarem Alarmzustand.
- **Vier Dashboard-Karten:**
  - Standard, Kompakt, Tablet und Custom.
  - Die Custom-Karte hat Module für Personen, Wetter, Klima, Rollläden, Licht, Szenen, Kameras, Uhr, Spritpreise und eigene YAML-Widgets.
  - Drag & Drop, einstellbare Widget-Größen und eigene Hintergrundfarbe.
- **Einstellungsseite in der Seitenleiste:**
  - Übersicht, Sensoren, Zeiten mit Zeitstrahl, Alarm-Aktionen mit Test-Knöpfen, Automatik, Haushalt, Sicherheit und Protokoll.
  - Generator für ein Widget der Android Companion App.
- Durchgehend zweisprachig: Deutsch und Englisch.
