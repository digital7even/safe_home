/*!
 * Safe Home – Einstellungsseite in der Seitenleiste
 * Mit ❤️ entwickelt in Deutschland von Digital7even
 * https://github.com/digital7even
 */
const PANEL_VERSION = "1.34.0";
const P_LOGO = new URL("./logo-white.png", import.meta.url).href;
const P_LOGO_COLOR = new URL("./logo.png", import.meta.url).href;

// ------------------------------------------------------------------ Sprache (Deutsch / Englisch)
let P_LANG = (() => {
  try {
    return String(document.documentElement.lang || navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
  } catch (e) {
    return "en";
  }
})();
let P_LOCALE = P_LANG === "de" ? "de-DE" : "en-GB";
function pSetLang(hass) {
  const l = String(hass?.locale?.language || hass?.language || "").toLowerCase();
  if (!l) return false;
  const next = l.startsWith("de") ? "de" : "en";
  P_LOCALE = l.startsWith("de") ? "de-DE" : l.startsWith("en") && l.includes("-") ? l : "en-GB";
  if (next === P_LANG) return false;
  P_LANG = next;
  return true;
}
const PANEL_EN = {
  "Den Wortlaut der WhatsApp-Nachrichten legst du unter „Texte & Vorlagen“ fest.": "You set the wording of the WhatsApp messages under \"Texts & templates\".",
  "Tür geöffnet: {name}": "Door opened: {name}",
  "Garage": "Garage",
  "Terrassentür": "Patio door",
  "Ausschalten": "Disarm",
  "⚠️ Sensoren überbrückt": "⚠️ Sensors bypassed",
  "Beim Aktivieren waren offen: Terrassentür.": "When activating, these were open: Patio door.",
  "Aus: Safe Home verwendet die eingebauten Texte und die Namen aus Home Assistant.": "Off: Safe Home uses the built-in texts and the names from Home Assistant.",
  "Bitte Home Assistant neu starten, damit die Vorlagen geladen werden.": "Please restart Home Assistant so the templates are loaded.",
  "Leere oder unveränderte Texte nutzen den Standard. Platzhalter wie {sensor} werden beim Senden ersetzt – antippen fügt sie ein. Eigene Sensornamen trägst du unter „Bereiche & Sensoren“ und „Haushalt“ direkt beim Sensor ein.": "Empty or unchanged texts use the default. Placeholders like {sensor} are replaced when sending – tap one to insert it. You enter custom sensor names directly at the sensor under \"Areas & sensors\" and \"Household\".",
  "{n} geändert": "{n} changed",
  "Standard": "Default",
  "Alle Texte auf Standard": "Reset all texts to default",
  "Texte & Vorlagen": "Texts & templates",
  "Eigene Vorlagen festlegen": "Use custom templates",
  "Eigene Vorlagen": "Custom templates",
  "Alle Texte stehen wieder auf Standard": "All texts are back to default",
  "Alarm – Titel": "Alarm – title",
  "Alarm – Text": "Alarm – text",
  "Alarm – WhatsApp-Nachricht": "Alarm – WhatsApp message",
  "Alarm – Durchsage": "Alarm – announcement",
  "Alarm im Teilbereich – Titel": "Alarm in a partition – title",
  "Alarm im Teilbereich – Text": "Alarm in a partition – text",
  "Erinnerung, wenn der Alarm nicht zurückgestellt wurde": "Reminder if the alarm was not reset",
  "Erste Ansage": "First announcement",
  "Wiederholung": "Repeat",
  "Teilbereich – erste Ansage": "Partition – first announcement",
  "Teilbereich – Wiederholung": "Partition – repeat",
  "Scharf – Titel": "Armed – title",
  "Scharf – Text": "Armed – text",
  "Unscharf – Titel": "Disarmed – title",
  "Unscharf – Text": "Disarmed – text",
  "Entwarnung per WhatsApp": "All clear via WhatsApp",
  "Sensoren überbrückt – Titel": "Sensors bypassed – title",
  "Sensoren überbrückt – Text": "Sensors bypassed – text",
  "Scharfschalten blockiert – Titel": "Arming blocked – title",
  "Scharfschalten blockiert – Text": "Arming blocked – text",
  "Sensor nicht erreichbar – Titel": "Sensor unavailable – title",
  "Sensor nicht erreichbar – Text": "Sensor unavailable – text",
  "Falscher PIN – Titel": "Wrong PIN – title",
  "Falscher PIN – Text": "Wrong PIN – text",
  "PIN-Sperre – Titel": "PIN lock – title",
  "PIN-Sperre – Text": "PIN lock – text",
  "Batterie schwach – Titel": "Battery low – title",
  "Batterie schwach – Text": "Battery low – text",
  "Weitere Meldungen per WhatsApp": "Other messages via WhatsApp",
  "Meldung – Titel": "Alert – title",
  "Meldung – Text": "Alert – text",
  "Entwarnung – Titel": "All clear – title",
  "Entwarnung – Text": "All clear – text",
  "Durchsage bei Wasser": "Announcement for water",
  "Durchsage bei anderen Meldern": "Announcement for other sensors",
  "Auslöser: Tür": "Cause: door",
  "Auslöser: Fenster": "Cause: window",
  "Auslöser: Bewegung": "Cause: motion",
  "Auslöser: Präsenz": "Cause: presence",
  "Auslöser: Wasser": "Cause: water",
  "Auslöser: Kamera": "Cause: camera",
  "Durchsage: Tür": "Announcement: door",
  "Durchsage: Fenster": "Announcement: window",
  "Durchsage: Bewegung": "Announcement: motion",
  "Durchsage: Präsenz": "Announcement: presence",
  "Durchsage: Wasser": "Announcement: water",
  "Durchsage: Kamera": "Announcement: camera",
  "Uhrzeit": "Time",
  "Datum": "Date",
  "Name des Sensors (eigener Name, falls festgelegt)": "Sensor name (custom name if set)",
  "Auslöser-Text, z. B. „Tür geöffnet: Haustür“": "Cause text, e.g. \"Door opened: Front door\"",
  "Modus, z. B. Unterwegs": "Mode, e.g. Away",
  "Teilbereich": "Partition",
  "Einleitung, z. B. „Achtung, möglicher Einbruch!“": "Opening, e.g. \"Attention, possible break-in!\"",
  "Satz zum Melder, z. B. „Geöffnete Tür erkannt: Haustür.“": "Sentence about the sensor, e.g. \"Open door detected: Front door.\"",
  "Minuten seit dem Alarm": "Minutes since the alarm",
  "Sekunden bis zum Alarm": "Seconds until the alarm",
  "Verbleibende Sekunden bzw. Anzahl": "Remaining seconds or number",
  "Symbol des Modus": "Mode icon",
  "Wer oder was geschaltet hat": "Who or what switched",
  "Anzahl aktiver Sensoren": "Number of active sensors",
  "Namen der offenen Sensoren": "Names of the open sensors",
  "Aktion, bei der der PIN falsch war": "Action with the wrong PIN",
  "Minuten der Sperre": "Lock minutes",
  "Ladestand in %": "Charge level in %",
  "Zustand, z. B. Feucht": "State, e.g. Wet",
  "Titel der Push-Meldung": "Title of the push message",
  "Text der Push-Meldung": "Text of the push message",
  "Scharf & unscharf": "Armed & disarmed",
  "Hinweise": "Notices",
  "Texte je Melder-Art": "Texts per sensor type",
  "Push · Titel": "Push · title",
  "Push · Text": "Push · text",
  "Auslöser": "Cause",
  "sofort überwacht": "monitored at once",
  "Erweitert": "Advanced",
  "Noch keine Sensoren": "No sensors yet",
  "Verlassen": "Leaving",
  "Heimkommen": "Coming home",
  "Der Wochenplan ist nur ohne „Anwesenheit“ nutzbar – schalte „Anwesenheit“ aus, um ihn zu verwenden.": "The weekly schedule only works without \"Presence detection\" – switch \"Presence detection\" off to use it.",
  "Zeitfenster": "Time window",
  "Keine Sirene ausgewählt": "No siren selected",
  "Alarmlicht": "Alarm light",
  "kritisch": "critical",
  "Alexa": "Alexa",
  "Pausiert – „Anwesenheit“ ist eingeschaltet": "Paused – \"Presence detection\" is on",
  "Push": "Push",
  "Noch kein PIN": "No PIN yet",
  "Weniger anzeigen": "Show less",
  "Alle {n} anzeigen": "Show all {n}",
  "Dashboard-Ressource eingetragen": "Dashboard resource registered",
  "Die Kartendatei ist eingetragen und in diesem Browser geladen – die Karten erscheinen zuverlässig.": "The card file is registered and loaded in this browser – the cards appear reliably.",
  "Template-Widget im Stil der Kompakt-Karte für den Android-Startbildschirm": "Template widget in the style of the compact card for the Android home screen",
  "Deaktivierte Unteroptionen ausblenden": "Hide sub-options of disabled features",
  "Tipp: Unter Profil → Design kannst du außerdem das Design „Safe Home“ (hell und dunkel) für ganz Home Assistant auswählen.": "Tip: under Profile → Theme you can also select the \"Safe Home\" theme (light and dark) for all of Home Assistant.",
  "Home-Assistant-Design verwenden": "Use Home Assistant theme",
  "(Beta)": "(Beta)",
  "Eingeschaltet": "Switched on",
  "ohne PIN": "no PIN",
  "PIN nötig": "PIN required",
  "Ausgegraut, solange „Anwesenheit“ eingeschaltet ist.": "Greyed out while “Presence detection” is switched on.",
  "Solange der Wochenplan aktiv ist, pausiert der Nachtmodus-Zeitplan.": "While the weekly schedule is active, the night mode schedule is paused.",
  "Dauer": "Duration",
  "Benachrichtigungen": "Notifications",
  "Pausiert – der Wochenplan legt fest, wann „Nacht“ scharf ist.": "Paused – the weekly schedule decides when “Night” is armed.",
  "Batterien überwachen": "Monitor batteries",
  "Push-Benachrichtigung": "Push notification",
  "PIN zum Stummschalten der Sirene": "PIN to silence the siren",
  "PIN zum Scharfschalten": "PIN to arm",
  "Bei falschem PIN benachrichtigen": "Notify on wrong PIN",
  "Melden, wenn ein Sensor nicht mehr erreichbar ist": "Notify when a sensor becomes unavailable",
  "Verlassen – Unterwegs": "Leaving – Away",
  "Heimkommen – Unterwegs": "Coming home – Away",
  "Verlassen – Nacht": "Leaving – Night",
  "Heimkommen – Nacht": "Coming home – Night",
  "Sirenendauer": "Siren duration",
  "Danach wieder scharf schalten": "Re-arm afterwards",
  "Sirenen": "Sirens",
  "Alarmlicht (leuchtet rot)": "Alarm lights (light up red)",
  "Auch beim Scharf- und Unscharfschalten": "Also when arming and disarming",
  "Kritisch – klingelt auch bei Lautlos": "Critical – rings even when silent",
  "Taste „Entschärfen“ in der Nachricht": "“Disarm” button in the notification",
  "Kamerabild mitsenden": "Attach camera snapshot",
  "Hinweis in der Eingangsverzögerung": "Reminder during the entry delay",
  "Hinweis wiederholen alle": "Repeat reminder every",
  "Auch bei stillem Alarm": "Also during a silent alarm",
  "Sprachansage": "Announcement",
  "Alexa-Geräte verwenden": "Use Alexa devices",
  "Sprachausgabe (TTS)": "Text-to-speech (TTS)",
  "Lautsprecher": "Speakers",
  "Personen": "People",
  "Automatisch scharf, wenn alle weg sind": "Arm automatically when everyone has left",
  "Wartezeit vor dem Scharfschalten": "Wait before arming",
  "Automatisch unscharf, wenn jemand heimkommt": "Disarm automatically when someone comes home",
  "Beginn": "Start",
  "Ende": "End",
  "Nur wenn jemand zuhause ist (sonst Unterwegs)": "Only when someone is home (otherwise Away)",
  "Nach nächtlicher Heimkehr wieder „Nacht“ nach": "After coming home at night, back to “Night” after",
  "Sirene im Modus": "Siren in mode",
  "WhatsApp bei Alarm": "WhatsApp on alarm",
  "Entwarnung senden (z. B. wieder trocken)": "Send all-clear (e.g. dry again)",
  "Eigener Nachrichtentext (leer = Standard)": "Own message text (empty = default)",
  "Entwarnung beim Ausschalten": "All-clear when disarming",
  "Auch Schaltungen, Sabotage und falsche PINs": "Also arming changes, tampering and wrong PINs",
  "Je Batterie nur eine Meldung – bis sie gewechselt ist.": "Only one notification per battery – until it is replaced.",
  "Automationen dürfen weiterhin ohne PIN stummschalten.": "Automations can still silence without a PIN.",
  "Danach gesperrt, du bekommst sofort eine Push-Nachricht. 0 = nie.": "Locked afterwards, you get a push notification immediately. 0 = never.",
  "Mit Restzeit, bis entschärft ist. 0 = nur einmal.": "With the remaining time until disarmed. 0 = only once.",
  "Z. B. Sonos oder Google. Echo-Geräte unter „Alexa-Geräte“.": "E.g. Sonos or Google. Echo devices under “Alexa devices”.",
  "Sprechen mit der Alexa-Stimme.": "Speak with the Alexa voice.",
  "Wie lange der Alarm aktiv bleibt. 0 = bis zum Ausschalten.": "How long the alarm stays active. 0 = until disarmed.",
  "Danach läuft der Alarm still weiter. 0 = ganze Alarmdauer.": "After that the alarm continues silently. 0 = entire alarm duration.",
  "Nur bei entsperrtem Handy.": "Only with an unlocked phone.",
  "Schützt vor kurzen GPS-Aussetzern.": "Protects against short GPS dropouts.",
  "0 = bleibt unscharf.": "0 = stays disarmed.",
  "Sonst stiller Alarm – alles außer der Sirene läuft.": "Otherwise silent alarm – everything except the siren runs.",
  "Wenn die Sirene stumm bleibt (z. B. außerhalb des Zeitfensters).": "When the siren stays silent (e.g. outside the time window).",
  "Z. B. 22:00 bis 06:00.": "E.g. 22:00 to 06:00.",
  "An Empfänger mit „sofort“.": "To recipients set to “immediately”.",
  "Batterien": "Batteries",
  "Alle Batterien in Ordnung": "All batteries OK",
  "schwach": "low",
  "Warnen ab Ladestand": "Warn at charge level",
  "Sperre nach … falschen PINs": "Lock after … wrong PINs",
  "Dauer der Sperre": "Lock duration",
  "Darstellung": "Display",
  "Sirene": "Siren",
  "Keine Sirene": "No siren",
  "Nur die hier gewählten Sirenen ertönen.": "Only the sirens selected here sound.",
  "Weitere Entität, z. B. switch.aussensirene": "Other entity, e.g. switch.outdoor_siren",
  "Noch keine Sirene in Home Assistant gefunden – Entität unten eintragen.": "No siren found in Home Assistant yet – enter the entity below.",
  "PINs verwalten": "Manage PINs",
  "Noch kein PIN – jeder mit Zugriff aufs Dashboard kann die Alarmanlage bedienen. Lege am besten zuerst einen PIN für dich selbst an.": "No PIN yet – anyone with access to the dashboard can operate the alarm system. Best create a PIN for yourself first.",
  "Benutzer": "Users",
  "Gäste": "Guests",
  "Administrator": "Administrator",
  "Standardbenutzer": "User",
  "Benutzer gelöscht": "User deleted",
  "PIN gesetzt": "PIN set",
  "Kein PIN": "No PIN",
  "PIN": "PIN",
  "mind. 4 Ziffern": "at least 4 digits",
  "Zufälligen PIN erzeugen": "Generate random PIN",
  "PIN anzeigen": "Show PIN",
  "Gültig ab": "Valid from",
  "Gültig bis": "Valid until",
  "sofort": "immediately",
  "Gast-PIN hinzufügen": "Add guest PIN",
  "Noch keine Gast-PINs. Lege z. B. einen PIN für Handwerker, Babysitter oder Feriengäste an – auf Wunsch nur für einen bestimmten Zeitraum.": "No guest PINs yet. Create e.g. a PIN for tradespeople, babysitters or holiday guests – for a specific period if you like.",
  "Name, z. B. Handwerker": "Name, e.g. Tradesperson",
  "Aktiv": "Active",
  "Geplant": "Scheduled",
  "Abgelaufen": "Expired",
  "Deaktiviert": "Deactivated",
  "Unbegrenzt": "Unlimited",
  "Benutzer konnten nicht geladen werden.": "Users could not be loaded.",
  "Aktiv": "Active",
  "{n} von {m} Empfängern aktiv": "{n} of {m} recipients active",
  "Wichtige Hinweise zu WhatsApp-Benachrichtigungen": "Important notes on WhatsApp notifications",
  "TextMeBot ist ein kostenpflichtiges Angebot eines Drittanbieters – nicht von Safe Home, Home Assistant oder WhatsApp. Für den Versand ist in der Regel ein bezahltes Abo nötig. Preise und Bedingungen findest du auf der Website von TextMeBot.":
    "TextMeBot is a paid service from a third party – not from Safe Home, Home Assistant or WhatsApp. Sending usually requires a paid subscription. You can find prices and terms on the TextMeBot website.",
  "Gesendet wird über das WhatsApp-Konto, das mit deinem TextMeBot-API-Key verbunden ist.": "Messages are sent from the WhatsApp account linked to your TextMeBot API key.",
  "Es gibt keine Zustellgarantie: Nachrichten können verzögert ankommen oder ausfallen, wenn TextMeBot oder WhatsApp gestört sind. Nutze WhatsApp deshalb nur zusätzlich zu Push-Benachrichtigungen und Sirene.":
    "There is no delivery guarantee: messages can arrive late or not at all if TextMeBot or WhatsApp has problems. So use WhatsApp only in addition to push notifications and sirens.",
  "Telefonnummern und Nachrichtentexte werden zum Versand an TextMeBot übermittelt.": "Phone numbers and message texts are transmitted to TextMeBot for sending.",
  "Mit den Häkchen legst du fest, wer gerade benachrichtigt wird – z. B. zeitweise nur eine Person.": "Use the checkboxes to choose who is currently notified – e.g. only one person for a while.",
  "Zur Website von TextMeBot": "Go to the TextMeBot website",
  "Wochenplan": "Weekly schedule",
  "Wochenplan verwenden": "Use weekly schedule",
  "Zeichnen": "Draw",
  "Unscharf": "Disarmed",
  "Montag auf Di–Fr kopieren": "Copy Monday to Tue–Fri",
  "Alles leeren": "Clear all",
  "Ziehen trägt einen Balken ein, an den Rändern ziehen ändert die Zeit, den Balken ziehen verschiebt ihn. Mit „Unscharf“ löschst du Zeiten. Raster: 15 Minuten.":
    "Drag to add a bar, drag the edges to change the time, drag the bar to move it. Use “Disarmed” to erase times. Grid: 15 minutes.",
  "Zum Beginn eines Balkens wird scharf geschaltet (mit Ausgangsverzögerung), zum Ende wieder unscharf – aber nur, wenn der Wochenplan scharf geschaltet hat. Von Hand gewählte Modi bleiben unangetastet.":
    "At the start of a bar the system is armed (with exit delay), at the end disarmed again – but only if the weekly schedule armed it. Manually chosen modes are left untouched.",
  "Montag": "Monday", "Dienstag": "Tuesday", "Mittwoch": "Wednesday", "Donnerstag": "Thursday", "Freitag": "Friday", "Samstag": "Saturday", "Sonntag": "Sunday",
  "Alarm von einem Sensor auslösen": "Trigger an alarm from a sensor",
  "Löst einen echten Alarm aus – Sirenen, Licht, Ansagen, Push und WhatsApp laufen genau wie im Ernstfall. Sag vorher Mitbewohnern und WhatsApp-Empfängern Bescheid. Mit „Rückstellung“ wird alles auf den Zustand davor zurückgesetzt.":
    "Triggers a real alarm – sirens, lights, announcements, push and WhatsApp run exactly as in an emergency. Let housemates and WhatsApp recipients know beforehand. “Reset” puts everything back to the state before.",
  "Alarmanlage": "Alarm system",
  "Sensor": "Sensor",
  "Alarm auslösen": "Trigger alarm",
  "Jetzt wirklich auslösen?": "Really trigger now?",
  "Rückstellung": "Reset",
  "Ausgelöst: {name}": "Triggered: {name}",
  "Läuft wie ein echter Alarm – zum Beenden „Rückstellung“ drücken.": "Runs like a real alarm – press “Reset” to end it.",
  "Noch keine Sensoren angelegt.": "No sensors set up yet.",
  "Bitte zuerst speichern – ausgelöst wird mit den gespeicherten Einstellungen": "Please save first – the alarm uses the saved settings",
  "Smartphones (Companion App)": "Smartphones (Companion App)",
  "Smartphones auswählen": "Select smartphones",
  "Benachrichtigungen gehen an die ausgewählten Smartphones mit der Home Assistant App.": "Notifications go to the selected smartphones with the Home Assistant app.",
  "Keine Companion App gefunden – installiere die Home Assistant App auf dem Smartphone und melde dich an.": "No Companion App found – install the Home Assistant app on your smartphone and sign in.",
  "Weiterer Dienst": "Other service",
  "Entfernen": "Remove",
  "Art": "Type",
  "Türkontakt": "Door contact",
  "Fensterkontakt": "Window contact",
  "Bewegungsmelder": "Motion sensor",
  "Präsenzmelder": "Presence sensor",
  "Wassersensor": "Water sensor",
  "Kamera": "Camera",
  "Art des Sensors": "Sensor type",
  "Sprachansagen": "Announcements",
  "So klingen die Ansagen": "What the announcements sound like",
  "In der Eingangsverzögerung": "During entry delay",
  "Haushalt": "Household",
  "Bei einem stillen Alarm gibt es keine Ansage.": "There is no announcement during a silent alarm.",
  "Achtung, möglicher Einbruch!": "Attention, possible break-in!",
  "Achtung, Wasseralarm!": "Attention, water alarm!",
  "Die Bewohner werden benachrichtigt.": "The residents are being notified.",
  "Geöffnete Tür erkannt: {name}.": "Open door detected: {name}.",
  "Geöffnetes Fenster erkannt: {name}.": "Open window detected: {name}.",
  "Bewegung erkannt: {name}.": "Motion detected: {name}.",
  "Person erkannt: {name}.": "Person detected: {name}.",
  "Wasser erkannt: {name}.": "Water detected: {name}.",
  "Bewegung auf der Kamera erkannt: {name}.": "Motion detected on camera: {name}.",
  "Bitte Alarmanlage innerhalb von {delay} Sekunden ausschalten.": "Please disarm the alarm system within {delay} seconds.",
  "Achtung, Wasseralarm! Wasser erkannt: {name}. Bitte sofort prüfen.": "Attention, water alarm! Water detected: {name}. Please check immediately.",
  "Haustür": "Front door", "Küchenfenster": "Kitchen window", "Flur": "Hallway", "Wohnzimmer": "Living room", "Garten": "Garden", "Keller": "Basement",
  "Bitte Alarmanlage ausschalten – noch {n} Sekunden.": "Please disarm the alarm system – {n} seconds left.",
  "alle {s} s wiederholt": "repeated every {s} s",
  "Alexa-Geräte": "Alexa devices",
  "{names}: Alexa-Gerät – bitte nicht unter „Lautsprecher“ auswählen, sondern über die Checkbox „Alexa-Geräte verwenden“. Bis dahin spricht es trotzdem mit der Alexa-Stimme.": "{names}: Alexa device – please don't select it under “Speakers” but via the “Use Alexa devices” checkbox. Until then it still speaks with the Alexa voice.",
  "Alexa-Geräte sprechen mit ihrer eigenen Stimme.": "Alexa devices speak with their own voice.",
  "Bereiche": "Areas",
  "Bereich": "Area",
  "Hauptbereich": "Main area",
  "Teilbereiche": "Partitions",
  "{n} Sensoren": "{n} sensors",
  "1 Sensor": "1 sensor",
  "Name, z. B. Garage": "Name, e.g. Garage",
  "Teilbereich {n}": "Partition {n}",
  "Teilbereich hinzufügen": "Add partition",
  "Teilbereich löschen": "Delete partition",
  "Scharf ab": "Armed from",
  "Unscharf ab": "Disarmed from",
  "Keine Personen in Home Assistant gefunden.": "No people found in Home Assistant.",
  "Mo": "Mon", "Di": "Tue", "Mi": "Wed", "Do": "Thu", "Fr": "Fri", "Sa": "Sat", "So": "Sun",
  "Safe Home konnte nicht geladen werden.": "Safe Home could not be loaded.",
  "Status konnte nicht abgefragt werden": "Status could not be retrieved",
  "Bitte die markierten Angaben prüfen": "Please check the highlighted fields",
  "Gespeichert – Safe Home wird neu geladen": "Saved – Safe Home is reloading",
  "Speichern fehlgeschlagen": "Saving failed",
  "Bitte zuerst speichern – getestet werden die gespeicherten Einstellungen": "Please save first – the saved settings are tested",
  "Test fehlgeschlagen": "Test failed",
  "Instanz": "Instance",
  "Menü": "Menu",
  "Alarmanlage": "Alarm system",
  "Einstellungen": "Settings",
  "Ungespeicherte Änderungen verwerfen?": "Discard unsaved changes?",
  "Noch keine Alarmanlage eingerichtet": "No alarm system set up yet",
  "Füge Safe Home über die Integrationen hinzu – danach kannst du hier alles bequem einstellen.": "Add Safe Home via the integrations – afterwards you can configure everything here.",
  "Safe Home einrichten": "Set up Safe Home",
  "Nicht gespeichert:": "Not saved:",
  "Sensoren": "Sensors",
  "Ungespeicherte Änderungen": "Unsaved changes",
  "Verwerfen": "Discard",
  "Speichert …": "Saving …",
  "Speichern": "Save",
  "Personen zuhause": "People at home",
  "Die Karte ist noch nicht als Dashboard-Ressource eingetragen – dadurch kann beim Start der App „Konfigurationsfehler“ erscheinen.":
    "The card is not registered as a dashboard resource yet – this can cause “Configuration error” when the app starts.",
  "Keine Sirene ausgewählt – ein Alarm wäre vor Ort nicht hörbar.": "No siren selected – an alarm would not be audible on site.",
  "Unterwegs": "Away",
  "Nacht": "Night",
  "Zuhause": "Home",
  "Eingangsverzögerung": "Entry delay",
  "Ausgangsverzögerung": "Exit delay",
  "Entfernen": "Remove",
  "Sensor suchen": "Search sensor",
  "{n} Vorschläge hinzufügen": "Add {n} suggestions",
  "Sensor": "Sensor",
  "Zustand": "State",
  "Kein Treffer für „{q}“": "No match for “{q}”",
  "Noch keine Sensoren. Füge oben einen Sensor hinzu oder übernimm die Vorschläge.": "No sensors yet. Add a sensor above or accept the suggestions.",
  "Nicht gefunden": "Not found",
  "Nicht erreichbar": "Unavailable",
  "sofort": "immediately",
  "Scharf": "Armed",
  "überwacht": "monitored",
  "Alarm": "Alarm",
  "bis Aus": "until off",
  "Ablauf": "Sequence",
  "Verzögerungen": "Delays",
  "Benachrichtigung": "Notification",
  "Sirene (3 s)": "Siren (3 s)",
  "Alarmlicht (5 s)": "Alarm light (5 s)",
  "Ansage": "Announcement",
  "Testen": "Test",
  "Home-Zone": "Home zone",
  "Anwesenheit": "Presence detection",
  "Nachtmodus": "Night mode",
  "Alle": "All",
  "Alarme": "Alarms",
  "Schaltungen": "Mode changes",
  "Warnungen": "Warnings",
  "Keine Einträge.": "No entries.",
  "Wird abgefragt …": "Checking …",
  "Eingetragen": "Registered",
  "Wird eingetragen": "Registering",
  "Manuell nötig": "Manual step needed",
  "Fehler": "Error",
  "Dashboard-Ressource": "Dashboard resource",
  "Damit die Safe-Home-Karten beim Start der App zuverlässig erscheinen, muss die Kartendatei als Ressource eingetragen sein.":
    "For the Safe Home cards to appear reliably when the app starts, the card file must be registered as a resource.",
  "Typ: JavaScript-Modul": "Type: JavaScript module",
  "Jetzt eintragen": "Register now",
  "Adresse kopieren": "Copy URL",
  "Ressourcen öffnen": "Open resources",
  "Manuell: Einstellungen → Dashboards → ⋮ (oben rechts) → Ressourcen → „Ressource hinzufügen“, Adresse oben eintragen, Typ „JavaScript-Modul“. Ist der Menüpunkt nicht sichtbar, im Benutzerprofil den „Erweiterten Modus“ einschalten.":
    "Manually: Settings → Dashboards → ⋮ (top right) → Resources → “Add resource”, enter the URL above, type “JavaScript module”. If the menu item is not visible, enable “Advanced mode” in your user profile.",
  "Kartendatei ist in diesem Browser geladen.": "The card file is loaded in this browser.",
  "Kartendatei ist in diesem Browser nicht geladen – bitte Seite neu laden. Bleibt das so, die Adresse oben im Browser öffnen und prüfen, ob die Datei erreichbar ist.":
    "The card file is not loaded in this browser – please reload the page. If it stays that way, open the URL above in the browser and check that the file is reachable.",
  "Version": "Version",
  "Die Alarmanlage für Home Assistant – weitestgehend automatisch.": "The alarm system for Home Assistant – largely automatic.",
  "Dokumentation": "Documentation",
  "Problem melden": "Report a problem",
  "Weitere Instanz": "Add instance",
  "Überbrücken und melden – wird überwacht, sobald er geschlossen ist": "Bypass and report – monitored again as soon as it is closed",
  "Scharfschalten verhindern und melden": "Block arming and report",
  "Sensor hinzufügen": "Add sensor",
  "binary_sensor.… hinzufügen": "Add binary_sensor.…",
  "Ressource eingetragen": "Resource registered",
  "Adresse kopiert": "URL copied",
  "Heute": "Today",
  "Entitäten, durch Komma getrennt": "Entities, separated by commas",
  // Reiter
  "Übersicht": "Overview",
  "Zeiten": "Delays",
  "Automatik": "Automation",
  "Info": "Info",
  // Sensor-Zustände
  "Geschlossen": "Closed",
  "Offen": "Open",
  "Ruhe": "Clear",
  "Bewegung": "Motion",
  "Frei": "Clear",
  "Belegt": "Occupied",
  "Abwesend": "Away",
  "Anwesend": "Present",
  "Erschütterung": "Vibration",
  "Aus": "Off",
  "An": "On",
  // Formularfelder
  "Name der Alarmanlage": "Name of the alarm system",
  "PIN-Code (optional, mind. 4 Zeichen)": "PIN code (optional, min. 4 characters)",
  "Offene Sensoren beim Scharfschalten": "Open sensors when arming",
  "Benachrichtigungsdienste": "Notification services",
  "Nachtmodus nach Zeitplan": "Night mode on a schedule",
  "Z. B. mobile_app_mein_handy. Eigene Dienstnamen können eingetippt werden.": "E.g. mobile_app_my_phone. You can type in your own service names.",
  "Leer lassen für Bedienung ohne PIN.": "Leave empty to operate without a PIN.",
  "Wird scharf": "Arming",
  "ALARM": "ALARM",
  "Nicht verfügbar": "Unavailable",
  // Haushalt
  "Haushalt": "Household",
  "Trocken": "Dry", "Feucht": "Wet", "Kein Gas": "No gas", "Gas erkannt": "Gas detected", "Kein Rauch": "No smoke", "Rauch erkannt": "Smoke detected",
  "Kein CO": "No CO", "CO erkannt": "CO detected", "OK": "OK", "Problem": "Problem", "Normal": "Normal", "Kalt": "Cold", "Heiß": "Hot",
  "Läuft": "Running", "Strom": "Power", "Ausgesteckt": "Unplugged", "Eingesteckt": "Plugged in", "Batterie schwach": "Battery low",
  "Haushalt überwachen": "Monitor household",
  "Zustand, z. B. fertig": "State, e.g. finished",
  "Melden bei": "Alert on",
  "{n} Wassersensoren hinzufügen": "Add {n} water sensors",
  "Noch keine Sensoren. Füge oben z. B. deine Wassersensoren hinzu.": "No sensors yet. Add e.g. your water sensors above.",
  // Alarmdauer
  "{n} Min.": "{n} min",
  "Alarmdauer": "Alarm duration",
  "Alarm mit Sirene": "Alarm with siren",
  "Wieder scharf": "Armed again",
  "Alarm bleibt": "Alarm stays",
  // Ein Schalter je Modul
  "Home-Zone-Automatik": "Home-zone automation",
  "Nachtmodus nach Zeitplan": "Night mode on a schedule",
  "Nachtzeit": "Night time",
  "Ein- und ausgeschaltet werden beide Automatiken nur über ihren Schalter – hier oben oder als „Anwesenheit“ und „Nachtzeit“ auf den Karten, beides ist derselbe Schalter. Von Hand gewähltes Unterwegs wird von der Automatik nie überschrieben.":
    "Both automations are switched on and off only with their switch – here at the top or as “Presence detection” and “Night time” on the cards, which is the same switch. Away chosen by hand is never overridden by the automation.",
  // Android-Widget
  "Safe Home – Android-Widget im Stil der Kompakt-Karte": "Safe Home – Android widget in the style of the compact card",
  "Alarmanlage unscharf": "Alarm system disarmed",
  "Alle Sensoren scharf": "All sensors armed",
  "Nachtsensoren scharf": "Night sensors armed",
  "Bitte entschärfen": "Please disarm",
  "Einbruch erkannt": "Intrusion detected",
  "Integration prüfen": "Check the integration",
  "Stiller Alarm": "Silent alarm",
  "bis": "until",
  "Alle weg – scharf in Kürze": "Everyone left – arming shortly",
  "zuhause": "home",
  "offen": "open",
  "alles zu": "all closed",
  "„Template kopieren“ tippen.": "Tap “Copy template”.",
  "In der Companion App: Startbildschirm lange gedrückt halten → Widgets → Home Assistant → „Template“ auf den Startbildschirm ziehen.":
    "Long-press the home screen → Widgets → Home Assistant → drag “Template” onto the home screen.",
  "Das kopierte Template in das Feld „Template“ einfügen – darunter erscheint die Vorschau. Als Design „Transparent“ oder ein dunkles Design wählen, falls angeboten.":
    "Paste the copied template into the “Template” field – the preview appears below it. Choose “Transparent” or a dark theme if offered.",
  "Speichern. Ändern lässt sich das Widget später unter Einstellungen → Companion App → Widgets verwalten.": "Save. You can edit the widget later under Settings → Companion App → Manage widgets.",
  "Android-Widget (Companion App)": "Android widget (Companion App)",
  "Erzeugt ein Template-Widget im Stil der Kompakt-Karte für den Android-Startbildschirm: Zustand, Hinweis und die drei Modi – der aktive ist hervorgehoben.":
    "Creates a template widget in the style of the compact card for the Android home screen: state, hint and the three modes – the active one is highlighted.",
  "Offene Sensoren": "Open sensors",
  "Dunkelblauer Hintergrund": "Dark blue background",
  "Vorschau": "Preview",
  "Vorschau wird geladen …": "Loading preview …",
  "Die Vorschau wird von deinem Home Assistant berechnet – so sieht es auch im Widget aus. Schrift und Abstände hängen vom Startbildschirm ab.":
    "The preview is rendered by your Home Assistant – the widget shows the same. Font and spacing depend on your home screen.",
  "Template": "Template",
  "Template kopieren": "Copy template",
  "Tippen auf das Widget aktualisiert es. Für sofortige Aktualisierung im Hintergrund der Companion App den Benachrichtigungszugriff erlauben. Zum Schalten der Modi kannst du zusätzlich Button-Widgets mit den Aktionen alarm_control_panel.alarm_arm_away / alarm_arm_night / alarm_disarm anlegen.":
    "Tapping the widget refreshes it. For instant updates in the background, allow notification access for the Companion App. To switch modes, you can additionally create button widgets with the actions alarm_control_panel.alarm_arm_away / alarm_arm_night / alarm_disarm.",
  "Keine Vorschau verfügbar – teste das Template unter Entwicklerwerkzeuge → Template.": "No preview available – test the template under Developer tools → Template.",
  "Template kopiert – jetzt im Widget einfügen": "Template copied – now paste it into the widget",
  "Kopieren nicht möglich – Text ist markiert, bitte manuell kopieren": "Copying not possible – the text is selected, please copy it manually",
  // Tag/Nacht-Automatik
  "(ausgeschaltet)": "(switched off)",
  "Alle gehen": "Everyone leaves",
  "Sobald die letzte Person die Home-Zone verlässt, wird nach {s} s auf Unterwegs geschaltet – auch aus dem Nachtmodus.": "As soon as the last person leaves the home zone, Away is armed after {s} s – also from night mode.",
  "{t} Uhr – Nachtbeginn": "{t} – night starts",
  "Ist jemand zuhause, beginnt der Nachtmodus. Ist niemand zuhause, bleibt bzw. wird Unterwegs scharf – kein Nachtmodus.": "If someone is home, night mode starts. If nobody is home, Away stays or becomes armed – no night mode.",
  "Der Nachtmodus beginnt – auch wenn niemand zuhause ist.": "Night mode starts – even if nobody is home.",
  "Heimkehr in der Nacht": "Coming home at night",
  "Kommt jemand nachts heim, wird für ihn unscharf geschaltet und nach {m} Minuten wieder der Nachtmodus aktiv.": "If someone comes home at night, the system is disarmed for them and night mode is re-activated after {m} minutes.",
  "Kommt jemand nachts heim, wird unscharf geschaltet und bleibt es.": "If someone comes home at night, the system is disarmed and stays disarmed.",
  "Nachts wird für Heimkehrer nicht automatisch unscharf geschaltet.": "At night, the system is not disarmed automatically for people coming home.",
  "(Heimkehr-Automatik ausgeschaltet)": "(arrival automation switched off)",
  "{t} Uhr – Nachtende": "{t} – night ends",
  "Mit Personen zuhause wird ausgeschaltet. Ist niemand mehr da, wird nicht ausgeschaltet, sondern Unterwegs aktiviert. Unterwegs bleibt morgens immer scharf.":
    "With people at home, the system is disarmed. If nobody is there any more, it is not disarmed but switched to Away. Away always stays armed in the morning.",
  "Hinweis: Die Home-Zone-Automatik ist ausgeschaltet – Safe Home schaltet dann nur nach Zeitplan.": "Note: the home-zone automation is switched off – Safe Home then only switches on the schedule.",
  // Akustischer Alarm
  "Nur in einem Zeitfenster": "Only within a time window",
  "Von": "From",
  "Bis": "To",
  "Auch bei einem stillen Alarm (Sirene aus) wird angesagt.": "Announced during a silent alarm (siren off) too.",
  "von {a} bis {b} Uhr": "from {a} to {b}",
  "Sirene": "Siren",
  "Still": "Silent",
  "Alle an": "All on",
  // WhatsApp
  "WhatsApp": "WhatsApp",
  "nach {n} Min.": "after {n} min",
  "Name": "Name",
  "z. B. Max": "e.g. Max",
  "WhatsApp-Nummer": "WhatsApp number",
  "TextMeBot-API-Key": "TextMeBot API key",
  "Senden": "Send",
  "Die Einträge sind Beispieldaten. Bitte durch echte Nummern und deine TextMeBot-API-Keys ersetzen – an Beispieldaten wird nie gesendet.":
    "These entries are example data. Please replace them with real numbers and your TextMeBot API keys – nothing is ever sent to example data.",
  "Noch keine Empfänger.": "No recipients yet.",
  "Empfänger hinzufügen": "Add recipient",
  "Den API-Key bekommst du auf textmebot.com („Request ApiKey“) – gesendet wird vom WhatsApp-Konto, das mit dem Key verbunden ist. Nummer international angeben (z. B. +49…), für Gruppen die Gruppen-ID. Zwischen zwei Nachrichten liegen einige Sekunden Abstand, damit TextMeBot keine verwirft.":
    "You get the API key at textmebot.com (“Request ApiKey”) – messages are sent from the WhatsApp account linked to the key. Enter numbers in international format (e.g. +44…), or the group ID for groups. There are a few seconds between two messages so that TextMeBot does not drop any.",
  "WhatsApp-Empfänger": "WhatsApp recipients",
  "Platzhalter: {sensor} ausgelöster Melder, {date} Datum, {time} Uhrzeit, {mode} Modus, {name} Name der Alarmanlage.":
    "Placeholders: {sensor} triggered sensor, {date} date, {time} time, {mode} mode, {name} name of the alarm system.",
  "Geht nur an Empfänger mit „sofort“.": "Only sent to recipients set to “immediately”.",
  "leer": "empty",
  "Verhindern": "Prevent",
  "Überbrücken": "Bypass",
  "Auf Standard zurücksetzen": "Reset to default",
  "Standard: {v}": "Default: {v}",
  "Als Nächstes": "Next",
  "läuft": "running",
  "Kamerabild": "Camera image",
  "Noch kein Alarm – hier erscheint zu jedem Alarm ein Bericht: welcher Sensor zuerst, Sirene, Meldungen, wer entschärft hat.": "No alarm yet – a report appears here for every alarm: which sensor first, siren, notifications, who disarmed.",
  "Letzte Alarme": "Recent alarms",
  "Bericht zu jedem Alarm – die letzten 10 bleiben auch nach einem Neustart erhalten.": "A report for every alarm – the last 10 are kept even after a restart.",
  "Noch kein Alarm": "No alarm yet",
  "Ausgänge einzeln prüfen, einen Probelauf ohne Sirene starten oder einen echten Alarm von einem Sensor auslösen.": "Check outputs one by one, start a dry run without siren or trigger a real alarm from a sensor.",
  "Alles wie im Ernstfall – aber ohne Sirene, Meldungen mit „TEST“": "Everything as in a real alarm – but without siren, messages marked “TEST”",
  "Probelauf": "Dry run",
  "Probelauf läuft: {name}": "Dry run running: {name}",
  "Letzter Probelauf: {n} Schritt(e) fehlgeschlagen": "Last dry run: {n} step(s) failed",
  "Letzter Probelauf: alles hat geklappt": "Last dry run: everything worked",
  "Sirene bleibt aus, alle Meldungen tragen „TEST“. Endet nach 2 Minuten automatisch – oder mit „Rückstellung“.": "The siren stays off, all messages are marked “TEST”. Ends automatically after 2 minutes – or with “Reset”.",
  "verzögert": "delayed",
  "Ansagen": "Announcements",
  "Ereignis": "Event",
  "Texte": "Texts",
  "Schließen": "Close",
  "Urlaubsmodus": "Vacation mode",
  "Läuft gerade – {n} Licht(er) von Safe Home eingeschaltet.": "Running now – {n} light(s) turned on by Safe Home.",
  "{n} Rollläden": "{n} blinds",
  "Urlaub": "Vacation",
  "Lichter für die Simulation": "Lights for the simulation",
  "Licht-Simulation von": "Light simulation from",
  "Rollläden (optional)": "Blinds (optional)",
  "Hochfahren um": "Open at",
  "Runterfahren um": "Close at",
  "Werden zufällig für 10–45 Minuten ein- und ausgeschaltet.": "Turned on and off randomly for 10–45 minutes.",
  "Nur solange der Urlaubsmodus an und die Anlage scharf ist.": "Only while vacation mode is on and the system is armed.",
  "Entwarnung nach Alarm": "All-clear after alarm",
  "Sensor nicht erreichbar": "Sensor unavailable",
  "Falscher PIN": "Wrong PIN",
  "Haushalt – Entwarnung": "Household – all-clear",
  // Neuer Aufbau (1.30.0)
  "Abbrechen": "Cancel",
  "Alarm ist aus": "Alarm is off",
  "Alarm ist scharf": "Alarm is armed",
  "Alarm ohne Sirene – Nachrichten kommen trotzdem.": "Alarm without siren – messages are still sent.",
  "Alarmdauer, Sirenenzeiten, Kamera, Wochenplan": "Alarm duration, siren times, camera, weekly plan",
  "Alarme klingeln auch bei Lautlos": "Alarms ring even in silent mode",
  "Alle Fragen sind immer geöffnet. Gilt nur für dieses Gerät.": "All questions are always open. Applies to this device only.",
  "Alle Sensoren geschlossen und ruhig": "All sensors closed and quiet",
  "Alle Teilbereiche": "All partitions",
  "Alles ausklappen": "Expand everything",
  "An festen Tagen und Zeiten": "On fixed days and times",
  "An {names}": "To {names}",
  "Ansagen einschalten": "Turn on announcements",
  "Ansagen über Lautsprecher": "Announcements on speakers",
  "Ansehen": "View",
  "Auch nach dem Ausschalten von Hand": "Also after disarming by hand",
  "Auf Unterwegs – und wieder aus, wenn jemand heimkommt": "To Away – and off again when someone comes home",
  "Aus dem Haus entfernen": "Remove from the house",
  "Aus dem Teilbereich entfernen": "Remove from the partition",
  "Ausgeschaltet": "Off",
  "Ausgeschaltetes ausblenden": "Hide what is turned off",
  "Aussehen": "Appearance",
  "Bei Unterwegs und bei Nacht kannst du verschiedene Sensoren überwachen. Tippe auf einen Namen für mehr.": "Away and Night can monitor different sensors. Tap a name for more.",
  "Bereiche der Einstellungen": "Settings sections",
  "Bitte ausschalten": "Please disarm",
  "Brauchst du selten.": "Rarely needed.",
  "Das hat nicht geklappt": "That did not work",
  "Die Sirene bleibt immer stumm – unter Feinheiten ist kein Modus ausgewählt.": "The siren always stays silent – no mode is selected under Fine-tuning.",
  "Du kannst mehrere auswählen. Ist nichts gewählt, schaltest du nur von Hand.": "You can choose several. If nothing is selected, you switch by hand only.",
  "Durch welche Tür kommst du heim?": "Which door do you come home through?",
  "Durch welche Tür kommst du herein?": "Which door do you enter through?",
  "Eigene Sirene": "Own siren",
  "Eigene Sirene, Meldungen": "Own siren, messages",
  "Eigene Texte und Sensornamen": "Custom texts and sensor names",
  "Eigene Texte verwenden": "Use custom texts",
  "Eigener Name": "Custom name",
  "Ein PIN braucht mindestens einen Bereich.": "A PIN needs at least one area.",
  "Ein Sensor darf auch zum Haus und zu mehreren Teilbereichen gehören.": "A sensor may also belong to the house and to several partitions.",
  "Einbruch": "Intrusion",
  "Einstellungen einer ausgeschalteten Funktion erscheinen erst, wenn du sie einschaltest. Gilt nur für dieses Gerät.": "Settings of a feature that is off only appear once you turn it on. Applies to this device only.",
  "Endet die Uhrzeit, bleibt der Teilbereich scharf, solange das Haus noch scharf ist – und umgekehrt.": "When the time ends, the partition stays armed as long as the house is armed – and vice versa.",
  "Entwarnung im Haushalt": "All-clear in the household",
  "Entwarnung, Batterie, falscher PIN und mehr": "All-clear, battery, wrong PIN and more",
  "Erst speichern": "Save first",
  "Es ertönen dieselben Sirenen wie beim Haus.": "The same sirens as for the house sound.",
  "Es gelten die PINs aus Personen": "The PINs from People apply",
  "Es ist nichts geplant": "Nothing is planned",
  "Es sieht aus, als wäre jemand da": "It looks as if someone is home",
  "Es sieht aus, als wäre jemand da: Lichter gehen zufällig an und aus, Rollläden fahren zu festen Zeiten – solange das Haus scharf ist.": "It looks as if someone is home: lights turn on and off randomly, blinds move at fixed times – as long as the house is armed.",
  "Feinheiten": "Fine-tuning",
  "Fertig": "Done",
  "Gast": "Guest",
  "Geht automatisch mit an und aus": "Switches on and off automatically with the house",
  "Geht mit, wenn das Haus steht auf:": "Follows when the house is set to:",
  "Gilt für": "Valid for",
  "Hauptschalter für alle PINs": "Main switch for all PINs",
  "Haus": "House",
  "Hier steht nur, was dein Haus betrifft. Garage, Keller und Co. findest du unter Teilbereiche.": "Only things about your house are here. Garage, basement and the like are under Partitions.",
  "Home-Assistant-Design": "Home Assistant design",
  "Home-Assistant-Design verwenden (Beta)": "Use the Home Assistant design (beta)",
  "Ja, zum Ausschalten": "Yes, to disarm",
  "Jede Nacht": "Every night",
  "Jemand kommt heim": "Someone comes home",
  "Kein PIN gesetzt – jeder mit Zugriff aufs Dashboard kann ausschalten.": "No PIN set – anyone with access to the dashboard can disarm.",
  "Kein PIN nötig": "No PIN needed",
  "Keine Personen ausgewählt – Safe Home kann sich nicht selbst scharf schalten, wenn alle weg sind.": "No people selected – Safe Home cannot arm itself when everyone is away.",
  "Keine Sirene, nur Meldungen": "No siren, messages only",
  "Keine Sperre bei falschen PINs": "No lockout after wrong PINs",
  "Keine Tür mit Zeit zum Ausschalten – beim Heimkommen gibt es sofort Alarm.": "No door with time to disarm – coming home triggers the alarm at once.",
  "Lautlos, Batterien, eigene Texte": "Silent mode, batteries, custom texts",
  "Leere oder unveränderte Texte nutzen den Standard. Platzhalter wie {sensor} werden beim Senden ersetzt – antippen fügt sie ein. Eigene Sensornamen trägst du direkt beim Sensor ein.": "Empty or unchanged texts use the default. Placeholders like {sensor} are replaced when sending – tap to insert them. Enter custom sensor names directly at the sensor.",
  "Meldung, Sirene, Probelauf": "Message, siren, dry run",
  "Meldungen": "Messages",
  "Mit dem Haus": "With the house",
  "Mit dem Haus bei {m}": "With the house on {m}",
  "Nach Uhrzeit": "By time",
  "Name, Sensoren ohne Sirene, Löschen": "Name, sensors without siren, delete",
  "Nein": "No",
  "Noch kein Empfänger verfügbar.": "No recipient available yet.",
  "Noch kein Lautsprecher": "No speaker yet",
  "Noch kein PIN angelegt – der Teilbereich lässt sich ohne PIN schalten.": "No PIN created yet – the partition can be switched without a PIN.",
  "Noch kein Sensor": "No sensor yet",
  "Noch kein Smartphone ausgewählt – du würdest von einem Alarm unterwegs nichts erfahren.": "No phone selected yet – you would not learn about an alarm while away.",
  "Noch keine Sensoren. Füge oben einen Sensor hinzu.": "No sensors yet. Add a sensor above.",
  "Noch keiner gewählt": "None selected yet",
  "Noch keins ausgewählt": "None selected yet",
  "Nur als Ansage möglich – dafür unten die Ansagen einschalten.": "Only possible as an announcement – turn on announcements below.",
  "Nur bei diesen Sensoren läuft die Zeit zum Ausschalten. Alle anderen lösen sofort Alarm aus.": "Only these sensors give you time to disarm. All others trigger the alarm at once.",
  "Nur von Hand": "By hand only",
  "Ob ein Teilbereich einen PIN braucht, stellst du beim Teilbereich ein.": "Whether a partition needs a PIN is set in the partition.",
  "Offen: {names}": "Open: {names}",
  "PIN eingeben": "Enter PIN",
  "PIN für das Haus": "PIN for the house",
  "PIN nötig?": "PIN needed?",
  "PIN zum Ausschalten": "PIN to disarm",
  "PINs sind ausgeschaltet – jeder mit Zugriff aufs Dashboard kann schalten.": "PINs are off – anyone with access to the dashboard can switch.",
  "PINs sind ganz ausgeschaltet. Einschalten kannst du sie unter Personen.": "PINs are completely off. You can turn them on under People.",
  "PINs verwenden": "Use PINs",
  "Safe-Home-Design": "Safe Home design",
  "Schaltest du nachts von Hand aus, geht das Haus nach derselben Wartezeit wieder auf Nacht – wenn jemand zuhause ist.": "If you disarm by hand at night, the house returns to Night after the same waiting time – if someone is home.",
  "Scharf und unscharf": "Armed and disarmed",
  "Seite und alle Safe-Home-Karten übernehmen die Farben deines Home-Assistant-Designs. Gilt für alle Geräte, nach dem Speichern.": "The page and all Safe Home cards use the colours of your Home Assistant theme. Applies to all devices after saving.",
  "Sensoren ohne Sirene": "Sensors without siren",
  "Sirene stumm": "Mute siren",
  "Sperre nach {n} falschen PINs": "Lockout after {n} wrong PINs",
  "Teilbereich gelöscht – seine Sensoren gehören jetzt zum Haus": "Partition deleted – its sensors now belong to the house",
  "Teile deines Zuhauses, die du einzeln schalten kannst, zum Beispiel die Garage. Tippe einen an, um ihn einzustellen.": "Parts of your home that you can switch separately, for example the garage. Tap one to set it up.",
  "Und wieder aus, wenn jemand heimkommt": "And off again when someone comes home",
  "Verlauf": "History",
  "Von {a} bis {b} Uhr": "From {a} to {b}",
  "Von {a} bis {b} Uhr auf Nacht": "From {a} to {b} on Night",
  "Wann darf die Sirene laut sein?": "When may the siren be loud?",
  "Wann scharf?": "Armed when?",
  "Was passiert bei Alarm?": "What happens on alarm?",
  "Was passiert dann genau?": "What exactly happens then?",
  "Wasser und Haushalt": "Water and household",
  "Wasser und Haushalt ist ausgeschaltet – einschalten kannst du es unter Meldungen.": "Water and household is off – you can turn it on under Messages.",
  "Weitere Meldungen": "More messages",
  "Welche Handys?": "Which phones?",
  "Welche Sensoren?": "Which sensors?",
  "Wenn Personen weg sind": "When people are away",
  "Wenn alle gewählten Personen weg sind:": "When all selected people are away:",
  "Wenn alle weg sind": "When everyone is away",
  "Wer darf schalten, und mit welchem PIN?": "Who may switch, and with which PIN?",
  "Wer erfährt was? Gilt für das Haus und alle Teilbereiche. Blau heißt: wird benachrichtigt.": "Who gets told what? Applies to the house and all partitions. Blue means: is notified.",
  "Wessen PIN gilt hier?": "Whose PIN is valid here?",
  "WhatsApp-Nachrichten senden": "Send WhatsApp messages",
  "Wie beim Haus": "Same as the house",
  "Wie viel Zeit?": "How much time?",
  "Wirklich löschen?": "Really delete?",
  "Wortlaut von Push, WhatsApp und Ansagen.": "Wording of push, WhatsApp and announcements.",
  "Zeit, um das Haus zu verlassen, und Zeit, um beim Heimkommen auszuschalten.": "Time to leave the house, and time to disarm when coming home.",
  "Zeit, um den Teilbereich zu verlassen, und Zeit, um beim Betreten auszuschalten.": "Time to leave the partition, and time to disarm when entering.",
  "Zuletzt {t}: {c}": "Last {t}: {c}",
  "Zum Abbrechen auf Zuhause tippen": "Tap Home to cancel",
  "Zum Ausschalten": "To disarm",
  "Zum Ausschalten (Sekunden)": "To disarm (seconds)",
  "Zum Beispiel Wassersensoren. Meldet auch, wenn das Haus unscharf ist – ohne Sirene.": "For example water sensors. Alerts even when the house is disarmed – without siren.",
  "Zum Verlassen (Sekunden)": "To leave (seconds)",
  "Zur Uhrzeit wird nur scharf geschaltet, wenn von den gewählten Personen niemand da ist.": "At the set time it only arms if none of the selected people are there.",
  "Zusammen mit dem Haus": "Together with the house",
  "auch: {names}": "also: {names}",
  "1 Licht": "1 light",
  "Kommt jemand heim, wird Unterwegs automatisch ausgeschaltet – auch wenn schon jemand anderes zuhause ist.": "When someone comes home, Away is disarmed automatically – even if someone else is already home.",
  "jede Nacht von {a} bis {b} Uhr": "every night from {a} to {b}",
  "nach Wochenplan": "by weekly plan",
  "rotes Licht": "red light",
  "und": "and",
  "zum Scharfschalten": "to arm",
  "{a} bei Unterwegs, {b} bei Nacht": "{a} on Away, {b} on Night",
  "{a} zum Verlassen, {b} beim Heimkommen": "{a} to leave, {b} when coming home",
  "{a} zum Verlassen, {b} beim Hereinkommen": "{a} to leave, {b} when entering",
  "{names}: Beim Haus gibt es hier Zeit zum Ausschalten, in diesem Teilbereich sofort Alarm. Tippe den Sensor oben an, wenn du auch hier Zeit brauchst.": "{names}: The house gives you time to disarm here, this partition triggers the alarm at once. Tap the sensor above if you need time here too.",
  "{n} Lichter": "{n} lights",
  "Ändern": "Change",
  "Öffnen": "Open",
  "Wie heißt dieser Bereich?": "What is this area called?",
  "Der Name gilt überall: auf dieser Seite, in Meldungen, im Verlauf und in der App.": "The name is used everywhere: on this page, in messages, in the history and in the app.",
  "Eigener Name": "Own name",
  "z. B. Büro": "e.g. Office",
};
/** Name des Hauptbereichs: house, apartment oder ein eigener Name (aus dem Entwurf, siehe _render). */
let P_MAIN = "house";
/** „Haus“ in den eingebauten Texten durch „Wohnung“ oder den eigenen Namen des Hauptbereichs ersetzen. */
function mainAreaText(s, area, lang) {
  const n = String(area || "house").replace(/[<>&"'`{}]/g, "").trim() || "house";
  if (n === "house") return s;
  if (lang !== "de") {
    if (n === "apartment") return s.replace(/\bHouse\b/g, "Apartment").replace(/\bhouse\b/g, "apartment");
    return s.replace(/\b(?:(?:[Tt]he|[Yy]our) )?[Hh]ouse\b/g, () => n);
  }
  if (n === "apartment")
    return s
      .replace(/\bim Haus\b/g, "in der Wohnung")
      .replace(/\b([Bb]ei)m Haus\b/g, "$1 der Wohnung")
      .replace(/\bzum Haus\b/g, "zur Wohnung")
      .replace(/\bdem Haus\b/g, "der Wohnung")
      .replace(/\b([Dd])as Haus\b/g, "$1ie Wohnung")
      .replace(/\bdein Haus\b/g, "deine Wohnung")
      .replace(/\bHaus\b/g, "Wohnung");
  return s
    .replace(/\bim Haus\b/g, () => `in ${n}`)
    .replace(/\b([Bb]ei|zu)m Haus\b/g, (m, p) => `${p} ${n}`)
    .replace(/\b(?:(?:[Dd]as|dem|dein) )?Haus\b/g, () => n);
}
function PT(de, vars) {
  let s = mainAreaText(P_LANG === "de" ? de : PANEL_EN[de] ?? de, P_MAIN, P_LANG);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
  return s;
}

const PI = {
  shield: '<path d="M12 3 20 6v6c0 5-3.5 8.2-8 9.3C7.5 20.2 4 17 4 12V6z"/>',
  door: '<path d="M6 21V3h12v18"/><path d="M3 21h18"/><circle cx="14.5" cy="12" r=".6" fill="currentColor"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/>',
  motion: '<circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-6 2.5 2v4M7 12l3-4 4 1 2 3 3 1"/><path d="m11.5 15 1-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  alarm: '<path d="M6.5 18v-5.5a5.5 5.5 0 0 1 11 0V18"/><path d="M4 18h16v3H4z"/><path d="M12 2v2.2M4.4 5.4l1.5 1.5M19.6 5.4l-1.5 1.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.8 2.8L16 9.5"/>',
  warn: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.2M12 17.2v.3"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  night: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  away: '<path d="M12 3 20 6v6c0 5-3.5 8.2-8 9.3C7.5 20.2 4 17 4 12V6z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10.2 11V9.4a1.8 1.8 0 0 1 3.6 0V11"/>',
  drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9.5 2.5h5"/>',
  camera: '<path d="M3 8h3l2-2.5h8L18 8h3v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  palm: '<path d="M12 21v-9"/><path d="M12 12c-1-3-4-5-8-4 2 1 4 2 4 4"/><path d="M12 12c1-3 4-5 8-4-2 1-4 2-4 4"/><path d="M12 12c0-3-1-6-4-8 3 0 5 2 5 4"/><path d="M8 21h8"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  report: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3"/><path d="M6.5 10v4"/>',
  gauge: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="m12 14 4-3.5"/><path d="M4 19h16"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.7-8.7M16.5 6.5l2.5 2.5M14 9l2 2"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
  chat: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 10.5c.5 1.6 1.9 3 3.5 3.5l1.2-1.2 2 .8-.4 1.6c-3.4.2-7.2-3.6-7-7l1.6-.4.8 2z"/>',
};
const pi = (n, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PI[n] || ""}</svg>`;
const pesc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clone = (o) => JSON.parse(JSON.stringify(o));

// Benachrichtigungen als Tabelle: Zeilen = Ereignisse, Spalten = Kanäle (siehe routing.py)
const NOTIFY_ROWS = [
  ["alarm", "Alarm", "alarm"],
  ["entry", "Eingangsverzögerung", "timer"],
  ["state", "Scharf & unscharf", "shield"],
  ["all_clear", "Entwarnung nach Alarm", "check"],
  ["warning", "Offene Sensoren", "door"],
  ["tamper", "Sensor nicht erreichbar", "warn"],
  ["pin", "Falscher PIN", "lock"],
  ["battery", "Batterie schwach", "battery"],
  ["household", "Haushalt", "drop"],
  ["household_ok", "Haushalt – Entwarnung", "check"],
];
const NOTIFY_KINDS = {
  alarm: ["push", "whatsapp", "speech"], entry: ["speech"], state: ["push", "whatsapp"], all_clear: ["push", "whatsapp"],
  warning: ["push", "whatsapp"], tamper: ["push", "whatsapp"], pin: ["push", "whatsapp"], battery: ["push", "whatsapp"],
  household: ["push", "whatsapp", "speech"], household_ok: ["push", "whatsapp"],
};
// Daten (Listen, Texte) und aus der Tabelle abgeleitete Schalter zählen nicht als „Abweichung vom Standard“
const NOT_A_SETTING = new Set([
  "away_sensors", "night_sensors", "delayed_sensors", "zones", "sirens", "alarm_lights", "notify_services", "cameras", "tts_entity",
  "media_players", "alexa_devices", "persons", "household_sensors", "whatsapp_recipients", "pins", "code", "sensor_types", "templates",
  "sensor_names", "week_plan", "notify_matrix", "vacation_lights", "vacation_covers", "siren_excluded_sensors", "ui_theme", "pin_areas_off",
  "custom_templates", "whatsapp_message", "notify_state_changes", "tamper_notify", "notify_wrong_code", "battery_notify", "whatsapp_all_clear",
  "whatsapp_other_messages", "household_notify", "whatsapp_household", "household_resolved", "tts_household", "tts_entry_warning",
  "night_auto", "auto_mode_initial",
]);

// Farben der Bereiche (Hauptbereich blau, Teilbereiche reihum)
const ZONE_COLORS = ["#a78bfa", "#2dd4bf", "#fb923c", "#f472b6", "#facc15", "#4ade80", "#f87171", "#38bdf8"];

const TABS = [
  { id: "overview", label: "Übersicht", icon: "gauge", err: [] },
  { id: "house", label: "Haus", icon: "home", err: ["away_sensors", "night_sensors", "delayed_sensors", "base", "exit_delay_away", "entry_delay_away", "exit_delay_night", "entry_delay_night", "trigger_time", "siren_duration", "sirens", "alarm_lights", "cameras", "siren_modes", "siren_time_start", "siren_time_end", "persons", "auto_arm", "auto_arm_delay", "night_start", "night_end", "night_rearm_delay", "week_plan", "week_enabled", "vacation_start", "vacation_end", "vacation_cover_open", "vacation_cover_close"] },
  { id: "zones", label: "Teilbereiche", icon: "lock", err: ["zones"] },
  { id: "messages", label: "Meldungen", icon: "bell", err: ["notify_services", "tts_entity", "media_players", "alexa_devices", "whatsapp_recipients", "household_sensors", "battery_threshold"] },
  { id: "people", label: "Personen", icon: "person", err: ["code", "pins", "code_max_attempts", "code_lockout_minutes", "pin_areas_off"] },
];
// Nicht in der Reiterleiste: „Info“ öffnet sich über das ⓘ oben rechts
const PAGES = [...TABS.map((t) => t.id), "info"];
// Reiter bis 1.29.0 (gemerkter Reiter, Lesezeichen)
const OLD_TABS = { sensors: "house", delays: "house", automation: "house", actions: "messages", household: "messages", security: "people", log: "overview" };

// Bezeichnung der Vorlagen in der Einstellungsseite (Schlüssel siehe templates.py)
const TPL_LABELS = {
  push_alarm_title: "Alarm – Titel",
  push_alarm: "Alarm – Text",
  wa_alarm: "Alarm – WhatsApp-Nachricht",
  tts_alarm: "Alarm – Durchsage",
  push_zone_alarm_title: "Alarm im Teilbereich – Titel",
  push_zone_alarm: "Alarm im Teilbereich – Text",
  wa_reminder: "Erinnerung, wenn der Alarm nicht zurückgestellt wurde",
  tts_entry_first: "Erste Ansage",
  tts_entry_repeat: "Wiederholung",
  tts_zone_entry_first: "Teilbereich – erste Ansage",
  tts_zone_entry_repeat: "Teilbereich – Wiederholung",
  push_armed_title: "Scharf – Titel",
  push_armed: "Scharf – Text",
  push_disarmed_title: "Unscharf – Titel",
  push_disarmed: "Unscharf – Text",
  wa_all_clear: "Entwarnung per WhatsApp",
  push_bypass_title: "Sensoren überbrückt – Titel",
  push_bypass: "Sensoren überbrückt – Text",
  push_blocked_title: "Scharfschalten blockiert – Titel",
  push_blocked: "Scharfschalten blockiert – Text",
  push_tamper_title: "Sensor nicht erreichbar – Titel",
  push_tamper: "Sensor nicht erreichbar – Text",
  push_wrong_code_title: "Falscher PIN – Titel",
  push_wrong_code: "Falscher PIN – Text",
  push_lockout_title: "PIN-Sperre – Titel",
  push_lockout: "PIN-Sperre – Text",
  push_battery_title: "Batterie schwach – Titel",
  push_battery: "Batterie schwach – Text",
  wa_other: "Weitere Meldungen per WhatsApp",
  push_household_title: "Meldung – Titel",
  push_household: "Meldung – Text",
  push_household_ok_title: "Entwarnung – Titel",
  push_household_ok: "Entwarnung – Text",
  tts_household_water: "Durchsage bei Wasser",
  tts_household: "Durchsage bei anderen Meldern",
  cause_door: "Auslöser: Tür",
  cause_window: "Auslöser: Fenster",
  cause_motion: "Auslöser: Bewegung",
  cause_presence: "Auslöser: Präsenz",
  cause_water: "Auslöser: Wasser",
  cause_camera: "Auslöser: Kamera",
  speech_door: "Durchsage: Tür",
  speech_window: "Durchsage: Fenster",
  speech_motion: "Durchsage: Bewegung",
  speech_presence: "Durchsage: Präsenz",
  speech_water: "Durchsage: Wasser",
  speech_camera: "Durchsage: Kamera",
};
const PH_HELP = {
  name: "Name der Alarmanlage",
  time: "Uhrzeit",
  date: "Datum",
  sensor: "Name des Sensors (eigener Name, falls festgelegt)",
  cause: "Auslöser-Text, z. B. „Tür geöffnet: Haustür“",
  mode: "Modus, z. B. Unterwegs",
  zone: "Teilbereich",
  headline: "Einleitung, z. B. „Achtung, möglicher Einbruch!“",
  detail: "Satz zum Melder, z. B. „Geöffnete Tür erkannt: Haustür.“",
  minutes: "Minuten seit dem Alarm",
  delay: "Sekunden bis zum Alarm",
  n: "Verbleibende Sekunden bzw. Anzahl",
  icon: "Symbol des Modus",
  source: "Wer oder was geschaltet hat",
  count: "Anzahl aktiver Sensoren",
  names: "Namen der offenen Sensoren",
  action: "Aktion, bei der der PIN falsch war",
  m: "Minuten der Sperre",
  level: "Ladestand in %",
  state: "Zustand, z. B. Feucht",
  title: "Titel der Push-Meldung",
  message: "Text der Push-Meldung",
};

const SENSOR_TYPES = [
  ["door", "Türkontakt", "door"],
  ["window", "Fensterkontakt", "window"],
  ["motion", "Bewegungsmelder", "motion"],
  ["presence", "Präsenzmelder", "person"],
  ["water", "Wassersensor", "drop"],
  ["camera", "Kamera", "camera"],
];
const TYPE_BY_DC = { door: "door", garage_door: "door", opening: "door", lock: "door", window: "window", motion: "motion", vibration: "motion", moving: "motion", occupancy: "presence", presence: "presence", moisture: "water" };
const inferType = (eid, dc) => {
  const e = String(eid || "").toLowerCase();
  if (/camera|kamera|_cam_|cam_|_cam/.test(e)) return "camera";
  if (TYPE_BY_DC[dc]) return TYPE_BY_DC[dc];
  if (/fenster|window/.test(e)) return "window";
  if (/bewegung|motion|pir/.test(e)) return "motion";
  if (/praesenz|präsenz|presence|occupancy|mmwave/.test(e)) return "presence";
  if (/wasser|water|leak|moisture/.test(e)) return "water";
  return "door";
};
const SPEECH = { door: "Geöffnete Tür erkannt: {name}.", window: "Geöffnetes Fenster erkannt: {name}.", motion: "Bewegung erkannt: {name}.", presence: "Person erkannt: {name}.", water: "Wasser erkannt: {name}.", camera: "Bewegung auf der Kamera erkannt: {name}." };
const SUGGEST_CLASSES = ["door", "window", "opening", "garage_door", "motion", "occupancy", "presence", "vibration"];
const STATE_TEXT = {
  door: ["Geschlossen", "Offen"], window: ["Geschlossen", "Offen"], opening: ["Geschlossen", "Offen"],
  garage_door: ["Geschlossen", "Offen"], motion: ["Ruhe", "Bewegung"], occupancy: ["Frei", "Belegt"],
  presence: ["Abwesend", "Anwesend"], vibration: ["Ruhe", "Erschütterung"],
  moisture: ["Trocken", "Feucht"], gas: ["Kein Gas", "Gas erkannt"], smoke: ["Kein Rauch", "Rauch erkannt"],
  carbon_monoxide: ["Kein CO", "CO erkannt"], problem: ["OK", "Problem"], cold: ["Normal", "Kalt"], heat: ["Normal", "Heiß"],
  running: ["Aus", "Läuft"], power: ["Aus", "Strom"], plug: ["Ausgesteckt", "Eingesteckt"], battery: ["Normal", "Batterie schwach"],
};

const LABELS = {
  battery_enabled: "Batterien überwachen",
  battery_threshold: "Warnen ab Ladestand",
  battery_notify: "Push-Benachrichtigung",
  silence_requires_code: "PIN zum Stummschalten der Sirene",
  code_max_attempts: "Sperre nach … falschen PINs",
  code_lockout_minutes: "Dauer der Sperre",
  pins: "PINs verwalten",
  zones: "Teilbereiche",
  name: "Name der Alarmanlage",
  code: "PIN-Code (optional, mind. 4 Zeichen)",
  code_arm_required: "PIN zum Scharfschalten",
  notify_wrong_code: "Bei falschem PIN benachrichtigen",
  open_sensor_policy: "Offene Sensoren beim Scharfschalten",
  tamper_notify: "Melden, wenn ein Sensor nicht mehr erreichbar ist",
  exit_delay_away: "Verlassen – Unterwegs",
  entry_delay_away: "Heimkommen – Unterwegs",
  exit_delay_night: "Verlassen – Nacht",
  entry_delay_night: "Heimkommen – Nacht",
  trigger_time: "Alarmdauer",
  siren_duration: "Sirenendauer",
  rearm_after_trigger: "Danach wieder scharf schalten",
  sirens: "Sirenen",
  alarm_lights: "Alarmlicht (leuchtet rot)",
  notify_services: "Benachrichtigungsdienste",
  notify_state_changes: "Auch beim Scharf- und Unscharfschalten",
  critical_notifications: "Kritisch – klingelt auch bei Lautlos",
  notification_disarm_action: "Taste „Entschärfen“ in der Nachricht",
  cameras: "Kamerabild mitsenden",
  tts_enabled: "Sprachansagen",
  tts_entry_warning: "Hinweis in der Eingangsverzögerung",
  tts_entry_repeat: "Hinweis wiederholen alle",
  tts_silent_alarm: "Auch bei stillem Alarm",
  tts_household: "Sprachansage",
  alexa_enabled: "Alexa-Geräte verwenden",
  alexa_devices: "Alexa-Geräte",
  tts_entity: "Sprachausgabe (TTS)",
  media_players: "Lautsprecher",
  persons: "Personen",
  auto_arm: "Automatisch scharf, wenn alle weg sind",
  auto_arm_delay: "Wartezeit vor dem Scharfschalten",
  auto_disarm: "Automatisch unscharf, wenn jemand heimkommt",
  night_auto: "Nachtmodus nach Zeitplan",
  night_start: "Beginn",
  night_end: "Ende",
  night_only_when_home: "Nur wenn jemand zuhause ist (sonst Unterwegs)",
  night_rearm_delay: "Nach nächtlicher Heimkehr wieder „Nacht“ nach",
  night_rearm_manual: "Auch nach dem Ausschalten von Hand",
  siren_modes: "Sirene im Modus",
  siren_time_enabled: "Nur in einem Zeitfenster",
  siren_time_start: "Von",
  siren_time_end: "Bis",
  whatsapp_enabled: "WhatsApp bei Alarm",
  whatsapp_household: "WhatsApp",
  household_notify: "Push-Benachrichtigung",
  household_enabled: "Haushalt überwachen",
  household_resolved: "Entwarnung senden (z. B. wieder trocken)",
  whatsapp_message: "Eigener Nachrichtentext (leer = Standard)",
  whatsapp_all_clear: "Entwarnung beim Ausschalten",
  whatsapp_other_messages: "Auch Schaltungen, Sabotage und falsche PINs",
  whatsapp_recipients: "WhatsApp-Empfänger",
  vacation_lights: "Lichter für die Simulation",
  vacation_start: "Licht-Simulation von",
  vacation_end: "bis",
  vacation_covers: "Rollläden (optional)",
  vacation_cover_open: "Hochfahren um",
  vacation_cover_close: "Runterfahren um",
};
const HELPERS = {
  battery_threshold: "Je Batterie nur eine Meldung – bis sie gewechselt ist.",
  silence_requires_code: "Automationen dürfen weiterhin ohne PIN stummschalten.",
  code_max_attempts: "Danach gesperrt, du bekommst sofort eine Push-Nachricht. 0 = nie.",
  tts_entry_repeat: "Mit Restzeit, bis entschärft ist. 0 = nur einmal.",
  media_players: "Z. B. Sonos oder Google. Echo-Geräte unter „Alexa-Geräte“.",
  alexa_devices: "Sprechen mit der Alexa-Stimme.",
  trigger_time: "Wie lange der Alarm aktiv bleibt. 0 = bis zum Ausschalten.",
  siren_duration: "Danach läuft der Alarm still weiter. 0 = ganze Alarmdauer.",
  notify_services: "Z. B. mobile_app_mein_handy. Eigene Dienstnamen können eingetippt werden.",
  notification_disarm_action: "Nur bei entsperrtem Handy.",
  auto_arm_delay: "Schützt vor kurzen GPS-Aussetzern.",
  code: "Leer lassen für Bedienung ohne PIN.",
  night_rearm_delay: "0 = bleibt unscharf.",
  night_rearm_manual: "Schaltest du nachts von Hand aus, geht das Haus nach derselben Wartezeit wieder auf Nacht – wenn jemand zuhause ist.",
  siren_modes: "Sonst stiller Alarm – alles außer der Sirene läuft.",
  tts_silent_alarm: "Wenn die Sirene stumm bleibt (z. B. außerhalb des Zeitfensters).",
  siren_time_enabled: "Z. B. 22:00 bis 06:00.",
  whatsapp_message: "Platzhalter: {sensor} ausgelöster Melder, {date} Datum, {time} Uhrzeit, {mode} Modus, {name} Name der Alarmanlage.",
  whatsapp_other_messages: "Geht nur an Empfänger mit „sofort“.",
  whatsapp_household: "An Empfänger mit „sofort“.",
  vacation_lights: "Werden zufällig für 10–45 Minuten ein- und ausgeschaltet.",
  vacation_covers: "Nur solange der Urlaubsmodus an und die Anlage scharf ist.",
};

// Dauer-Felder: gespeichert in Sekunden, im Formular als Stunden/Minuten/Sekunden
const DURATION_KEYS = ["trigger_time", "siren_duration"];
const toDur = (sec) => {
  const t = Math.max(0, Math.round(Number(sec) || 0));
  return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
};
const fromDur = (v) =>
  v && typeof v === "object" ? (Number(v.days) || 0) * 86400 + (Number(v.hours) || 0) * 3600 + (Number(v.minutes) || 0) * 60 + (Number(v.seconds) || 0) : Number(v) || 0;
const fmtDur = (sec) => {
  const t = Math.max(0, Math.round(Number(sec) || 0));
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  const parts = [];
  if (h) parts.push(`${h} h`);
  if (m) parts.push(PT("{n} Min.", { n: m }));
  if (s || !parts.length) parts.push(`${s} s`);
  return parts.join(" ");
};
const sec = (max = 3600) => ({ number: { min: 0, max, step: 1, mode: "box", unit_of_measurement: "s" } });
const bool = { boolean: {} };
const ents = (domain, multiple = true) => ({ entity: { multiple, filter: [].concat(domain).map((d) => ({ domain: d })) } });

class SafeHomePanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._readUrl();
    this._entries = null;
    this._entryId = null;
    this._data = null;
    this._draft = null;
    this._title = "";
    this._errors = {};
    this._search = "";
    this._logFilter = "all";
    this._toast = null;
    this._forms = [];
    this._busy = false;
    this._unload = (e) => {
      if (this._dirty()) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    const langChanged = pSetLang(hass);
    if (first) this._init();
    else if (langChanged && this._data) this._render();
    else this._updateLive();
  }
  get hass() {
    return this._hass;
  }
  set narrow(v) {
    const changed = this._narrow !== v;
    this._narrow = v;
    if (changed && this._data) this._render();
  }
  set panel(v) {
    this._panel = v;
    // Karten mitladen, falls der Browser sie noch nicht kennt (exakt gleiche URL wie die Integration)
    // Exakt gleiche URL wie die Integration -> Datei wird nur einmal ausgeführt
    const url = v?.config?.card_url;
    if (url && !customElements.get("safe-home-card")) import(url).catch(() => {});
  }
  /** Zurück-Taste der App: erst PIN-Abfrage bzw. Teilbereich schließen. true = erledigt. */
  _back() {
    const dlg = this.shadowRoot.querySelector(".dlg [data-no]");
    if (dlg) dlg.click();
    else if (this._tab === "zones" && this._zoneId && this._zoneNav) this._goto("zones");
    else return false;
    return true;
  }

  set route(v) {
    this._route = v;
  }

  connectedCallback() {
    if (this._embed) {
      window.safeHomeBack = () => this._back();
      // Auf Tablets die Seitenleiste von Home Assistant ausblenden (nur in der App)
      setTimeout(() => {
        this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: true, composed: true }));
      }, 0);
    }
    window.addEventListener("beforeunload", this._unload);
  }
  disconnectedCallback() {
    window.removeEventListener("beforeunload", this._unload);
    this._wStopPreview?.();
  }
  /**
   * Seite aus der Adresse: /safe-home?page=zones&zone=z1&sec=when – sonst der zuletzt genutzte Reiter.
   * embed=1 = eingebettet in die Android-App (ohne eigene Kopfzeile).
   */
  _readUrl() {
    let q = new URLSearchParams();
    let last = "";
    try {
      q = new URLSearchParams(location.search);
      last = localStorage.getItem("safe_home_panel_tab") || "";
    } catch (e) {
      /* ignore */
    }
    this._embed = q.get("embed") === "1";
    const page = q.get("page") || (this._embed ? "" : last) || "overview";
    this._tab = OLD_TABS[page] || page;
    const zone = q.get("zone");
    if (zone) {
      this._tab = "zones";
      this._zoneId = zone;
    }
    if (q.get("sec")) this._secState = { [`${this._tab}:${zone ? `${zone}:` : ""}${q.get("sec")}`]: true };
  }

  _tabErrors(tab) {
    const keys = TABS.find((t) => t.id === tab)?.err || [];
    return Object.keys(this._errors).some((k) => keys.includes(k));
  }

  _store(key, v) {
    try {
      localStorage.setItem(key, v);
    } catch (e) {
      /* ignore */
    }
  }

  // ------------------------------------------------------------------ Daten
  async _ws(msg) {
    return this._hass.callWS(msg);
  }

  async _init() {
    this._renderShell('<div class="center"><div class="spinner"></div></div>');
    this._formReady = ensureHaForm();
    try {
      const res = await this._ws({ type: "safe_home/entries" });
      this._entries = res.entries;
      if (!this._entries.length) {
        this._renderEmpty();
        return;
      }
      let stored = null;
      try {
        stored = localStorage.getItem("safe_home_panel_entry");
      } catch (e) {
        /* ignore */
      }
      const pick = this._entries.find((e) => e.entry_id === stored) || this._entries[0];
      await this._load(pick.entry_id);
    } catch (err) {
      this._renderShell(`<div class="center err">${pi("warn")}<p>${PT("Safe Home konnte nicht geladen werden.")}<br><small>${pesc(err?.message || err)}</small></p></div>`);
    }
  }

  async _load(entryId) {
    this._entryId = entryId;
    this._store("safe_home_panel_entry", entryId);
    const data = await this._ws({ type: "safe_home/config", entry_id: entryId });
    this._data = data;
    this._draft = clone(data.options);
    this._title = data.title;
    this._errors = {};
    this._hasForm = await this._formReady;
    await this._loadResource(false);
    this._render();
  }

  async _loadResource(register) {
    try {
      this._resource = await this._ws({ type: "safe_home/resource", register });
    } catch (err) {
      this._resource = { state: "error", message: err?.message || PT("Status konnte nicht abgefragt werden"), url: "/safe_home_static/safe-home-card.js" };
    }
  }

  _dirty() {
    if (!this._data) return false;
    return JSON.stringify(this._draft) !== JSON.stringify(this._data.options) || this._title !== this._data.title;
  }

  async _save() {
    if (this._busy) return;
    this._busy = true;
    this._updateSaveBar();
    try {
      const res = await this._ws({ type: "safe_home/save_config", entry_id: this._entryId, options: this._draft, title: this._title });
      if (!res.success) {
        this._errors = res.errors || {};
        this._showToast(PT("Bitte die markierten Angaben prüfen"), "err");
        this._render();
        return;
      }
      this._errors = {};
      this._data.options = clone(res.options);
      this._draft = clone(res.options);
      this._data.title = this._title;
      this._showToast(PT("Gespeichert – Safe Home wird neu geladen"), "ok");
      setTimeout(() => this._load(this._entryId).catch(() => {}), 1500);
      this._render();
    } catch (err) {
      this._showToast(err?.message || PT("Speichern fehlgeschlagen"), "err");
    } finally {
      this._busy = false;
      this._updateSaveBar();
    }
  }

  _discard() {
    this._draft = clone(this._data.options);
    this._title = this._data.title;
    this._errors = {};
    this._render();
  }

  async _test(kind) {
    if (this._dirty()) {
      this._showToast(PT("Bitte zuerst speichern – getestet werden die gespeicherten Einstellungen"), "err");
      return;
    }
    try {
      const res = await this._ws({ type: "safe_home/test", entry_id: this._entryId, kind });
      this._showToast(res.message, "ok");
    } catch (err) {
      this._showToast(err?.message || PT("Test fehlgeschlagen"), "err");
    }
  }

  _set(key, value) {
    queueMicrotask(() => {
      if (this._data && this._lastVis !== undefined && this._visSig() !== this._lastVis) this._render();
      else this._paintSums();
    });
    if (key === "name") this._title = value || "";
    else this._draft[key] = value;
    if (key === "tts_enabled" && value)
      for (const k of ["tts_entry_warning", "tts_household", "tts_silent_alarm"]) if (this._draft[k] === undefined) this._draft[k] = true;
    if (key === "tts_enabled" && value && this._draft.tts_entry_repeat === undefined) this._draft.tts_entry_repeat = 10;
    if (key === "alexa_enabled" && value && !Array.isArray(this._draft.alexa_devices)) this._draft.alexa_devices = [];
    delete this._errors[key];
    this._updateSaveBar();
  }

  _showToast(msg, kind = "ok") {
    this._toast = { msg, kind, until: Date.now() + 3800 };
    this._paintToast();
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => {
      this._toast = null;
      this._paintToast();
    }, 3800);
  }

  _paintToast() {
    const h = this.shadowRoot.querySelector(".toast-host");
    if (!h) return;
    const t = this._toast && this._toast.until > Date.now() ? this._toast : null;
    h.innerHTML = t ? `<div class="toast ${t.kind}">${pi(t.kind === "ok" ? "check" : "warn")}${pesc(t.msg)}</div>` : "";
  }

  // ----------------------------------------------------------------- Rendern
  _renderShell(content) {
    this.shadowRoot.innerHTML = `<style>${PANEL_STYLE}</style><div class="app ${this._narrow ? "is-narrow" : ""} ${this._embed ? "is-embed" : ""}"><div class="glow"></div>${this._embed ? "" : this._headerHtml()}${content}</div>`;
    this._bindHeader();
  }

  _headerHtml() {
    const st = this._data?.entity_id ? this._hass?.states[this._data.entity_id] : null;
    const info0 = st ? STATE_PILL[st.state] || STATE_PILL.unknown : null;
    const info = info0 ? { ...info0, l: PT(info0.l) } : null;
    const select =
      this._entries && this._entries.length > 1
        ? `<select class="inst" aria-label="${PT("Instanz")}">${this._entries
            .map((e) => `<option value="${pesc(e.entry_id)}" ${e.entry_id === this._entryId ? "selected" : ""}>${pesc(e.title)}</option>`)
            .join("")}</select>`
        : "";
    return `
      <header class="top">
        ${this._narrow ? `<button class="iconbtn menu" aria-label="${PT("Menü")}">${pi("menu")}</button>` : ""}
        <img class="logo" src="${P_LOGO}" alt="">
        <div class="ttl"><h1>Safe Home</h1><span>${pesc(this._data?.title || PT("Alarmanlage"))} · ${PT("Einstellungen")}</span></div>
        ${select}
        ${info ? `<span class="pill" style="--tone:${info.c}">${pesc(info.l)}</span>` : ""}
        ${this._data ? `<button class="iconbtn info-btn ${this._tab === "info" ? "active" : ""}" data-info-btn aria-label="${PT("Info")}" title="${PT("Info")}">${pi("info")}</button>` : ""}
      </header>`;
  }

  // ------------------------------------------------------------ Abweichungen vom Standard
  _sameAsDefault(k) {
    const def = this._data?.defaults || {};
    let v = this._draft?.[k];
    let dv = def[k];
    if (k === "siren_duration" && v == null) return true;
    if (typeof dv === "string" && /^\d{2}:\d{2}(:\d{2})?$/.test(dv)) {
      v = String(v || "").slice(0, 5);
      dv = dv.slice(0, 5);
    }
    if (Array.isArray(dv)) return JSON.stringify([...(v || [])].sort()) === JSON.stringify([...dv].sort());
    return JSON.stringify(v ?? null) === JSON.stringify(dv ?? null);
  }

  _fmtDefault(k) {
    const dv = this._data?.defaults?.[k];
    if (typeof dv === "boolean") return dv ? PT("An") : PT("Aus");
    if (DURATION_KEYS.includes(k)) return Number(dv) ? fmtDur(dv) : PT("bis Aus");
    if (Array.isArray(dv)) return dv.length ? dv.map((x) => (x === "away" ? PT("Unterwegs") : x === "night" ? PT("Nacht") : x)).join(" + ") : PT("leer");
    if (typeof dv === "string" && /^\d{2}:\d{2}/.test(dv)) return dv.slice(0, 5);
    if (k === "open_sensor_policy") return dv === "block" ? PT("Verhindern") : PT("Überbrücken");
    return dv == null || dv === "" ? PT("leer") : String(dv);
  }

  /** Geänderte Felder eines Formulars mit „Zurücksetzen“. */
  _devsHtml(schema) {
    const keys = flatNames(schema || []).filter((k) => k in (this._data?.defaults || {}) && !NOT_A_SETTING.has(k) && !this._sameAsDefault(k));
    if (!keys.length) return "";
    return `<div class="devs">${keys
      .map((k) => `<button class="dev" data-reset="${k}" title="${PT("Auf Standard zurücksetzen")}"><i class="dot"></i><span>${pesc(PT(LABELS[k] || k))}</span><small>${PT("Standard: {v}", { v: pesc(this._fmtDefault(k)) })}</small>${pi("refresh")}</button>`)
      .join("")}</div>`;
  }

  _bindHeader() {
    const root = this.shadowRoot;
    root.querySelector("[data-info-btn]")?.addEventListener("click", () => {
      this._tab = this._tab === "info" ? this._lastTab || "overview" : "info";
      if (this._tab !== "info") this._lastTab = undefined;
      this._store("safe_home_panel_tab", this._tab);
      this._render();
      this.shadowRoot.querySelector(".content")?.scrollTo?.(0, 0);
    });
    root.querySelector(".menu")?.addEventListener("click", () =>
      this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }))
    );
    root.querySelector(".inst")?.addEventListener("change", async (e) => {
      if (this._dirty() && !confirm(PT("Ungespeicherte Änderungen verwerfen?"))) {
        e.target.value = this._entryId;
        return;
      }
      await this._load(e.target.value);
    });
  }

  _renderEmpty() {
    this._renderShell(`
      <div class="center empty">
        <img src="${this._draft?.ui_theme === "ha" || this.hasAttribute("data-ha") ? P_LOGO_COLOR : P_LOGO}" alt="" class="biglogo">
        <h2>${PT("Noch keine Alarmanlage eingerichtet")}</h2>
        <p>${PT("Füge Safe Home über die Integrationen hinzu – danach kannst du hier alles bequem einstellen.")}</p>
        <a class="btn primary" href="/config/integrations/dashboard/add?domain=safe_home">${pi("plus")} ${PT("Safe Home einrichten")}</a>
      </div>`);
  }

  _render() {
    if (!this._data) return;
    const tab = PAGES.includes(this._tab) ? this._tab : "overview";
    P_MAIN = this._draft?.main_area || "house";
    this._sumFns = {};
    this._lastVis = this._visSig();
    const nav = TABS.map(
      (t) => `<button class="tab ${t.id === tab ? "active" : ""}" data-tab="${t.id}">${pi(t.icon)}<span>${PT(t.label)}</span>${
        this._tabErrors(t.id) ? '<i class="dot-err"></i>' : ""
      }</button>`
    ).join("");
    this._renderShell(`
      <div class="body ${this._narrow ? "narrow" : ""}">
        <nav class="tabs" aria-label="${PT("Bereiche der Einstellungen")}">${nav}</nav>
        <main class="content" data-tab="${tab}">${this._errorsBanner()}${this._tabHtml(tab)}</main>
      </div>
      <div class="savebar"></div>
      <div class="toast-host"></div>`);
    this._applyUiTheme();
    this._bindTab(tab);
    this._paintToast();
    this.shadowRoot.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.classList.contains("tab")) this._goto(b.dataset.tab);
      })
    );
    this._updateSaveBar();
  }

  _errorsBanner() {
    const e = Object.entries(this._errors);
    if (!e.length) return "";
    return `<div class="banner err">${pi("warn")}<div><b>${PT("Nicht gespeichert:")}</b><ul>${e
      .map(([k, v]) => `<li>${pesc(LABELS[k] ? PT(LABELS[k]) : k === "base" ? PT("Sensoren") : k)}: ${pesc(v)}</li>`)
      .join("")}</ul></div></div>`;
  }

  _updateSaveBar() {
    const bar = this.shadowRoot.querySelector(".savebar");
    if (!bar) return;
    const dirty = this._dirty();
    if (this._embed) window.safeHomeDirty = dirty; // die App fragt vor dem Schließen danach
    bar.classList.toggle("show", dirty);
    bar.innerHTML = dirty
      ? `<span>${pi("warn")} ${PT("Ungespeicherte Änderungen")}</span>
         <button class="btn ghost" data-sb="discard">${PT("Verwerfen")}</button>
         <button class="btn primary" data-sb="save" ${this._busy ? "disabled" : ""}>${this._busy ? PT("Speichert …") : PT("Speichern")}</button>`
      : "";
    bar.querySelector('[data-sb="discard"]')?.addEventListener("click", () => this._discard());
    bar.querySelector('[data-sb="save"]')?.addEventListener("click", () => this._save());
  }

  _applyUiTheme() {
    let mode = this._draft?.ui_theme || this._data?.options?.ui_theme;
    // Während des Ladens das zuletzt genutzte Design verwenden (kein Aufblitzen des falschen Designs)
    try {
      if (mode) localStorage.setItem("safe_home_ui_theme", mode);
      else mode = localStorage.getItem("safe_home_ui_theme");
    } catch (e) { /* Speicher nicht verfügbar */ }
    this.toggleAttribute("data-ha", mode === "ha");
  }

  _tabHtml(tab) {
    this._collapsible = !["overview", "info"].includes(tab);
    this._secN = 0;
    switch (tab) {
      case "overview": return this._overviewHtml();
      case "house": return this._houseHtml();
      case "zones": return this._zonesHtml();
      case "messages": return this._messagesHtml();
      case "people": return this._securityHtml();
      default: return this._infoHtml();
    }
  }

  /**
   * Abschnitt. Auf den Einstellungsseiten ist er eine Frage („Wann scharf?“) mit der aktuellen Antwort darunter;
   * „Ändern“ klappt sie auf. opt.id = stabile ID, opt.sum = Funktion für die Antwort, opt.keys = Felder darin
   * (bei Fehlern automatisch offen), opt.act = Beschriftung im zugeklappten Zustand.
   */
  _section(title, sub, body, cls = "", opt = {}) {
    const coll = opt.coll ?? this._collapsible;
    if (!coll) return `<section class="box ${cls}" ${opt.anchor ? `id="${opt.anchor}"` : ""}><div class="box-h"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>${body}</section>`;
    const id = `${this._tab}:${opt.id || this._secN}`;
    this._secN++;
    const open = opt.open ?? this._secIsOpen(id, opt.keys);
    const act = opt.act || PT("Ändern");
    if (typeof opt.sum === "function") (this._sumFns || (this._sumFns = {}))[id] = opt.sum;
    return `<section class="box coll ${open ? "open" : ""} ${cls}" data-sec="${pesc(id)}" ${opt.anchor ? `id="${opt.anchor}"` : ""}>
      <button class="box-h box-tg" type="button" aria-expanded="${open}"><span class="box-tt"><h2>${title}</h2><p class="box-sum">${pesc(this._sumOf(id))}</p></span><span class="box-act" data-act="${pesc(act)}">${open ? PT("Fertig") : act}</span></button>
      <div class="box-b">${sub ? `<p class="box-desc">${sub}</p>` : ""}${body}</div></section>`;
  }

  _sumOf(id) {
    try {
      return this._sumFns?.[id]?.() || "";
    } catch (e) {
      return "";
    }
  }

  /** Antworten unter den Fragen auffrischen. */
  _paintSums() {
    this.shadowRoot.querySelectorAll(".box.coll[data-sec]").forEach((sec) => {
      const el = sec.querySelector(".box-sum");
      const txt = this._sumOf(sec.dataset.sec);
      if (el && el.textContent !== txt) el.textContent = txt;
    });
  }

  /** „Erweitert“-Bereich innerhalb eines Abschnitts. keys = Felder darin (bei Fehlern automatisch offen). */
  _adv(id, inner, keys = []) {
    if (!inner || !String(inner).trim()) return "";
    const key = `${this._tab}:${id}`;
    let open = false;
    try {
      open = !!JSON.parse(localStorage.getItem("safe_home_adv") || "{}")[key];
    } catch (e) {
      /* ignore */
    }
    if (keys.some((k) => this._errors?.[k])) open = true;
    return `<details class="adv" data-adv="${pesc(key)}" ${open ? "open" : ""}><summary>${pi("chev", "adv-chev")}<span>${PT("Erweitert")}</span></summary><div class="adv-b">${inner}</div></details>`;
  }

  _bindAdv(root) {
    root.querySelectorAll("details.adv").forEach((d) =>
      d.addEventListener("toggle", () => {
        let m = {};
        try {
          m = JSON.parse(localStorage.getItem("safe_home_adv") || "{}") || {};
        } catch (e) {
          /* ignore */
        }
        m[d.dataset.adv] = d.open;
        this._store("safe_home_adv", JSON.stringify(m));
      })
    );
  }

  /** Deaktivierte Unteroptionen ausblenden? (Info → Darstellung, Standard: an) */
  _hideOff() {
    try {
      return localStorage.getItem("safe_home_hide_off") !== "0";
    } catch (e) {
      return true;
    }
  }

  /** Alles, wovon das Ein- oder Ausblenden abhängt – ändert es sich, wird neu gezeichnet. */
  _visSig() {
    const d = this._draft || {};
    if (!this._hideOff()) return "all";
    return JSON.stringify([
      d.battery_enabled !== false, !!d.tts_enabled, !!d.alexa_enabled, d.tts_entry_warning !== false, !!d.siren_time_enabled,
      (d.notify_services || []).length > 0, !!d.whatsapp_enabled, !!d.household_enabled, d.auto_arm !== false, d.pins_enabled !== false,
      !!d.week_enabled, !!d.alexa_enabled, (d.vacation_covers || []).length > 0, this._modOn?.("auto"), this._modOn?.("night"), this._presenceOn?.(),
    ]);
  }

  _expandAll() {
    try {
      return localStorage.getItem("safe_home_expand_all") === "1";
    } catch (e) {
      return false;
    }
  }

  _secMap() {
    return this._secState || (this._secState = {});
  }

  _secIsOpen(id, keys = []) {
    if (keys.some((k) => this._errors?.[k])) return true; // Fehler sollen sichtbar sein
    const m = this._secMap();
    return id in m ? !!m[id] : this._expandAll();
  }

  _bindSections(root) {
    const set = (sec, open) => {
      const b = sec.querySelector(".box-tg");
      sec.classList.toggle("open", open);
      b.setAttribute("aria-expanded", String(open));
      const act = b.querySelector(".box-act");
      act.textContent = open ? PT("Fertig") : act.dataset.act;
      this._secMap()[sec.dataset.sec] = open;
    };
    root.querySelectorAll(".box-tg").forEach((b) =>
      b.addEventListener("click", () => {
        const sec = b.closest(".box");
        const open = !sec.classList.contains("open");
        // Immer nur eine Frage offen – außer „Alles ausklappen“ ist gewählt
        if (open && !this._expandAll()) this.shadowRoot.querySelectorAll(".box.coll.open").forEach((o) => o !== sec && set(o, false));
        set(sec, open);
        this._paintSums();
        if (open) sec.scrollIntoView({ block: "nearest" });
      })
    );
  }

  /** Zu einer Seite springen und dort eine Frage öffnen. */
  _goto(tab, sec, zone) {
    this._tab = tab || this._tab;
    this._zoneId = zone || null;
    this._zoneNav = !!zone;
    if (this._tab !== "info") this._lastTab = this._tab;
    this._store("safe_home_panel_tab", this._tab);
    this._secState = {};
    if (sec) this._secState[`${this._tab}:${zone ? `${zone}:` : ""}${sec}`] = true;
    this._render();
    const el = sec && this.shadowRoot.querySelector(`[data-sec="${CSS.escape(`${this._tab}:${zone ? `${zone}:` : ""}${sec}`)}"]`);
    if (el) el.scrollIntoView({ block: "start" });
    else this._toTop();
  }

  _toTop() {
    this.shadowRoot.querySelector(".app")?.scrollIntoView({ block: "start" });
  }

  // ------------------------------------------------------------ Bausteine
  _val(key) {
    const v = this._draft?.[key];
    return v === undefined || v === null ? this._data?.defaults?.[key] : v;
  }

  _swHtml(attr, on, label) {
    return `<button type="button" class="sw ${on ? "on" : ""}" ${attr} role="switch" aria-checked="${!!on}" aria-label="${pesc(label)}"><i></i></button>`;
  }

  _rowHtml(label, small, control) {
    return `<div class="qrow"><div><b>${label}</b>${small ? `<small>${small}</small>` : ""}</div>${control}</div>`;
  }

  /** Ein-/Aus-Zeile für eine Option. */
  _optRow(key, label, small) {
    const l = label || PT(LABELS[key] || key);
    const h = small ?? (HELPERS[key] ? PT(HELPERS[key]) : "");
    return this._rowHtml(l, h, this._swHtml(`data-opt="${key}"`, !!this._val(key), l));
  }

  /** Antippbare Auswahl. items = [[wert, text, an, symbol]] */
  _chipsHtml(attr, items) {
    return `<div class="cps">${items
      .map(([v, l, on, ic]) => `<button type="button" class="cp ${on ? "on" : ""}" ${attr}="${pesc(v)}" aria-pressed="${!!on}">${ic ? pi(ic) : ""}${pesc(l)}</button>`)
      .join("")}</div>`;
  }

  _headHtml(title, text) {
    return `<div class="pg-h"><h1>${title}</h1>${text ? `<p>${text}</p>` : ""}</div>`;
  }

  _noteHtml(text, ic = "info") {
    return `<div class="wk-note">${pi(ic)}<span>${text}</span></div>`;
  }

  _attrs() {
    return this._hass?.states?.[this._data?.entity_id]?.attributes || {};
  }

  _overviewHtml() {
    const o = this._data.options;
    const hints = [];
    if (this._resource && this._resource.state !== "ok")
      hints.push(["warn", PT("Die Karte ist noch nicht als Dashboard-Ressource eingetragen – dadurch kann beim Start der App „Konfigurationsfehler“ erscheinen."), "info"]);
    if (!(o.notify_services || []).length) hints.push(["bell", PT("Noch kein Smartphone ausgewählt – du würdest von einem Alarm unterwegs nichts erfahren."), "messages#phones"]);
    if (!(o.sirens || []).length) hints.push(["speaker", PT("Keine Sirene ausgewählt – ein Alarm wäre vor Ort nicht hörbar."), "house#alarm"]);
    if (!(o.persons || []).length) hints.push(["person", PT("Keine Personen ausgewählt – Safe Home kann sich nicht selbst scharf schalten, wenn alle weg sind."), "house#when"]);
    if (!(o.delayed_sensors || []).length && (o.away_sensors || []).length) hints.push(["timer", PT("Keine Tür mit Zeit zum Ausschalten – beim Heimkommen gibt es sofort Alarm."), "house#time"]);
    if (!o.code && !(o.pins || []).length) hints.push(["lock", PT("Kein PIN gesetzt – jeder mit Zugriff aufs Dashboard kann ausschalten."), "people"]);
    const zones = this._zones();
    return `
      <div class="st-host">${this._stateHtml()}</div>
      ${hints.length ? `<div class="hints">${hints.map(([ic, txt, go]) => `<button class="hint" data-go="${go}">${pi(ic)}<span>${txt}</span>${pi("chev", "go")}</button>`).join("")}</div>` : ""}
      ${zones.length ? `<h2 class="pg-s">${PT("Teilbereiche")}</h2><div class="zl-host">${this._zoneListHtml()}</div>` : ""}
      <h2 class="pg-s" id="sh-log">${PT("Verlauf")}</h2>
      <div class="log-host">${this._logHtml()}</div>
      <div class="rep-host">${this._reportsHtml()}</div>
      ${this._testHtml()}
      ${this._lookHtml()}`;
  }

  /** Zustand des Hauses mit den drei Modi. */
  _stateHtml() {
    const st = this._hass.states[this._data.entity_id];
    const a = st?.attributes || {};
    const state = st?.state || "unavailable";
    const cur = state === "arming" ? a.arming_target : state === "armed_away" ? "away" : state === "armed_night" ? "night" : ["pending", "triggered"].includes(state) ? a.mode : state === "disarmed" ? "home" : "";
    const label = { disarmed: PT("Zuhause"), armed_away: PT("Unterwegs"), armed_night: PT("Nacht"), arming: PT("Wird scharf"), pending: PT("Bitte ausschalten"), triggered: PT("ALARM") }[state] || PT("Nicht verfügbar");
    const sub = { disarmed: PT("Alarm ist aus"), armed_away: PT("Alarm ist scharf"), armed_night: PT("Alarm ist scharf"), arming: PT("Zum Abbrechen auf Zuhause tippen"), pending: a.trigger_cause, triggered: a.trigger_cause }[state] || "";
    const open = [...new Set([...(a.open_sensors || []), ...(a.zones || []).flatMap((z) => z.open_sensors || [])])];
    const next = a.next_event;
    return `<section class="box st-card s-${state}">
      <div class="st-t"><h1>${PT("Haus")}: ${label}</h1><span>${pesc(sub || "")}</span></div>
      <div class="st-m">${[["home", "home", "Zuhause"], ["away", "away", "Unterwegs"], ["night", "night", "Nacht"]]
        .map(([m, ic, l]) => `<button type="button" class="m-${m} ${cur === m ? "on" : ""}" data-mode="${m}" aria-pressed="${cur === m}" ${st ? "" : "disabled"}>${pi(ic)}<span>${PT(l)}</span></button>`)
        .join("")}</div>
      ${a.siren_active ? `<button type="button" class="btn danger" data-mute>${pi("speaker")} ${PT("Sirene stumm")}</button>` : ""}
      <div class="st-l">${pi("clock")}<span>${next ? pesc(next.text) : PT("Es ist nichts geplant")}</span></div>
      <div class="st-l">${pi(open.length ? "door" : "check")}<span>${open.length ? PT("Offen: {names}", { names: open.map((e) => pesc(this._name(e))).join(", ") }) : PT("Alle Sensoren geschlossen und ruhig")}</span></div>
    </section>`;
  }

  _zoneLive(id) {
    return (this._attrs().zones || []).find((z) => z.id === id) || null;
  }

  _zoneBtnHtml(z) {
    const live = this._zoneLive(z.id);
    if (!live?.entity_id) return `<span class="zb none">${PT("Erst speichern")}</span>`;
    const l = { disarmed: "Unscharf", armed_away: "Scharf", arming: "Wird scharf", pending: "Ausschalten", triggered: "ALARM" }[live.state] || "–";
    return `<button type="button" class="zb s-${live.state}" data-ztoggle="${pesc(z.id)}" aria-pressed="${live.state !== "disarmed"}">${PT(l)}</button>`;
  }

  _zoneWhen(z, long = false) {
    const m = Array.isArray(z.follow_modes) ? z.follow_modes : ["away", "night"];
    const modes = [m.includes("away") ? PT("Unterwegs") : "", m.includes("night") ? PT("Nacht") : ""].filter(Boolean).join(` ${PT("und")} `);
    const parts = [
      z.follow_enabled ? (long && modes ? PT("Mit dem Haus bei {m}", { m: modes }) : PT("Mit dem Haus")) : "",
      z.schedule_enabled ? (long ? PT("Von {a} bis {b} Uhr", { a: String(z.arm_time || "22:00").slice(0, 5), b: String(z.disarm_time || "06:00").slice(0, 5) }) : PT("Nach Uhrzeit")) : "",
      z.presence_enabled ? PT("Wenn Personen weg sind") : "",
    ].filter(Boolean);
    return parts.join(", ") || PT("Nur von Hand");
  }

  _zoneListHtml() {
    return `<div class="zl">${this._zones()
      .map((z, i) => {
        const names = (z.sensors || []).map((e) => this._name(e));
        const s = names.length > 2 ? PT("{n} Sensoren", { n: names.length }) : names.join(", ") || PT("Noch kein Sensor");
        return `<div class="zi"><button type="button" class="zi-o" data-zopen="${pesc(z.id)}"><span class="zi-ic" style="--zc:${this._zoneColor(i)}">${pi("lock")}</span><span><b>${pesc(this._zoneName(z, i))}</b><small>${pesc(s)} · ${pesc(this._zoneWhen(z))}</small></span></button>${this._zoneBtnHtml(z)}</div>`;
      })
      .join("")}</div>`;
  }

  _bindState(host) {
    host.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => {
        const st = this._hass.states[this._data.entity_id];
        const m = b.dataset.mode;
        const need = m === "home" ? !!st?.attributes?.code_format && st.state !== "disarmed" : !!st?.attributes?.code_arm_required;
        this._alarm(this._data.entity_id, m === "home" ? "alarm_disarm" : m === "away" ? "alarm_arm_away" : "alarm_arm_night", need, PT(m === "home" ? "Zuhause" : m === "away" ? "Unterwegs" : "Nacht"));
      })
    );
    host.querySelector("[data-mute]")?.addEventListener("click", async () => {
      const code = this._attrs().silence_code_required ? await this._askPin(PT("Sirene stumm")) : undefined;
      if (code === null) return;
      this._call("safe_home", "silence", { entity_id: this._data.entity_id, ...(code ? { code } : {}) });
    });
  }

  _bindZoneList(host) {
    host.querySelectorAll("[data-zopen]").forEach((b) =>
      b.addEventListener("click", () => {
        this._goto("zones", "", b.dataset.zopen);
      })
    );
    this._bindZoneToggle(host);
  }

  _bindZoneToggle(host) {
    host.querySelectorAll("[data-ztoggle]").forEach((b) =>
      b.addEventListener("click", () => {
        const z = this._zoneLive(b.dataset.ztoggle);
        if (!z) return;
        const off = z.state !== "disarmed";
        this._alarm(z.entity_id, off ? "alarm_disarm" : "alarm_arm_away", off ? z.code_required : z.code_arm_required, z.name);
      })
    );
  }

  async _call(domain, service, data) {
    try {
      await this._hass.callService(domain, service, data);
    } catch (err) {
      this._showToast(err?.message || PT("Das hat nicht geklappt"), "err");
    }
  }

  async _alarm(entity_id, service, needPin, title) {
    const code = needPin ? await this._askPin(title) : undefined;
    if (code === null) return;
    await this._call("alarm_control_panel", service, { entity_id, ...(code ? { code } : {}) });
  }

  /** PIN abfragen. null = abgebrochen. */
  _askPin(title) {
    return new Promise((done) => {
      const d = document.createElement("div");
      d.className = "dlg";
      d.innerHTML = `<form class="dlg-b" role="dialog" aria-modal="true" aria-label="${PT("PIN eingeben")}"><h2>${PT("PIN eingeben")}</h2><p>${pesc(title || "")}</p>
        <input class="fb" type="password" inputmode="numeric" autocomplete="off" aria-label="${PT("PIN")}"><div class="dlg-a"><button type="button" class="btn ghost" data-no>${PT("Abbrechen")}</button><button class="btn primary">${PT("OK")}</button></div></form>`;
      const end = (v) => {
        d.remove();
        done(v);
      };
      d.addEventListener("click", (e) => (e.target === d || e.target.closest("[data-no]")) && end(null));
      d.addEventListener("keydown", (e) => e.key === "Escape" && end(null));
      d.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        const v = d.querySelector("input").value.trim();
        if (v) end(v);
      });
      this.shadowRoot.appendChild(d);
      d.querySelector("input").focus();
    });
  }

  /** Aussehen der Seite – früher auf der Info-Seite. */
  _lookHtml() {
    const row = (attr, on, l, s) => this._rowHtml(l, s, this._swHtml(attr, on, l));
    return this._section(
      PT("Aussehen"),
      "",
      `${row("data-ui-theme", this._draft.ui_theme === "ha", PT("Home-Assistant-Design verwenden (Beta)"), PT("Seite und alle Safe-Home-Karten übernehmen die Farben deines Home-Assistant-Designs. Gilt für alle Geräte, nach dem Speichern."))}
       ${row("data-expand-all", this._expandAll(), PT("Alles ausklappen"), PT("Alle Fragen sind immer geöffnet. Gilt nur für dieses Gerät."))}
       ${row("data-hide-off", this._hideOff(), PT("Ausgeschaltetes ausblenden"), PT("Einstellungen einer ausgeschalteten Funktion erscheinen erst, wenn du sie einschaltest. Gilt nur für dieses Gerät."))}
       <p class="muted small-note">${PT("Tipp: Unter Profil → Design kannst du außerdem das Design „Safe Home“ (hell und dunkel) für ganz Home Assistant auswählen.")}</p>`,
      "",
      { coll: true, id: "look", sum: () => (this._draft.ui_theme === "ha" ? PT("Home-Assistant-Design") : PT("Safe-Home-Design")) }
    );
  }

  _bindLook(root) {
    root.querySelector("[data-ui-theme]")?.addEventListener("click", () => {
      this._set("ui_theme", this._draft.ui_theme === "ha" ? "safe_home" : "ha");
      this._render();
    });
    root.querySelector("[data-hide-off]")?.addEventListener("click", () => {
      this._store("safe_home_hide_off", this._hideOff() ? "0" : "1");
      this._render();
    });
    root.querySelector("[data-expand-all]")?.addEventListener("click", () => {
      this._store("safe_home_expand_all", this._expandAll() ? "0" : "1");
      this._secState = {};
      this._render();
    });
  }
  _mainAreaName() {
    const a = this._draft.main_area || "house";
    const de = P_LANG === "de";
    return a === "house" ? (de ? "Haus" : "House") : a === "apartment" ? (de ? "Wohnung" : "Apartment") : pesc(a);
  }

  /** Haus, Wohnung oder ein eigener Name für den Hauptbereich. */
  _mainAreaHtml() {
    const a = this._draft.main_area || "house";
    const own = this._mainOwn || !["house", "apartment"].includes(a);
    return `${this._chipsHtml("data-marea", [["house", P_LANG === "de" ? "Haus" : "House", !own && a === "house"], ["apartment", P_LANG === "de" ? "Wohnung" : "Apartment", !own && a === "apartment"], ["own", PT("Eigener Name"), own]])}
      ${own ? `<label class="fb-row"><span>${PT("Eigener Name")}</span><input class="fb" data-mareaname maxlength="30" placeholder="${PT("z. B. Büro")}" value="${["house", "apartment"].includes(a) ? "" : pesc(a)}"></label>` : ""}`;
  }

  // -------------------------------------------------------------- Alarmberichte
  _reports() {
    const live = this._hass.states[this._data.entity_id]?.attributes?.reports;
    return Array.isArray(live) ? live : Array.isArray(this._data.reports) ? this._data.reports : [];
  }

  _reportStepsHtml(steps) {
    const ic = { alarm: "alarm", area: "alarm", sensor: "door", siren_on: "speaker", siren_off: "speaker", silenced: "speaker", push: "phone", whatsapp: "chat", speech: "speaker", lights: "bulb", camera: "camera", disarm: "check" };
    return `<ol class="rep-steps">${(steps || [])
      .map((st) => {
        const k = st.k || st.kind;
        const ok = st.ok === undefined ? "" : st.ok ? "ok" : "fail";
        return `<li class="${ok} k-${k}"><time>${this._fmtTime(st.t)}</time>${pi(ic[k] || "info")}<span>${pesc(st.x || st.text || "")}</span>${ok === "fail" ? pi("warn", "st-ic") : ok === "ok" ? pi("check", "st-ic") : ""}</li>`;
      })
      .join("")}</ol>`;
  }

  _fmtTime(iso) {
    try {
      return new Date(iso).toLocaleTimeString(P_LANG === "de" ? "de-DE" : "en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch (e) {
      return "";
    }
  }

  _reportsHtml() {
    const list = this._reports();
    const open = this._repOpen;
    const body = list.length
      ? `<div class="reps">${list
          .map((r) => {
            const isOpen = open === r.id;
            const dur = r.end ? Math.max(0, Math.round((new Date(r.end) - new Date(r.start)) / 1000)) : null;
            return `<div class="rep ${r.end ? "" : "live"} ${r.test ? "test" : ""} ${isOpen ? "open" : ""}">
              <button class="rep-h" data-rep="${pesc(r.id)}" aria-expanded="${isOpen}">
                <span class="rep-ic">${pi(r.test ? "play" : "alarm")}</span>
                <span class="rep-t"><b>${r.test ? `<i class="tag">TEST</i>` : ""}${pesc((r.areas || []).join(" + "))}</b><small>${pesc(r.cause || "")}</small></span>
                <span class="rep-m"><time>${this._fmt(r.start)}</time><small>${r.end ? `${fmtDur(dur)} · ${pesc(r.ended_by || "")}` : PT("läuft")}</small></span>
                ${pi("chev", "rep-chev")}
              </button>
              ${isOpen ? `<div class="rep-b">${r.image ? `<a href="${pesc(r.image)}" target="_blank" rel="noopener"><img class="rep-img" src="${pesc(r.image)}" alt="${PT("Kamerabild")}" loading="lazy"></a>` : ""}${this._reportStepsHtml(r.steps)}</div>` : ""}
            </div>`;
          })
          .join("")}</div>`
      : `<div class="emptybox">${pi("report")}<p>${PT("Noch kein Alarm – hier erscheint zu jedem Alarm ein Bericht: welcher Sensor zuerst, Sirene, Meldungen, wer entschärft hat.")}</p></div>`;
    return this._section(PT("Letzte Alarme"), PT("Bericht zu jedem Alarm – die letzten 10 bleiben auch nach einem Neustart erhalten."), body, "", { coll: true, id: "reports", open: list.some((r) => !r.end) || undefined, act: PT("Ansehen"), sum: () => (list.length ? PT("Zuletzt {t}: {c}", { t: this._fmt(list[0].start), c: list[0].cause || "" }) : PT("Noch kein Alarm")) });
  }

  _bindReports() {
    this.shadowRoot.querySelectorAll("[data-rep]").forEach((b) =>
      b.addEventListener("click", () => {
        this._repOpen = this._repOpen === b.dataset.rep ? null : b.dataset.rep;
        this._redrawReports();
      })
    );
  }

  _redrawReports() {
    const host = this.shadowRoot.querySelector(".rep-host");
    if (!host) return;
    const n = this._secN;
    host.innerHTML = this._reportsHtml();
    this._secN = n;
    this._bindSections(host);
    this._bindReports();
  }

  _testHtml() {
    const tests = [
      ["notify", "bell", PT("Benachrichtigung")],
      ["siren", "speaker", PT("Sirene (3 s)")],
      ["lights", "bulb", PT("Alarmlicht (5 s)")],
      ["tts", "speaker", PT("Ansage")],
      ["whatsapp", "chat", PT("WhatsApp")],
    ];
    return this._section(
      PT("Testen"),
      PT("Ausgänge einzeln prüfen, einen Probelauf ohne Sirene starten oder einen echten Alarm von einem Sensor auslösen."),
      `<div class="tests">${tests.map(([k, ic, l]) => `<button class="btn soft" data-test="${k}">${pi(ic)} ${l}</button>`).join("")}</div><div class="drill-host">${this._drillHtml()}</div>`,
      "",
      { coll: true, id: "test", act: PT("Öffnen"), sum: () => PT("Meldung, Sirene, Probelauf") }
    );
  }

  // --------------------------------------------------------------- Sensoren
  _sensorRows() {
    const d = this._draft;
    const ids = [...new Set([...(d.away_sensors || []), ...(d.night_sensors || []), ...(d.delayed_sensors || []), ...this._zones().flatMap((z) => z.sensors || [])])];
    return ids;
  }

  // ------------------------------------------------------------- Smartphones (Companion App)
  _phones() {
    const list = Array.isArray(this._data.mobile_apps)
      ? this._data.mobile_apps
      : (this._data.notify_services || [])
          .filter((sv) => sv.startsWith("mobile_app_"))
          .map((sv) => ({ service: sv, name: sv.slice(11).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), model: "", os: "" }));
    return list;
  }

  _phonesHtml() {
    const sel = (this._draft.notify_services || []).map((x) => String(x).replace(/^notify\./, ""));
    const phones = this._phones();
    const known = new Set(phones.map((p) => p.service));
    const other = sel.filter((x) => !known.has(x));
    const byId = Object.fromEntries(phones.map((p) => [p.service, p]));
    const chips = sel.length
      ? sel
          .map((x) => `<span class="np-chip ${known.has(x) ? "" : "other"}">${pi(known.has(x) ? "phone" : "bell")}${pesc(byId[x]?.name || x)}<button class="np-x" data-np-del="${pesc(x)}" aria-label="${PT("Entfernen")}">×</button></span>`)
          .join("")
      : `<span class="np-ph">${PT("Smartphones auswählen")}</span>`;
    const items = phones.length
      ? phones
          .map((p) => {
            const on = sel.includes(p.service);
            return `<button class="np-item ${on ? "on" : ""}" data-np-item="${pesc(p.service)}" role="option" aria-selected="${on}">
              <span class="np-ic">${pi("phone")}</span><span class="np-t"><b>${pesc(p.name)}</b><small>${pesc([p.model, p.os].filter(Boolean).join(" · ") || "notify." + p.service)}</small></span>
              <span class="np-check">${on ? pi("check") : ""}</span></button>`;
          })
          .join("")
      : `<div class="np-empty">${pi("phone")} ${PT("Keine Companion App gefunden – installiere die Home Assistant App auf dem Smartphone und melde dich an.")}</div>`;
    const err = this._errors.notify_services ? `<em class="fb-err">${pesc(this._errors.notify_services)}</em>` : "";
    return `<div class="np ${this._npOpen ? "open" : ""}">
      <span class="np-label">${PT("Smartphones (Companion App)")}</span>
      <div class="np-box"><div class="np-field" data-np-toggle role="button" tabindex="0" aria-expanded="${!!this._npOpen}"><span class="np-chips">${chips}</span><span class="np-chev">${pi("chev")}</span></div>
      ${this._npOpen ? `<div class="np-menu" role="listbox">${items}${other.length ? `<div class="np-other">${PT("Weiterer Dienst")}: ${other.map((o) => pesc(o)).join(", ")}</div>` : ""}</div>` : ""}</div>
      <small class="np-help">${PT("Benachrichtigungen gehen an die ausgewählten Smartphones mit der Home Assistant App.")}</small>${err}
    </div>`;
  }

  _bindPhones() {
    const host = this.shadowRoot.querySelector(".np-host");
    if (!host) return;
    const redraw = () => {
      host.innerHTML = this._phonesHtml();
      this._bindPhones();
    };
    const toggle = () => {
      this._npOpen = !this._npOpen;
      redraw();
    };
    const field = host.querySelector("[data-np-toggle]");
    field?.addEventListener("click", (e) => {
      if (e.target.closest("[data-np-del]")) return;
      toggle();
    });
    field?.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle()));
    host.querySelectorAll("[data-np-item]").forEach((b) =>
      b.addEventListener("click", () => {
        const set = new Set((this._draft.notify_services || []).map((x) => String(x).replace(/^notify\./, "")));
        const added = !set.has(b.dataset.npItem);
        added ? set.add(b.dataset.npItem) : set.delete(b.dataset.npItem);
        this._set("notify_services", [...set]);
        this._nmPhone(b.dataset.npItem, added);
        redraw();
        this._redrawMatrix();
      })
    );
    host.querySelectorAll("[data-np-del]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        this._set("notify_services", (this._draft.notify_services || []).filter((x) => String(x).replace(/^notify\./, "") !== b.dataset.npDel));
        this._nmPhone(b.dataset.npDel, false);
        redraw();
        this._redrawMatrix();
      })
    );
    if (!this._npOutside) {
      this._npOutside = (e) => {
        if (!this._npOpen) return;
        if (!e.composedPath().some((el) => el.classList?.contains("np-host") || el.dataset?.npItem || el.dataset?.npDel !== undefined)) {
          this._npOpen = false;
          const h = this.shadowRoot.querySelector(".np-host");
          if (h) {
            h.innerHTML = this._phonesHtml();
            this._bindPhones();
          }
        }
      };
      this.shadowRoot.addEventListener("click", this._npOutside);
    }
  }

  // ------------------------------------------------------------- Alarm von einem Sensor auslösen
  _drillSensors(kind) {
    const d = this._draft;
    if (kind === "household") return [{ label: PT("Haushalt"), items: this._hhItems().map((i) => i.entity) }];
    const main = [...new Set([...(d.away_sensors || []), ...(d.night_sensors || [])])];
    return [{ label: PT("Haus"), items: main }, ...this._zones().map((z, i) => ({ label: this._zoneName(z, i), items: z.sensors || [] }))].filter((g) => g.items.length);
  }

  _drillHtml() {
    const kind = this._drillKind || "alarm";
    const info = this._data.drill || { active: false };
    const groups = this._drillSensors(kind);
    const all = groups.flatMap((g) => g.items);
    if (!all.includes(this._drillEntity)) this._drillEntity = all[0] || "";
    const hhOff = kind === "household" && !this._draft.household_enabled;
    const select = all.length
      ? `<select class="fb" data-dsel aria-label="${PT("Sensor")}">${groups
          .map((g) => `<optgroup label="${pesc(g.label)}">${g.items.map((e) => `<option value="${pesc(e)}" ${e === this._drillEntity ? "selected" : ""}>${pesc(this._name(e))}</option>`).join("")}</optgroup>`)
          .join("")}</select>`
      : `<div class="muted">${PT("Noch keine Sensoren angelegt.")}</div>`;
    const armed = this._drillArmed;
    const probe = this._probeHtml(info);
    return `${probe}<div class="drill ${info.active && !info.dry ? "active" : ""}">
      <div class="drill-h">${pi("alarm")}<div><b>${PT("Alarm von einem Sensor auslösen")}</b><small>${PT("Löst einen echten Alarm aus – Sirenen, Licht, Ansagen, Push und WhatsApp laufen genau wie im Ernstfall. Sag vorher Mitbewohnern und WhatsApp-Empfängern Bescheid. Mit „Rückstellung“ wird alles auf den Zustand davor zurückgesetzt.")}</small></div></div>
      <div class="drill-row">
        <div class="seg2" role="tablist">
          <button class="${kind === "alarm" ? "on" : ""}" data-dk="alarm" role="tab" aria-selected="${kind === "alarm"}">${pi("shield")} ${PT("Alarmanlage")}</button>
          <button class="${kind === "household" ? "on" : ""}" data-dk="household" role="tab" aria-selected="${kind === "household"}">${pi("drop")} ${PT("Haushalt")}</button>
        </div>
        <div class="drill-sel">${select}</div>
        <button class="btn soft" data-probe ${!all.length || hhOff || info.active ? "disabled" : ""} title="${PT("Alles wie im Ernstfall – aber ohne Sirene, Meldungen mit „TEST“")}">${pi("play")} ${PT("Probelauf")}</button>
        <button class="btn danger ${armed ? "confirm" : ""}" data-drill ${!all.length || hhOff || info.active ? "disabled" : ""}>${pi("alarm")} ${armed ? PT("Jetzt wirklich auslösen?") : PT("Alarm auslösen")}</button>
        <button class="btn ghost" data-drill-reset ${info.active ? "" : "disabled"}>${pi("refresh")} ${PT("Rückstellung")}</button>
      </div>
      ${hhOff ? `<div class="drill-note">${pi("warn")} ${PT("Wasser und Haushalt ist ausgeschaltet – einschalten kannst du es unter Meldungen.")}</div>` : ""}
      ${info.active && !info.dry ? `<div class="drill-live">${pi("alarm")}<span><b>${PT("Ausgelöst: {name}", { name: pesc(info.name || this._name(info.entity)) })}</b><small>${PT("Läuft wie ein echter Alarm – zum Beenden „Rückstellung“ drücken.")}</small></span></div>` : ""}
    </div>`;
  }

  /** Probelauf: läuft durch wie ein echter Alarm, nur ohne Sirene – danach siehst du jeden Schritt mit ✓ oder ✗. */
  _probeHtml(info) {
    const rep = this._reports().find((r) => r.test);
    const running = !!(info.active && info.dry && (!rep || !rep.end));
    const steps = rep?.steps || info.steps || [];
    if (!running && !rep) return "";
    const fails = steps.filter((st) => st.ok === false).length;
    return `<div class="probe ${running ? "live" : fails ? "warn" : "ok"}">
      <div class="probe-h">${pi(running ? "play" : fails ? "warn" : "check")}<div><b>${running ? PT("Probelauf läuft: {name}", { name: pesc(info.name || "") }) : fails ? PT("Letzter Probelauf: {n} Schritt(e) fehlgeschlagen", { n: fails }) : PT("Letzter Probelauf: alles hat geklappt")}</b>
      <small>${running ? PT("Sirene bleibt aus, alle Meldungen tragen „TEST“. Endet nach 2 Minuten automatisch – oder mit „Rückstellung“.") : this._fmt(rep.start)}</small></div></div>
      ${steps.length ? this._reportStepsHtml(steps) : ""}
    </div>`;
  }

  _redrawDrill() {
    const host = this.shadowRoot.querySelector(".drill-host");
    if (!host) return;
    host.innerHTML = this._drillHtml();
    this._bindDrill();
  }

  _bindDrill() {
    const host = this.shadowRoot.querySelector(".drill-host");
    if (!host) return;
    host.querySelectorAll("[data-dk]").forEach((b) =>
      b.addEventListener("click", () => {
        this._drillKind = b.dataset.dk;
        this._drillArmed = false;
        this._redrawDrill();
      })
    );
    host.querySelector("[data-dsel]")?.addEventListener("change", (e) => {
      this._drillEntity = e.target.value;
      this._drillArmed = false;
      this._redrawDrill();
    });
    host.querySelector("[data-drill]")?.addEventListener("click", async (e) => {
      if (this._dirty()) {
        this._showToast(PT("Bitte zuerst speichern – ausgelöst wird mit den gespeicherten Einstellungen"), "err");
        return;
      }
      if (!this._drillArmed) {
        this._drillArmed = true;
        this._redrawDrill();
        clearTimeout(this._drillT);
        this._drillT = setTimeout(() => {
          this._drillArmed = false;
          this._redrawDrill();
        }, 5000);
        return;
      }
      clearTimeout(this._drillT);
      this._drillArmed = false;
      e.currentTarget.disabled = true;
      try {
        const res = await this._ws({ type: "safe_home/drill", entry_id: this._entryId, entity_id: this._drillEntity });
        this._data.drill = res.drill;
        this._showToast(res.message, res.drill?.active ? "ok" : "err");
      } catch (err) {
        this._showToast(err?.message || String(err), "err");
      }
      this._redrawDrill();
    });
    host.querySelector("[data-probe]")?.addEventListener("click", async (e) => {
      if (this._dirty()) {
        this._showToast(PT("Bitte zuerst speichern – ausgelöst wird mit den gespeicherten Einstellungen"), "err");
        return;
      }
      e.currentTarget.disabled = true;
      try {
        const res = await this._ws({ type: "safe_home/drill", entry_id: this._entryId, entity_id: this._drillEntity, dry: true });
        this._data.drill = res.drill;
        this._data.probe = res.probe || this._data.probe;
        this._showToast(res.message, res.drill?.active ? "ok" : "err");
      } catch (err) {
        this._showToast(err?.message || String(err), "err");
      }
      this._redrawDrill();
    });
    host.querySelector("[data-drill-reset]")?.addEventListener("click", async (e) => {
      e.currentTarget.disabled = true;
      try {
        const res = await this._ws({ type: "safe_home/drill", entry_id: this._entryId, reset: true });
        this._data.drill = res.drill;
        this._data.probe = res.probe || this._data.probe;
        this._showToast(res.message, "ok");
      } catch (err) {
        this._showToast(err?.message || String(err), "err");
      }
      this._redrawDrill();
    });
  }

  async _refreshDrill() {
    try {
      const d = await this._ws({ type: "safe_home/config", entry_id: this._entryId });
      const was = JSON.stringify([this._data.drill || {}, this._data.probe || null]);
      this._data.drill = d.drill || { active: false };
      this._data.probe = d.probe || null;
      this._data.reports = d.reports || this._data.reports;
      if (JSON.stringify([this._data.drill, this._data.probe]) !== was) this._redrawDrill();
    } catch (err) {
      /* nicht kritisch */
    }
  }

  // ------------------------------------------------------------- Art der Sensoren
  _type(eid) {
    const t = (this._draft.sensor_types || {})[eid];
    return SENSOR_TYPES.some((x) => x[0] === t) ? t : inferType(eid, this._hass.states[eid]?.attributes?.device_class);
  }

  _typeIcon(eid) {
    return (SENSOR_TYPES.find((x) => x[0] === this._type(eid)) || SENSOR_TYPES[0])[2];
  }

  _typeSelect(eid) {
    const cur = this._type(eid);
    return `<select class="fb s-type" data-stype="${pesc(eid)}" aria-label="${PT("Art des Sensors")}">${SENSOR_TYPES.map(
      ([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${PT(l)}</option>`
    ).join("")}</select>`;
  }

  _bindTypes(root) {
    root.querySelectorAll("[data-stype]").forEach((sel) =>
      sel.addEventListener("change", () => {
        this._set("sensor_types", { ...(this._draft.sensor_types || {}), [sel.dataset.stype]: sel.value });
        this._render();
      })
    );
  }

  _isAlexa(eid) {
    const e = this._hass.entities?.[eid];
    if (e) return e.platform === "alexa_media";
    const a = this._hass.states[eid]?.attributes || {};
    return "last_called" in a || "last_called_summary" in a;
  }

  _ttsHintHtml() {
    const d = this._draft;
    if (!d.tts_enabled) return "";
    const wrong = (d.media_players || []).filter((e) => this._isAlexa(e));
    if (!wrong.length) return "";
    return `<div class="wa-note">${pi("warn")}<span>${PT("{names}: Alexa-Gerät – bitte nicht unter „Lautsprecher“ auswählen, sondern über die Checkbox „Alexa-Geräte verwenden“. Bis dahin spricht es trotzdem mit der Alexa-Stimme.", { names: wrong.map((e) => pesc(this._name(e))).join(", ") })}</span></div>`;
  }

  _refreshTtsHint() {
    const el = this.shadowRoot.querySelector(".tts-hint");
    if (el) el.innerHTML = this._ttsHintHtml();
    const prev = this.shadowRoot.querySelector(".tts-prev");
    if (prev && this._draft.tts_enabled) prev.outerHTML = this._ttsPreviewHtml();
  }

  _ttsPreviewHtml() {
    const sample = { door: "Haustür", window: "Küchenfenster", motion: "Flur", presence: "Wohnzimmer", water: "Keller", camera: "Garten" };
    const used = {};
    for (const e of this._monitored()) if (!used[this._type(e)]) used[this._type(e)] = this._name(e);
    const tail = PT("Die Bewohner werden benachrichtigt.");
    const lines = SENSOR_TYPES.map(([t, label, ic]) => {
      const name = used[t] || PT(sample[t]);
      const head = t === "water" ? PT("Achtung, Wasseralarm!") : PT("Achtung, möglicher Einbruch!");
      return `<li>${pi(ic)}<span><small>${PT(label)}</small>„${pesc(`${head} ${PT(SPEECH[t], { name })} ${tail}`)}“</span></li>`;
    });
    const d = this._draft;
    if (d.tts_entry_warning !== false) {
      const delay = Number(d.entry_delay_away ?? 30);
      const rep = Number(d.tts_entry_repeat ?? 10);
      const next = rep > 0 && delay - rep >= 3 ? ` → „${pesc(PT("Bitte Alarmanlage ausschalten – noch {n} Sekunden.", { n: delay - Math.max(5, rep) }))}“ (${PT("alle {s} s wiederholt", { s: Math.max(5, rep) })})` : "";
      lines.push(`<li>${pi("timer")}<span><small>${PT("In der Eingangsverzögerung")}</small>„${pesc(PT("Bitte Alarmanlage innerhalb von {delay} Sekunden ausschalten.", { delay }))}“${next}</span></li>`);
    }
    if (d.tts_household !== false && d.household_enabled)
      lines.push(`<li>${pi("drop")}<span><small>${PT("Haushalt")}</small>„${pesc(PT("Achtung, Wasseralarm! Wasser erkannt: {name}. Bitte sofort prüfen.", { name: PT("Keller") }))}“</span></li>`);
    const alexaNote = d.alexa_enabled && (d.alexa_devices || []).length ? ` ${PT("Alexa-Geräte sprechen mit ihrer eigenen Stimme.")}` : "";
    return `<div class="tts-prev"><b>${pi("speaker")} ${PT("So klingen die Ansagen")}</b><ul>${lines.join("")}</ul><small class="muted">${d.tts_silent_alarm === false ? PT("Bei einem stillen Alarm gibt es keine Ansage.") : PT("Auch bei einem stillen Alarm (Sirene aus) wird angesagt.")}${alexaNote}</small></div>`;
  }

  // ------------------------------------------------------------- Teilbereiche
  _zones() {
    return Array.isArray(this._draft.zones) ? this._draft.zones : [];
  }

  _inMain(eid) {
    const d = this._draft;
    return (d.away_sensors || []).includes(eid) || (d.night_sensors || []).includes(eid);
  }

  _zoneColor(i) {
    return ZONE_COLORS[i % ZONE_COLORS.length];
  }

  /** Sensor einem Teilbereich zuordnen oder daraus entfernen. */
  _toggleArea(eid, area) {
    const zs = clone(this._zones());
    const z = zs.find((x) => x.id === area);
    if (!z) return;
    if ((z.sensors || []).includes(eid)) {
      z.sensors = z.sensors.filter((e) => e !== eid);
      z.delayed_sensors = (z.delayed_sensors || []).filter((e) => e !== eid);
    } else z.sensors = [...(z.sensors || []), eid];
    this._setZones(zs);
    // Beim Einstellen nicht aus der Liste verschwinden lassen
    this._seen = [...new Set([...(this._seen || []), eid])];
    delete this._errors.base;
  }

  _zoneName(z, i) {
    return (z.name || "").trim() || PT("Teilbereich {n}", { n: i + 1 });
  }

  _setZones(list) {
    this._set("zones", clone(list));
  }

  // ------------------------------------------------------------- Haus
  /** Zeile für einen Sensor: Name, wo er noch dazugehört, Schalter. Ein Tipp auf den Namen zeigt Art, Namen und Entfernen. */
  _sensorRowHtml(eid, also, controls, area) {
    const open = this._senOpen === eid;
    const st = this._hass.states[eid];
    const bad = !st || ["unavailable", "unknown"].includes(st.state);
    return `<div class="sen ${open ? "open" : ""}"><div class="sen-m">
        <button type="button" class="sen-n" data-senopen="${pesc(eid)}" aria-expanded="${open}">${pi(this._typeIcon(eid))}<span><b>${pesc(this._name(eid))}</b>${also ? `<small>${also}</small>` : ""}${bad || st.state === "on" ? `<small class="${bad ? "bad" : "warn"}" data-live="${pesc(eid)}">${this._stateChip(eid)}</small>` : ""}</span></button>${controls}</div>
      ${open ? `<div class="sen-d">
        <label><span>${PT("Art")}</span>${this._typeSelect(eid)}</label>
        <label><span>${PT("Eigener Name")}</span><input class="fb" data-alias="${pesc(eid)}" maxlength="60" value="${pesc((this._draft.sensor_names || {})[eid] || "")}" placeholder="${pesc(this._rawName(eid))}"></label>
        <small class="muted">${pesc(eid)}${this._area(eid) ? ` · ${pesc(this._area(eid))}` : ""}</small>
        <button type="button" class="btn ghost sm" data-del="${pesc(eid)}" data-delarea="${area}">${pi("trash")} ${area === "house" ? PT("Aus dem Haus entfernen") : PT("Aus dem Teilbereich entfernen")}</button>
      </div>` : ""}</div>`;
  }

  _alsoIn(eid, notId) {
    const l = [notId !== "house" && this._inMain(eid) ? PT("Haus") : "", ...this._zones().map((z, i) => (z.id !== notId && (z.sensors || []).includes(eid) ? this._zoneName(z, i) : ""))].filter(Boolean);
    return l.length ? pesc(PT("auch: {names}", { names: l.join(", ") })) : "";
  }

  _houseSensors() {
    const d = this._draft;
    return [...new Set([...(d.away_sensors || []), ...(d.night_sensors || [])])];
  }

  _addSensorHtml(sugg) {
    return `<div class="toolbar"><div class="addhost"></div>${sugg.length ? `<button type="button" class="btn soft" data-suggest>${pi("spark")} ${PT("{n} Vorschläge hinzufügen", { n: sugg.length })}</button>` : ""}</div>`;
  }

  _namesSum(list, none) {
    return !list.length ? none : list.length <= 2 ? list.map((e) => this._name(e)).join(", ") : PT("{n} Sensoren", { n: list.length });
  }

  _houseHtml() {
    const d = this._draft;
    const ids = this._houseSensors();
    const q = this._search.toLowerCase();
    const shown = ids.filter((e) => !q || e.includes(q) || this._name(e).toLowerCase().includes(q));
    const hm = (v) => String(v || "").slice(0, 5);
    const auto = this._modOn("auto");
    const night = this._modOn("night");
    const hide = this._hideOff();
    const persons = d.persons || [];
    const modes = Array.isArray(d.siren_modes) ? d.siren_modes : ["away", "night"];
    const delayed = d.delayed_sensors || [];
    const t = (v) => (Number(v) ? `${Number(v)} s` : PT("sofort"));
    const sens = `${this._addSensorHtml(this._suggestions())}
      ${ids.length > 8 ? `<label class="search">${pi("search")}<input type="search" placeholder="${PT("Sensor suchen")}" value="${pesc(this._search)}"></label>` : ""}
      ${ids.length ? `<div class="sen-h"><span>${PT("Unterwegs")}</span><span>${PT("Nacht")}</span></div>${shown
        .map((e) =>
          this._sensorRowHtml(
            e,
            this._alsoIn(e, "house"),
            ["away_sensors", "night_sensors"].map((k, i) => this._swHtml(`data-sw="${k}" data-eid="${pesc(e)}"`, (d[k] || []).includes(e), `${this._name(e)}: ${PT(i ? "Nacht" : "Unterwegs")}`)).join(""),
            "house"
          )
        )
        .join("") || `<div class="muted pad">${PT("Kein Treffer für „{q}“", { q: pesc(this._search) })}</div>`}` : `<div class="emptybox">${pi("door")}<p>${PT("Noch keine Sensoren. Füge oben einen Sensor hinzu oder übernimm die Vorschläge.")}</p></div>`}`;
    const when = `${this._modSwitchHtml("auto")}
      ${auto || !hide ? `<div class="sub"><div class="formhost" data-form="presence"></div>${this._adv("presence", `${this._optRow("auto_arm")}${d.auto_arm !== false || !hide ? `<div class="formhost" data-form="presence_adv"></div>` : ""}${this._optRow("auto_disarm")}`, ["auto_arm", "auto_arm_delay"])}</div>` : ""}
      ${this._weekRules() ? `<div class="wk-off">${pi("timer")}<span>${PT("Pausiert – der Wochenplan legt fest, wann „Nacht“ scharf ist.")}</span></div>` : ""}
      ${this._modSwitchHtml("night")}
      ${night || !hide ? `<div class="sub"><div class="formhost" data-form="night"></div>${this._adv("night", `${this._optRow("night_only_when_home")}<div class="formhost" data-form="night_adv"></div>${this._optRow("night_rearm_manual")}`, ["night_rearm_delay"])}</div>` : ""}
      <details class="explain" ${this._explainOpen ? "open" : ""}><summary>${pi("info")}<b>${PT("Was passiert dann genau?")}</b>${pi("chev", "wa-chev")}</summary><div class="rules">${this._rulesHtml()}</div></details>`;
    return `
      ${this._headHtml(PT("Haus"), PT("Hier steht nur, was dein Haus betrifft. Garage, Keller und Co. findest du unter Teilbereiche."))}
      ${this._section(PT("Welche Sensoren?"), PT("Bei Unterwegs und bei Nacht kannst du verschiedene Sensoren überwachen. Tippe auf einen Namen für mehr."), sens, "", {
        id: "sensors",
        keys: ["away_sensors", "night_sensors", "base"],
        sum: () => {
          const dd = this._draft;
          const n = this._houseSensors().length;
          return n ? `${n === 1 ? PT("1 Sensor") : PT("{n} Sensoren", { n })} · ${PT("{a} bei Unterwegs, {b} bei Nacht", { a: (dd.away_sensors || []).length, b: (dd.night_sensors || []).length })}` : PT("Noch keine Sensoren");
        },
      })}
      ${this._section(PT("Wann scharf?"), "", when, "", {
        id: "when",
        keys: ["persons", "auto_arm", "auto_arm_delay", "night_start", "night_end", "night_rearm_delay"],
        sum: () => {
          const dd = this._draft;
          return [this._modOn("auto") ? PT("Wenn alle weg sind") : "", this._weekRules() ? PT("nach Wochenplan") : this._modOn("night") ? PT("jede Nacht von {a} bis {b} Uhr", { a: hm(dd.night_start), b: hm(dd.night_end) }) : ""].filter(Boolean).join(` ${PT("und")} `) || PT("Nur von Hand");
        },
      })}
      ${this._section(
        PT("Wie viel Zeit?"),
        PT("Zeit, um das Haus zu verlassen, und Zeit, um beim Heimkommen auszuschalten."),
        `${this._delayTableHtml()}<h3 class="sub-h">${pi("door")} ${PT("Durch welche Tür kommst du heim?")}</h3>
         ${ids.length ? this._chipsHtml("data-delayed", ids.map((e) => [e, this._name(e), delayed.includes(e), this._typeIcon(e)])) : ""}
         <p class="muted small-note">${PT("Nur bei diesen Sensoren läuft die Zeit zum Ausschalten. Alle anderen lösen sofort Alarm aus.")}</p>`,
        "",
        {
          id: "time",
          keys: ["exit_delay_away", "entry_delay_away", "exit_delay_night", "entry_delay_night", "delayed_sensors"],
          sum: () => PT("{a} zum Verlassen, {b} beim Heimkommen", { a: t(this._draft.exit_delay_away), b: t(this._draft.entry_delay_away) }),
        }
      )}
      ${this._section(PT("Was passiert bei Alarm?"), "", `<div class="formhost" data-form="lights"></div>${this._sirenSummaryHtml()}`, "", {
        id: "alarm",
        keys: ["sirens", "alarm_lights"],
        sum: () => [(this._draft.sirens || []).length ? PT("Sirene") : "", (this._draft.alarm_lights || []).length ? PT("rotes Licht") : "", PT("Meldungen")].filter(Boolean).join(", "),
      })}
      ${this._section(
        PT("Urlaub"),
        PT("Es sieht aus, als wäre jemand da: Lichter gehen zufällig an und aus, Rollläden fahren zu festen Zeiten – solange das Haus scharf ist."),
        `${this._modSwitchHtml("vacation")}<div class="formhost" data-form="vacation"></div>${
          this._data?.vacation?.active ? `<div class="allgood">${pi("palm")} ${PT("Läuft gerade – {n} Licht(er) von Safe Home eingeschaltet.", { n: (this._data.vacation.lights_on || []).length })}</div>` : ""
        }`,
        "",
        {
          id: "vacation",
          keys: ["vacation_start", "vacation_end", "vacation_cover_open", "vacation_cover_close"],
          sum: () => {
            const l = (this._draft.vacation_lights || []).length;
            const c = (this._draft.vacation_covers || []).length;
            return [this._modOn("vacation") ? PT("Eingeschaltet") : PT("Ausgeschaltet"), l ? (l === 1 ? PT("1 Licht") : PT("{n} Lichter", { n: l })) : "", c ? PT("{n} Rollläden", { n: c }) : ""].filter(Boolean).join(" · ");
          },
        }
      )}
      ${this._section(PT("Wie heißt dieser Bereich?"), PT("Der Name gilt überall: auf dieser Seite, in Meldungen, im Verlauf und in der App."), this._mainAreaHtml(), "", {
        id: "name",
        keys: ["main_area"],
        sum: () => this._mainAreaName(),
      })}
      ${this._section(
        PT("Feinheiten"),
        PT("Brauchst du selten."),
        `<label class="fb-row"><span>${PT("Name der Alarmanlage")}</span><input class="fb" data-mainname maxlength="60" value="${pesc(this._title || "")}"></label>
         <div class="formhost" data-form="sensor_behaviour"></div>
         <h3 class="sub-h">${pi("timer")} ${PT("Dauer")}</h3><div class="formhost" data-form="alarm_time"></div>${this._optRow("rearm_after_trigger")}
         <h3 class="sub-h">${pi("speaker")} ${PT("Wann darf die Sirene laut sein?")}</h3>
         ${this._chipsHtml("data-smode", [["away", PT("Unterwegs"), modes.includes("away"), "away"], ["night", PT("Nacht"), modes.includes("night"), "night"]])}
         ${this._optRow("siren_time_enabled")}<div class="formhost" data-form="siren_adv"></div>
         ${this._mutedHtml(ids)}
         <h3 class="sub-h">${pi("camera")} ${PT("Kamera")}</h3><div class="formhost" data-form="cameras"></div>
         <h3 class="sub-h">${pi("clock")} ${PT("Wochenplan")}</h3><div class="wk-host">${this._weekHtml()}</div>
         ${this._adv("timeline", `<div class="tl-host">${this._timelineHtml()}</div>`)}`,
        "",
        {
          id: "fine",
          keys: ["trigger_time", "siren_duration", "siren_time_start", "siren_time_end", "siren_modes", "week_plan", "week_enabled", "cameras", "name"],
          sum: () => PT("Alarmdauer, Sirenenzeiten, Kamera, Wochenplan"),
        }
      )}`;
  }

  /** Sensoren, bei denen die Sirene stumm bleibt. */
  _mutedHtml(ids) {
    if (!ids.length) return "";
    const ex = this._draft.siren_excluded_sensors || [];
    return `<h3 class="sub-h">${pi("close")} ${PT("Sensoren ohne Sirene")}</h3>${this._chipsHtml("data-muted", ids.map((e) => [e, this._name(e), ex.includes(e), this._typeIcon(e)]))}
      <p class="muted small-note">${PT("Alarm ohne Sirene – Nachrichten kommen trotzdem.")}</p>`;
  }

  // ------------------------------------------------------------- Teilbereiche
  _zonesHtml() {
    const id = this._zoneId;
    const i = this._zones().findIndex((z) => z.id === id);
    if (i >= 0) return this._zoneHtml(this._zones()[i], i);
    this._zoneId = null;
    return `${this._headHtml(PT("Teilbereiche"), PT("Teile deines Zuhauses, die du einzeln schalten kannst, zum Beispiel die Garage. Tippe einen an, um ihn einzustellen."))}
      ${this._errors.zones ? this._noteHtml(pesc(this._errors.zones), "warn") : ""}
      <div class="zl-host">${this._zoneListHtml()}</div>
      <button type="button" class="zadd2" data-zadd>${pi("plus")}<span>${PT("Teilbereich hinzufügen")}</span></button>`;
  }

  _zoneHtml(z, i) {
    const name = this._zoneName(z, i);
    const sens = z.sensors || [];
    const del = z.delayed_sensors || [];
    const all = [...new Set([...sens, ...this._sensorRows(), ...(this._seen || [])])].sort((a, b) => this._name(a).localeCompare(this._name(b)));
    const persons = Object.keys(this._hass.states).filter((e) => e.startsWith("person."));
    const zdays = Array.isArray(z.days) ? z.days : [0, 1, 2, 3, 4, 5, 6];
    const fm = Array.isArray(z.follow_modes) ? z.follow_modes : ["away", "night"];
    const hhmm = (v, dv) => String(v || dv).slice(0, 5);
    const fresh = this._zNew === z.id || !(z.name || "").trim();
    const sec = (id, title, sub, body, sum, opt = {}) => this._section(title, sub, body, "", { id: `${z.id}:${id}`, sum, ...opt });
    const cur = () => this._zones().find((x) => x.id === z.id) || z;
    const check = (key, l, s) => `<button type="button" class="ck ${z[key] ? "on" : ""}" role="checkbox" aria-checked="${!!z[key]}" data-zsw="${key}"><i>${z[key] ? pi("tick") : ""}</i><span><b>${l}</b><small>${s}</small></span></button>`;
    const when = `<p class="box-desc">${PT("Du kannst mehrere auswählen. Ist nichts gewählt, schaltest du nur von Hand.")}</p>
      ${check("follow_enabled", PT("Zusammen mit dem Haus"), PT("Geht automatisch mit an und aus"))}
      ${z.follow_enabled ? `<div class="sub"><small>${PT("Geht mit, wenn das Haus steht auf:")}</small>${this._chipsHtml("data-zfollow", [["away", PT("Unterwegs"), fm.includes("away"), "away"], ["night", PT("Nacht"), fm.includes("night"), "night"]])}</div>` : ""}
      ${check("schedule_enabled", PT("Nach Uhrzeit"), PT("An festen Tagen und Zeiten"))}
      ${z.schedule_enabled ? `<div class="sub"><div class="area-grid"><label>${PT("Scharf ab")}<input class="fb" type="time" data-zf="arm_time" value="${hhmm(z.arm_time, "22:00")}"></label><label>${PT("Unscharf ab")}<input class="fb" type="time" data-zf="disarm_time" value="${hhmm(z.disarm_time, "06:00")}"></label></div>
        ${this._chipsHtml("data-zday", ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((l, k) => [k, PT(l), zdays.includes(k)]))}</div>` : ""}
      ${check("presence_enabled", PT("Wenn Personen weg sind"), PT("Und wieder aus, wenn jemand heimkommt"))}
      ${z.presence_enabled ? `<div class="sub"><small>${PT("Wenn alle gewählten Personen weg sind:")}</small>${persons.length ? this._chipsHtml("data-zperson", persons.map((p) => [p, this._name(p), (z.persons || []).includes(p), "person"])) : `<span class="muted">${PT("Keine Personen in Home Assistant gefunden.")}</span>`}</div>` : ""}
      ${z.schedule_enabled && z.presence_enabled ? this._noteHtml(PT("Zur Uhrzeit wird nur scharf geschaltet, wenn von den gewählten Personen niemand da ist.")) : ""}
      ${z.schedule_enabled && z.follow_enabled ? this._noteHtml(PT("Endet die Uhrzeit, bleibt der Teilbereich scharf, solange das Haus noch scharf ist – und umgekehrt.")) : ""}`;
    // Tür ist im Haus verzögert, hier aber sofort scharf: beim Heimkommen gäbe es ohne Vorwarnung Alarm
    const clash = sens.filter((e) => (this._draft.delayed_sensors || []).includes(e) && !del.includes(e));
    const pinOn = this._draft.pins_enabled !== false;
    const offList = this._draft.pin_areas_off || [];
    const pins = this._pinList().filter((p) => p.code);
    return `<button type="button" class="back" data-zback>${pi("chev")}<span>${PT("Alle Teilbereiche")}</span></button>
      <div class="zh">${fresh ? `<input class="fb zname" data-zf="name" maxlength="40" value="${pesc(z.name || "")}" placeholder="${PT("Name, z. B. Garage")}" aria-label="${PT("Name")}">` : `<h1>${pesc(name)}</h1>`}<span class="zb-host">${this._zoneBtnHtml(z)}</span></div>
      ${this._errors.zones ? this._noteHtml(pesc(this._errors.zones), "warn") : ""}
      ${sec(
        "sensors", PT("Welche Sensoren?"), PT("Ein Sensor darf auch zum Haus und zu mehreren Teilbereichen gehören."),
        `${this._addSensorHtml([])}${all.length ? all.map((e) => this._sensorRowHtml(e, this._alsoIn(e, z.id), this._swHtml(`data-zsens="${pesc(e)}"`, sens.includes(e), this._name(e)), "zone")).join("") : `<div class="emptybox">${pi("door")}<p>${PT("Noch keine Sensoren. Füge oben einen Sensor hinzu.")}</p></div>`}`,
        () => this._namesSum(cur().sensors || [], PT("Noch keiner gewählt"))
      )}
      ${sec("when", PT("Wann scharf?"), "", when, () => this._zoneWhen(cur(), true))}
      ${sec(
        "time", PT("Wie viel Zeit?"), PT("Zeit, um den Teilbereich zu verlassen, und Zeit, um beim Betreten auszuschalten."),
        `<div class="area-grid"><label>${PT("Zum Verlassen (Sekunden)")}<input class="fb" type="number" inputmode="numeric" min="0" max="3600" data-zf="exit_delay" value="${pesc(z.exit_delay ?? 30)}"></label><label>${PT("Zum Ausschalten (Sekunden)")}<input class="fb" type="number" inputmode="numeric" min="0" max="3600" data-zf="entry_delay" value="${pesc(z.entry_delay ?? 15)}"></label></div>
         ${sens.length ? `<h3 class="sub-h">${pi("door")} ${PT("Durch welche Tür kommst du herein?")}</h3>${this._chipsHtml("data-zdelay2", sens.map((e) => [e, this._name(e), del.includes(e), this._typeIcon(e)]))}
         <p class="muted small-note">${PT("Nur bei diesen Sensoren läuft die Zeit zum Ausschalten. Alle anderen lösen sofort Alarm aus.")}</p>` : ""}
         ${clash.length ? this._noteHtml(PT("{names}: Beim Haus gibt es hier Zeit zum Ausschalten, in diesem Teilbereich sofort Alarm. Tippe den Sensor oben an, wenn du auch hier Zeit brauchst.", { names: clash.map((e) => pesc(this._name(e))).join(", ") }), "warn") : ""}`,
        () => PT("{a} zum Verlassen, {b} beim Hereinkommen", { a: `${Number(cur().exit_delay ?? 30)} s`, b: `${Number(cur().entry_delay ?? 15)} s` })
      )}
      ${sec("alarm", PT("Was passiert bei Alarm?"), "", this._zoneSirenHtml(z), () => ({ own: PT("Eigene Sirene, Meldungen"), off: PT("Keine Sirene, nur Meldungen") })[cur().siren_mode] || PT("Wie beim Haus"))}
      ${sec(
        "pin", PT("PIN nötig?"), "",
        pinOn
          ? `${this._rowHtml(PT("PIN zum Ausschalten"), PT("Es gelten die PINs aus Personen"), this._swHtml(`data-parea="${pesc(z.id)}"`, !offList.includes(z.id), PT("PIN zum Ausschalten")))}
             ${offList.includes(z.id) ? "" : pins.length ? `<h3 class="sub-h">${pi("person")} ${PT("Wessen PIN gilt hier?")}</h3>${this._chipsHtml("data-zpin", pins.map((p) => [p.id, p.name || PT("Gast"), this._pinCovers(p, z.id), "person"]))}` : this._noteHtml(PT("Noch kein PIN angelegt – der Teilbereich lässt sich ohne PIN schalten."), "warn")}`
          : this._noteHtml(PT("PINs sind ganz ausgeschaltet. Einschalten kannst du sie unter Personen.")),
        () => (this._draft.pins_enabled === false || (this._draft.pin_areas_off || []).includes(z.id) || !this._pinList().some((p) => p.code && this._pinCovers(p, z.id)) ? PT("Nein") : PT("Ja, zum Ausschalten"))
      )}
      ${sec(
        "fine", PT("Feinheiten"), "",
        `<label class="fb-row"><span>${PT("Name")}</span><input class="fb" data-zf="name" maxlength="40" value="${pesc(z.name || "")}"></label>${this._mutedHtml(sens)}
         <button type="button" class="btn ghost del" data-zdel="${pesc(z.id)}">${pi("trash")} ${this._zDel === z.id ? PT("Wirklich löschen?") : PT("Teilbereich löschen")}</button>`,
        () => PT("Name, Sensoren ohne Sirene, Löschen")
      )}`;
  }

  _batteryListHtml() {
    const a = this._hass?.states?.[this._data?.entity_id]?.attributes || {};
    const low = Array.isArray(a.battery_low) ? a.battery_low : [];
    if (this._draft.battery_enabled === false) return "";
    if (!low.length) return `<div class="allgood bat-ok">${pi("check")} ${PT("Alle Batterien in Ordnung")}</div>`;
    return `<div class="bat-list">${low
      .map((b) => `<span class="chip bat">${pi("battery")}${pesc(this._name(b.entity))}<em>${b.level != null ? `${b.level} %` : PT("schwach")}</em></span>`)
      .join("")}</div>`;
  }

  _zoneSirenHtml(z) {
    const mode = ["own", "off"].includes(z.siren_mode) ? z.siren_mode : "shared";
    const sel = z.sirens || [];
    const cands = [...new Set([...Object.keys(this._hass.states).filter((e) => e.startsWith("siren.")), ...(this._draft.sirens || []), ...sel])];
    const note = { shared: "Es ertönen dieselben Sirenen wie beim Haus.", own: "Nur die hier gewählten Sirenen ertönen.", off: "Alarm ohne Sirene – Nachrichten kommen trotzdem." }[mode];
    return `<b>${PT("Sirene")}</b>${this._chipsHtml("data-zsmode", [["shared", PT("Wie beim Haus"), mode === "shared"], ["own", PT("Eigene Sirene"), mode === "own"], ["off", PT("Keine Sirene"), mode === "off"]])}
      <p class="muted small-note">${PT(note)}</p>
      ${mode === "own" ? `<div class="sub">${cands.length ? this._chipsHtml("data-zsiren", cands.map((e) => [e, this._name(e), sel.includes(e), "speaker"])) : `<span class="muted">${PT("Noch keine Sirene in Home Assistant gefunden – Entität unten eintragen.")}</span>`}
        <input class="fb zs-add" list="zs-ents" placeholder="${PT("Weitere Entität, z. B. switch.aussensirene")}">
        <datalist id="zs-ents">${Object.keys(this._hass.states).filter((e) => /^(siren|switch|input_boolean|script)\./.test(e)).map((e) => `<option value="${pesc(e)}">${pesc(this._name(e))}</option>`).join("")}</datalist></div>` : ""}`;
  }

  _bindZones(root) {
    const upd = (fn) => {
      const list = clone(this._zones());
      const z = list.find((x) => x.id === this._zoneId);
      if (!z) return;
      fn(z);
      this._setZones(list);
    };
    const on = (sel, fn) =>
      root.querySelectorAll(sel).forEach((b) =>
        b.addEventListener("click", () => {
          fn(b);
          this._render();
        })
      );
    const toggle = (z, key, v, def = []) => {
      const set = new Set(Array.isArray(z[key]) ? z[key] : def);
      set.has(v) ? set.delete(v) : set.add(v);
      z[key] = [...set];
    };
    root.querySelector("[data-zadd]")?.addEventListener("click", () => {
      const list = clone(this._zones());
      const used = new Set([...list, ...(this._data.options.zones || [])].map((z) => z.id)); // auch eben gelöschte, noch nicht gespeicherte
      let n = 1;
      while (used.has(`z${n}`)) n++;
      const id = `z${n}`;
      list.push({ id, name: "", sensors: [], delayed_sensors: [], exit_delay: 30, entry_delay: 15, follow_enabled: false, follow_modes: ["away", "night"], schedule_enabled: false, arm_time: "22:00:00", disarm_time: "06:00:00", days: [0, 1, 2, 3, 4, 5, 6], presence_enabled: false, persons: [], siren_mode: "shared", sirens: [] });
      this._setZones(list);
      this._zNew = id;
      this._goto("zones", "sensors", id);
      this._toTop();
      this.shadowRoot.querySelector(".zname")?.focus();
    });
    if (!this._zoneId) return;
    root.querySelector("[data-zback]")?.addEventListener("click", () => this._goto("zones"));
    root.querySelectorAll("[data-zf]").forEach((inp) => {
      const f = inp.dataset.zf;
      if (f === "name") inp.addEventListener("input", () => upd((z) => (z.name = inp.value)));
      inp.addEventListener("change", () => {
        upd((z) => {
          if (f === "name") z.name = inp.value.trim();
          else if (f === "arm_time" || f === "disarm_time") z[f] = inp.value ? `${inp.value.slice(0, 5)}:00` : z[f];
          else z[f] = Math.max(0, Math.min(3600, Math.round(Number(inp.value) || 0)));
        });
        this._paintSums();
      });
    });
    on("[data-zsens]", (b) => this._toggleArea(b.dataset.zsens, this._zoneId));
    on("[data-zsw]", (b) => upd((z) => (z[b.dataset.zsw] = !z[b.dataset.zsw])));
    on("[data-zfollow]", (b) => upd((z) => toggle(z, "follow_modes", b.dataset.zfollow, ["away", "night"])));
    on("[data-zday]", (b) => upd((z) => (toggle(z, "days", Number(b.dataset.zday), [0, 1, 2, 3, 4, 5, 6]), z.days.sort())));
    on("[data-zperson]", (b) => upd((z) => toggle(z, "persons", b.dataset.zperson)));
    on("[data-zdelay2]", (b) => upd((z) => toggle(z, "delayed_sensors", b.dataset.zdelay2)));
    on("[data-zsmode]", (b) => upd((z) => (z.siren_mode = b.dataset.zsmode)));
    on("[data-zsiren]", (b) => upd((z) => toggle(z, "sirens", b.dataset.zsiren)));
    on("[data-zpin]", (b) => this._togglePinArea(b.dataset.zpin, this._zoneId));
    root.querySelector(".zs-add")?.addEventListener("change", (ev) => {
      const e = ev.target.value.trim();
      if (!/^[a-z_]+\.[a-z0-9_]+$/.test(e)) return;
      upd((z) => (z.sirens = [...new Set([...(z.sirens || []), e])]));
      this._render();
    });
    root.querySelector("[data-zdel]")?.addEventListener("click", (ev) => {
      if (this._zDel !== this._zoneId) {
        this._zDel = this._zoneId;
        ev.currentTarget.lastChild.textContent = ` ${PT("Wirklich löschen?")}`;
        return;
      }
      this._zDel = null;
      const list = clone(this._zones());
      const [gone] = list.splice(list.findIndex((z) => z.id === this._zoneId), 1);
      this._setZones(list);
      // Sensoren ohne weiteren Bereich gehören wieder zum Haus
      const orphans = (gone?.sensors || []).filter((e) => !this._inMain(e) && !list.some((z) => (z.sensors || []).includes(e)));
      for (const e of orphans) this._toMain(e, (gone.delayed_sensors || []).includes(e));
      if (orphans.length) this._showToast(PT("Teilbereich gelöscht – seine Sensoren gehören jetzt zum Haus"), "ok");
      this._goto("zones");
    });
  }

  _toMain(eid, delayed) {
    const d = this._draft;
    const dc = this._hass.states[eid]?.attributes?.device_class;
    if (!(d.away_sensors || []).includes(eid)) d.away_sensors = [...(d.away_sensors || []), eid];
    if (["door", "window", "opening", "garage_door"].includes(dc) && !(d.night_sensors || []).includes(eid)) d.night_sensors = [...(d.night_sensors || []), eid];
    if (delayed && !(d.delayed_sensors || []).includes(eid)) d.delayed_sensors = [...(d.delayed_sensors || []), eid];
  }

  _suggestions() {
    const have = new Set(this._sensorRows());
    return Object.keys(this._hass.states)
      .filter((e) => e.startsWith("binary_sensor.") && !have.has(e))
      .filter((e) => SUGGEST_CLASSES.includes(this._hass.states[e].attributes.device_class));
  }

  _stateChip(eid) {
    const s = this._hass.states[eid];
    if (!s) return `<span class="st off">${PT("Nicht gefunden")}</span>`;
    if (s.state === "unavailable" || s.state === "unknown") return `<span class="st off">${PT("Nicht erreichbar")}</span>`;
    const txt = STATE_TEXT[s.attributes.device_class] || ["Aus", "An"];
    return s.state === "on" ? `<span class="st on">${PT(txt[1])}</span>` : `<span class="st ok">${PT(txt[0])}</span>`;
  }

  _toggleSensor(key, eid) {
    const list = new Set(this._draft[key] || []);
    if (list.has(eid)) list.delete(eid);
    else list.add(eid);
    this._draft[key] = [...list];
    if (key !== "delayed_sensors" && list.has(eid) === false) {
      // nicht mehr überwacht -> Verzögerung entfernen
      const mon = new Set([...(this._draft.away_sensors || []), ...(this._draft.night_sensors || [])]);
      if (!mon.has(eid)) this._draft.delayed_sensors = (this._draft.delayed_sensors || []).filter((e) => e !== eid);
    }
    if (key === "delayed_sensors" && list.has(eid)) {
      const mon = new Set([...(this._draft.away_sensors || []), ...(this._draft.night_sensors || [])]);
      if (!mon.has(eid)) this._draft.away_sensors = [...(this._draft.away_sensors || []), eid];
    }
    delete this._errors.base;
    this._render();
  }

  _addSensor(eid) {
    if (!eid) return;
    if (this._tab === "zones") {
      const z = this._zones().find((x) => x.id === this._zoneId);
      if (z && !(z.sensors || []).includes(eid)) this._toggleArea(eid, z.id);
      return this._render();
    }
    if (this._houseSensors().includes(eid)) return;
    this._toMain(eid, false);
    delete this._errors.base;
    this._render();
  }

  _removeSensor(eid, area) {
    if (area === "zone") {
      if ((this._zones().find((z) => z.id === this._zoneId)?.sensors || []).includes(eid)) this._toggleArea(eid, this._zoneId);
      this._seen = (this._seen || []).filter((e) => e !== eid);
    } else for (const k of ["away_sensors", "night_sensors", "delayed_sensors"]) this._draft[k] = (this._draft[k] || []).filter((e) => e !== eid);
    this._senOpen = null;
    this._render();
  }

  _delayTableHtml() {
    const d = this._draft;
    const num = (k) => `<label class="num-f"><input type="number" inputmode="numeric" min="0" max="3600" step="1" data-delay="${k}" value="${pesc(d[k] ?? 0)}" aria-label="${PT(LABELS[k] || k)}"><i>s</i></label>`;
    const errs = ["exit_delay_away", "entry_delay_away", "exit_delay_night", "entry_delay_night"].filter((k) => this._errors[k]).map((k) => `<em class="fb-err">${pesc(this._errors[k])}</em>`).join("");
    return `<div class="dl-table" role="group" aria-label="${PT("Verzögerungen")}">
        <span></span><b>${PT("Verlassen")}</b><b>${PT("Heimkommen")}</b>
        <span class="dl-m">${pi("away")}${PT("Unterwegs")}</span>${num("exit_delay_away")}${num("entry_delay_away")}
        <span class="dl-m">${pi("night")}${PT("Nacht")}</span>${num("exit_delay_night")}${num("entry_delay_night")}
      </div>${errs}`;
  }

  /** Ablauf eines Alarms als Zeitstrahl. */
  _timelineHtml() {
    const d = this._draft;
    const seg = (w, cls, label, val) => `<div class="seg ${cls}" style="flex:${Math.max(w, 6)}"><b>${label}</b><span>${val}</span></div>`;
    // Alarm = Sirene (akustisch) + stiller Rest, danach ggf. wieder scharf
    const alarm = Number(d.trigger_time) || 0;
    const siren = d.siren_duration == null ? alarm : Number(d.siren_duration) || 0;
    const loud = siren === 0 ? alarm : alarm === 0 ? siren : Math.min(siren, alarm);
    const w = (x) => Math.min(Math.max(x, 0), 120);
    let alarmSegs;
    if (alarm === 0 && siren === 0) alarmSegs = seg(60, "alarm", PT("Alarm mit Sirene"), PT("bis Aus"));
    else {
      alarmSegs = seg(w(loud) || 30, "alarm", PT("Alarm mit Sirene"), fmtDur(loud));
      if (alarm === 0) alarmSegs += seg(40, "silent", PT("Stiller Alarm"), PT("bis Aus"));
      else if (alarm > loud) alarmSegs += seg(w(alarm - loud), "silent", PT("Stiller Alarm"), fmtDur(alarm - loud));
      if (alarm > 0) alarmSegs += seg(34, d.rearm_after_trigger ? "armed" : "silent", d.rearm_after_trigger ? PT("Wieder scharf") : PT("Alarm bleibt"), d.rearm_after_trigger ? "" : PT("bis Aus"));
    }
    const tl = (mode, exit, entry) => `
      <div class="tl">
        <div class="tl-h">${pi(mode === "away" ? "away" : "night")} ${mode === "away" ? PT("Unterwegs") : PT("Nacht")}</div>
        <div class="tl-bar">
          ${Number(exit) ? seg(exit, "exit", PT("Verlassen"), `${exit} s`) : ""}
          ${seg(30, "armed", PT("Scharf"), Number(exit) ? PT("überwacht") : PT("sofort überwacht"))}
          ${Number(entry) ? seg(entry, "entry", PT("Heimkommen"), `${entry} s`) : ""}
          ${alarmSegs}
        </div>
      </div>`;
    return `${tl("away", d.exit_delay_away, d.entry_delay_away)}${tl("night", d.exit_delay_night, d.entry_delay_night)}`;
  }

  // ---------------------------------------------------------------- Wochenplan
  _week() {
    const w = Array.isArray(this._draft.week_plan) ? this._draft.week_plan : [];
    return [0, 1, 2, 3, 4, 5, 6].map((d) => (Array.isArray(w[d]) ? w[d].map((b) => [Number(b[0]) || 0, Number(b[1]) || 0, b[2] === "night" ? "night" : "away"]) : []));
  }

  /** Wochenplan wirksam? (angehakt und „Anwesenheit“ aus) – dann ist der Nachtmodus-Zeitplan pausiert. */
  _weekRules() {
    return !!this._draft.week_enabled && !this._presenceOn();
  }

  _presenceOn() {
    const a = this._hass?.states?.[this._data?.entity_id]?.attributes || {};
    return a.auto_mode !== undefined ? !!a.auto_mode : true;
  }

  static wkApply(bars, s, e, mode) {
    const out = [];
    for (const b of bars) {
      if (b[1] <= s || b[0] >= e) out.push([...b]);
      else {
        if (b[0] < s) out.push([b[0], s, b[2]]);
        if (b[1] > e) out.push([e, b[1], b[2]]);
      }
    }
    if (mode && e > s) out.push([s, e, mode]);
    out.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const b of out) {
      const last = merged[merged.length - 1];
      if (last && last[2] === b[2] && b[0] <= last[1]) last[1] = Math.max(last[1], b[1]);
      else if (b[1] - b[0] >= 5) merged.push(b);
    }
    return merged;
  }

  _wkRowHtml(bars) {
    const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    return bars
      .map(([a, b, m], i) => {
        const w = ((b - a) / 1440) * 100;
        const label = `${hm(a)}–${hm(b)}`;
        return `<div class="wk-bar m-${m}" data-b="${i}" style="left:${(a / 1440) * 100}%;width:${w}%" title="${PT(m === "night" ? "Nacht" : "Unterwegs")} ${label}">
          <i class="wk-h" data-side="l"></i>${w >= 13 ? `<span>${label}</span>` : ""}<i class="wk-h" data-side="r"></i></div>`;
      })
      .join("");
  }

  _weekHtml() {
    const dis = this._presenceOn();
    const tool = this._wkTool || "away";
    const days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
    const short = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
    const week = this._week();
    const hours = [0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => `<span class="${h % 6 ? "odd" : ""}" style="left:${(h / 24) * 100}%">${String(h).padStart(2, "0")}</span>`).join("");
    const tb = (k, ic, l) => `<button class="${tool === k ? "on" : ""}" data-wktool="${k}">${pi(ic)} ${PT(l)}</button>`;
    const hide = this._hideOff();
    if (hide && dis)
      return `<div class="wk dis"><div class="wk-off">${pi("pin")}<span>${PT("Der Wochenplan ist nur ohne „Anwesenheit“ nutzbar – schalte „Anwesenheit“ aus, um ihn zu verwenden.")}</span></div></div>`;
    if (hide && !this._draft.week_enabled)
      return `<div class="wk"><label class="fb-check wk-en"><input type="checkbox" data-wk-en> ${PT("Wochenplan verwenden")}</label></div>`;
    return `<div class="wk ${dis ? "dis" : ""}">
      ${dis ? `<div class="wk-off">${pi("pin")}<span>${PT("Ausgegraut, solange „Anwesenheit“ eingeschaltet ist.")}</span></div>` : `<div class="wk-note">${pi("info")}<span>${PT("Solange der Wochenplan aktiv ist, pausiert der Nachtmodus-Zeitplan.")}</span></div>`}
      <div class="wk-body" ${dis ? 'inert aria-disabled="true"' : ""}>
        <label class="fb-check wk-en"><input type="checkbox" data-wk-en ${this._draft.week_enabled ? "checked" : ""}> ${PT("Wochenplan verwenden")}</label>
        <div class="wk-tools">
          <span class="wk-lbl">${PT("Zeichnen")}</span>
          <div class="seg2">${tb("away", "away", "Unterwegs")}${tb("night", "night", "Nacht")}${tb("off", "home", "Unscharf")}</div>
          <span class="wk-sp"></span>
          <button class="btn ghost sm" data-wkcopy>${PT("Montag auf Di–Fr kopieren")}</button>
          <button class="btn ghost sm" data-wkclear>${PT("Alles leeren")}</button>
        </div>
        <div class="wk-grid">
          <div class="wk-row wk-hours"><span class="wk-day"></span><div class="wk-scale">${hours}</div></div>
          ${week
            .map(
              (bars, d) => `<div class="wk-row"><span class="wk-day" title="${PT(days[d])}">${PT(short[d])}</span><div class="wk-track" data-day="${d}">${this._wkRowHtml(bars)}</div></div>`
            )
            .join("")}
        </div>
        <div class="wk-read" aria-live="polite"></div>
        <div class="wk-legend"><span><i class="m-away"></i>${PT("Unterwegs")}</span><span><i class="m-night"></i>${PT("Nacht")}</span><span><i class="m-off"></i>${PT("Unscharf")}</span></div>
        <p class="muted small-note">${PT("Ziehen trägt einen Balken ein, an den Rändern ziehen ändert die Zeit, den Balken ziehen verschiebt ihn. Mit „Unscharf“ löschst du Zeiten. Raster: 15 Minuten.")} ${PT("Zum Beginn eines Balkens wird scharf geschaltet (mit Ausgangsverzögerung), zum Ende wieder unscharf – aber nur, wenn der Wochenplan scharf geschaltet hat. Von Hand gewählte Modi bleiben unangetastet.")}</p>
      </div>
    </div>`;
  }

  _redrawWeek() {
    const host = this.shadowRoot.querySelector(".wk-host");
    if (!host) return;
    host.innerHTML = this._weekHtml();
    this._bindWeek();
  }

  _setWeek(week) {
    this._set("week_plan", week.map((d) => d.map((b) => [...b])));
  }

  _bindWeek() {
    const host = this.shadowRoot.querySelector(".wk-host");
    if (!host) return;
    host.querySelector("[data-go]")?.addEventListener("click", () => {
      this._goto("house", "when");
    });
    host.querySelector("[data-wk-en]")?.addEventListener("change", (e) => this._set("week_enabled", e.target.checked));
    host.querySelectorAll("[data-wktool]").forEach((b) =>
      b.addEventListener("click", () => {
        this._wkTool = b.dataset.wktool;
        this._redrawWeek();
      })
    );
    host.querySelector("[data-wkcopy]")?.addEventListener("click", () => {
      const w = this._week();
      for (let d = 1; d <= 4; d++) w[d] = w[0].map((b) => [...b]);
      this._setWeek(w);
      this._redrawWeek();
    });
    host.querySelector("[data-wkclear]")?.addEventListener("click", () => {
      this._setWeek([[], [], [], [], [], [], []]);
      this._redrawWeek();
    });
    const read = host.querySelector(".wk-read");
    const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
    host.querySelectorAll(".wk-track").forEach((track) => {
      const day = Number(track.dataset.day);
      const toMin = (x) => {
        const r = track.getBoundingClientRect();
        return Math.max(0, Math.min(1440, Math.round((((x - r.left) / r.width) * 1440) / 15) * 15));
      };
      track.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        const week = this._week();
        const bars = week[day];
        const barEl = e.target.closest(".wk-bar");
        const idx = barEl ? Number(barEl.dataset.b) : -1;
        const side = e.target.closest(".wk-h")?.dataset.side;
        const m0 = toMin(e.clientX);
        const tool = this._wkTool || "away";
        let drag;
        if (idx >= 0 && side) drag = { kind: "resize", bar: bars[idx], side };
        else if (idx >= 0 && tool !== "off") drag = { kind: "move", bar: bars[idx], off: m0 - bars[idx][0] };
        else drag = { kind: "paint", start: m0, tool, onBar: idx };
        drag.moved = false;
        try {
          track.setPointerCapture(e.pointerId);
        } catch (err) {
          /* egal */
        }
        const preview = (x) => {
          const m = toMin(x);
          if (Math.abs(m - m0) >= 15) drag.moved = true;
          const rest = drag.bar ? bars.filter((b) => b !== drag.bar) : bars;
          let s, en, mode;
          if (drag.kind === "resize") {
            [s, en, mode] = drag.bar;
            if (drag.side === "l") s = Math.min(m, en - 15);
            else en = Math.max(m, s + 15);
          } else if (drag.kind === "move") {
            const len = drag.bar[1] - drag.bar[0];
            s = Math.max(0, Math.min(1440 - len, m - drag.off));
            en = s + len;
            mode = drag.bar[2];
          } else {
            s = Math.min(m0, m);
            en = Math.max(m0, m);
            mode = drag.tool === "off" ? null : drag.tool;
          }
          drag.result = SafeHomePanel.wkApply(rest, s, en, mode);
          drag.range = [s, en, mode];
          track.innerHTML = this._wkRowHtml(drag.result);
          if (read) read.textContent = `${PT(days[day])}: ${hm(s)}–${hm(en)} · ${mode ? PT(mode === "night" ? "Nacht" : "Unterwegs") : PT("Unscharf")}`;
        };
        const move = (ev) => preview(ev.clientX);
        const up = (ev) => {
          track.removeEventListener("pointermove", move);
          track.removeEventListener("pointerup", up);
          track.removeEventListener("pointercancel", up);
          if (!drag.moved) {
            // Antippen: leere Stelle -> 1-Stunden-Balken, Balken mit „Unscharf“ -> löschen, sonst Modus wechseln
            if (drag.kind === "paint" && drag.onBar >= 0 && drag.tool === "off") week[day] = bars.filter((_, i) => i !== drag.onBar);
            else if (drag.kind === "move" && drag.bar[2] !== tool) week[day] = SafeHomePanel.wkApply(bars.filter((b) => b !== drag.bar), drag.bar[0], drag.bar[1], tool);
            else if (drag.kind === "paint" && drag.tool !== "off") {
              const s = Math.max(0, Math.min(1380, Math.floor(m0 / 60) * 60));
              week[day] = SafeHomePanel.wkApply(bars, s, s + 60, drag.tool);
            } else {
              this._redrawWeek();
              return;
            }
          } else week[day] = drag.result || bars;
          this._setWeek(week);
          this._redrawWeek();
        };
        track.addEventListener("pointermove", move);
        track.addEventListener("pointerup", up);
        track.addEventListener("pointercancel", up);
      });
    });
  }

  // ---------------------------------------------------------------- Meldungen
  _messagesHtml() {
    const d = this._draft;
    const hide = this._hideOff();
    const phones = (d.notify_services || []).length;
    const phonesSec = this._section(PT("Welche Handys?"), "", `<div class="np-host">${this._phonesHtml()}</div>`, "", {
      id: "phones",
      keys: ["notify_services"],
      sum: () => {
        const by = Object.fromEntries(this._phones().map((p) => [p.service, p.name]));
        const l = (this._draft.notify_services || []).map((x) => by[String(x).replace(/^notify\./, "")] || x);
        return l.length ? l.join(", ") : PT("Noch keins ausgewählt");
      },
    });
    const main = ["alarm", "entry", "state", "household"];
    const cols = this._nmColumns();
    return `
      ${this._headHtml(PT("Meldungen"), PT("Wer erfährt was? Gilt für das Haus und alle Teilbereiche. Blau heißt: wird benachrichtigt."))}
      ${phones ? "" : phonesSec}
      ${cols.length ? `<section class="box evs"><div class="nm-host" data-ev="main">${this._eventsHtml(main)}</div></section>
      ${this._section(PT("Weitere Meldungen"), "", `<div class="nm-host" data-ev="more">${this._eventsHtml(NOTIFY_ROWS.map((r) => r[0]).filter((e) => !main.includes(e)))}</div>`, "", { id: "more", sum: () => PT("Entwarnung, Batterie, falscher PIN und mehr") })}` : ""}
      ${phones ? phonesSec : ""}
      ${this._section(PT("WhatsApp"), "", `${this._waInfoHtml()}${this._optRow("whatsapp_enabled", PT("WhatsApp-Nachrichten senden"))}${d.whatsapp_enabled || !hide ? this._waHtml() : ""}`, "", {
        id: "whatsapp",
        keys: ["whatsapp_recipients"],
        sum: () => {
          const l = (Array.isArray(this._draft.whatsapp_recipients) ? this._draft.whatsapp_recipients : []).filter((r) => r.enabled !== false);
          return this._draft.whatsapp_enabled ? PT("An {names}", { names: l.map((r) => r.name || r.phone).join(", ") || "–" }) : PT("Ausgeschaltet");
        },
      })}
      ${this._section(
        PT("Ansagen über Lautsprecher"), "",
        `${this._optRow("tts_enabled", PT("Ansagen einschalten"))}${d.tts_enabled || !hide ? `<div class="formhost" data-form="tts"></div>${this._optRow("alexa_enabled")}<div class="formhost" data-form="alexa"></div><div class="formhost" data-form="tts_repeat"></div>${this._optRow("tts_silent_alarm")}<div class="tts-hint">${this._ttsHintHtml()}</div>` : ""}${d.tts_enabled ? this._ttsPreviewHtml() : ""}`,
        "",
        {
          id: "tts",
          keys: ["tts_entity", "media_players", "alexa_devices"],
          sum: () => {
            const dd = this._draft;
            const l = [...(dd.media_players || []), ...(dd.alexa_enabled ? dd.alexa_devices || [] : [])];
            return dd.tts_enabled ? l.map((e) => this._name(e)).join(", ") || PT("Noch kein Lautsprecher") : PT("Ausgeschaltet");
          },
        }
      )}
      ${this._section(PT("Wasser und Haushalt"), PT("Zum Beispiel Wassersensoren. Meldet auch, wenn das Haus unscharf ist – ohne Sirene."), this._householdBody(), "", {
        id: "household",
        keys: ["household_sensors"],
        sum: () => {
          const l = this._hhItems().map((i) => this._name(i.entity));
          return this._draft.household_enabled ? (l.length > 2 ? PT("{n} Sensoren", { n: l.length }) : l.join(", ")) || PT("Noch keine Sensoren") : PT("Ausgeschaltet");
        },
      })}
      ${this._section(
        PT("Feinheiten"), PT("Brauchst du selten."),
        `${this._optRow("critical_notifications", PT("Alarme klingeln auch bei Lautlos"))}${this._optRow("notification_disarm_action")}
         <h3 class="sub-h">${pi("battery")} ${PT("Batterien")}</h3>${this._optRow("battery_enabled")}${d.battery_enabled !== false ? `<div class="formhost" data-form="battery"></div>${this._batteryListHtml()}` : ""}
         <h3 class="sub-h">${pi("pen")} ${PT("Eigene Texte und Sensornamen")}</h3><div class="tx-host">${this._textsHtml()}</div>`,
        "",
        { id: "fine", keys: ["battery_threshold", "templates"], sum: () => PT("Lautlos, Batterien, eigene Texte") }
      )}`;
  }

  /** Ereignisse mit antippbaren Empfängern. */
  _eventsHtml(list) {
    const cols = this._nmColumns();
    const m = this._nm();
    const L = { alarm: "Einbruch", entry: "Jemand kommt heim", state: "Scharf und unscharf", household: "Wasser und Haushalt", all_clear: "Entwarnung nach Alarm", household_ok: "Entwarnung im Haushalt", warning: "Offene Sensoren beim Scharfschalten", tamper: "Sensor nicht erreichbar", pin: "Falscher PIN", battery: "Batterie schwach" };
    return list
      .map((ev) => {
        const c = cols.filter((x) => NOTIFY_KINDS[ev].includes(x.kind));
        return `<div class="ev"><b>${PT(L[ev])}</b>${
          c.length ? this._chipsHtml("data-nm", c.map((x) => [`${ev}|${x.id}`, x.label, m[ev].includes(x.id), x.icon])) : `<small class="muted">${ev === "entry" ? PT("Nur als Ansage möglich – dafür unten die Ansagen einschalten.") : PT("Noch kein Empfänger verfügbar.")}</small>`
        }</div>`;
      })
      .join("");
  }

  _sirenSummaryHtml() {
    const d = this._draft;
    const modes = Array.isArray(d.siren_modes) ? d.siren_modes : ["away", "night"];
    if ((d.sirens || []).length && modes.length) return "";
    return `<div class="siren-sum warn">${pi("warn")}<div><b>${(d.sirens || []).length ? PT("Die Sirene bleibt immer stumm – unter Feinheiten ist kein Modus ausgewählt.") : PT("Keine Sirene ausgewählt – ein Alarm wäre vor Ort nicht hörbar.")}</b></div></div>`;
  }

  _monitored() {
    const d = this._draft;
    return [...new Set([...(d.away_sensors || []), ...(d.night_sensors || []), ...this._zones().flatMap((z) => z.sensors || [])])];
  }

  _waHtml() {
    const list = Array.isArray(this._draft.whatsapp_recipients) ? this._draft.whatsapp_recipients : [];
    const steps = [0, 1, 2, 3, 5, 10, 15, 30, 60];
    const delayOpts = (v) => {
      const vals = steps.includes(Number(v)) ? steps : [...steps, Number(v)].sort((a, b) => a - b);
      return vals
        .map((m) => `<option value="${m}" ${Number(v) === m ? "selected" : ""}>${m === 0 ? PT("sofort") : PT("nach {n} Min.", { n: m })}</option>`)
        .join("");
    };
    const example = list.some((r) => String(r.apikey || "").startsWith("Beispiel") || ["+491701234567", "+491769876543"].includes(r.phone));
    const rows = list
      .map(
        (r, i) => `<div class="wa-row ${r.enabled === false ? "off" : ""}" data-i="${i}">
          <label class="wa-on" title="${PT("Aktiv")}"><span>${PT("Aktiv")}</span><input type="checkbox" data-wa="enabled" ${r.enabled === false ? "" : "checked"}></label>
          <label><span>${PT("Name")}</span><input class="fb" data-wa="name" value="${pesc(r.name)}" placeholder="${PT("z. B. Max")}"></label>
          <label><span>${PT("WhatsApp-Nummer")}</span><input class="fb" data-wa="phone" inputmode="tel" value="${pesc(r.phone)}" placeholder="+491701234567"></label>
          <label><span>${PT("TextMeBot-API-Key")}</span><input class="fb" data-wa="apikey" type="password" autocomplete="off" value="${pesc(r.apikey)}"></label>
          <label><span>${PT("Senden")}</span><select class="fb" data-wa="delay">${delayOpts(r.delay || 0)}</select></label>
          <button class="iconbtn" data-wa-del="${i}" aria-label="${PT("Entfernen")}">${pi("trash")}</button>
        </div>`
      )
      .join("");
    const active = list.filter((r) => r.enabled !== false).length;
    return `<div class="wa">
      ${list.length ? `<div class="counts"><span class="chip ${active ? "" : "warnchip"}">${PT("{n} von {m} Empfängern aktiv", { n: active, m: list.length })}</span></div>` : ""}
      ${example ? `<div class="wa-note">${pi("warn")}<span>${PT("Die Einträge sind Beispieldaten. Bitte durch echte Nummern und deine TextMeBot-API-Keys ersetzen – an Beispieldaten wird nie gesendet.")}</span></div>` : ""}
      ${rows || `<div class="muted pad">${PT("Noch keine Empfänger.")}</div>`}
      <div class="tests"><button class="btn soft" data-wa-add>${pi("plus")} ${PT("Empfänger hinzufügen")}</button></div>
    </div>`;
  }

  // ------------------------------------------------------------ Benachrichtigungen als Tabelle
  _nm() {
    const m = this._draft.notify_matrix && typeof this._draft.notify_matrix === "object" ? this._draft.notify_matrix : {};
    const out = {};
    for (const [ev] of NOTIFY_ROWS) out[ev] = Array.isArray(m[ev]) ? [...m[ev]] : [];
    return out;
  }

  _nmSet(ev, ch, on) {
    const m = this._nm();
    const set = new Set(m[ev]);
    on ? set.add(ch) : set.delete(ch);
    m[ev] = [...set];
    this._set("notify_matrix", m);
  }

  /** Neues Smartphone: bekommt dieselben Meldungen wie die bisherigen (mindestens den Alarm). */
  _nmPhone(svc, added) {
    const m = this._nm();
    const others = (this._draft.notify_services || []).map((x) => String(x).replace(/^notify\./, "")).filter((x) => x !== svc);
    for (const [ev] of NOTIFY_ROWS) {
      if (!NOTIFY_KINDS[ev].includes("push")) continue;
      const set = new Set(m[ev]);
      if (!added) set.delete(svc);
      else if (ev === "alarm" || ev === "all_clear" || others.some((o) => set.has(o))) set.add(svc);
      m[ev] = [...set];
    }
    this._set("notify_matrix", m);
  }

  _nmColumns() {
    const d = this._draft;
    const byId = Object.fromEntries(this._phones().map((p) => [p.service, p]));
    const cols = (d.notify_services || []).map((x) => String(x).replace(/^notify\./, "")).map((svc) => ({ id: svc, kind: "push", label: byId[svc]?.name || svc.replace(/^mobile_app_/, "").replace(/_/g, " "), icon: "phone" }));
    if (d.whatsapp_enabled) cols.push({ id: "whatsapp", kind: "whatsapp", label: "WhatsApp", icon: "chat" });
    if (d.tts_enabled) cols.push({ id: "speech", kind: "speech", label: PT("Ansage"), icon: "speaker" });
    return cols;
  }

  _redrawMatrix() {
    const main = ["alarm", "entry", "state", "household"];
    this.shadowRoot.querySelectorAll(".nm-host").forEach((host) => {
      host.innerHTML = this._eventsHtml(host.dataset.ev === "main" ? main : NOTIFY_ROWS.map((r) => r[0]).filter((e) => !main.includes(e)));
    });
    this._bindMatrix();
  }

  _bindMatrix() {
    this.shadowRoot.querySelectorAll(".nm-host [data-nm]").forEach((b) =>
      b.addEventListener("click", () => {
        const [ev, ch] = b.dataset.nm.split("|");
        this._nmSet(ev, ch, !this._nm()[ev].includes(ch));
        this._redrawMatrix();
      })
    );
  }

  // ------------------------------------------------------------ Texte & Vorlagen
  _tplCatalog() {
    return Array.isArray(this._data?.template_catalog) ? this._data.template_catalog : [];
  }

  /** Aktueller Text einer Vorlage (eigener Text, beim WhatsApp-Alarm auch der bisherige Nachrichtentext, sonst Standard). */
  _tplValue(item) {
    const own = (this._draft.templates || {})[item.key];
    if (own) return own;
    if (item.key === "wa_alarm" && String(this._draft.whatsapp_message || "").trim()) return String(this._draft.whatsapp_message).trim();
    return item.default;
  }

  _tplSample() {
    const now = new Date();
    const two = (n) => String(n).padStart(2, "0");
    const de = P_LANG === "de";
    return {
      name: this._title || "Safe Home",
      time: `${two(now.getHours())}:${two(now.getMinutes())}`,
      date: de ? `${two(now.getDate())}.${two(now.getMonth() + 1)}.${now.getFullYear()}` : now.toISOString().slice(0, 10),
      sensor: PT("Haustür"),
      cause: PT("Tür geöffnet: {name}", { name: PT("Haustür") }),
      mode: PT("Unterwegs"),
      zone: PT("Garage"),
      headline: PT("Achtung, möglicher Einbruch!"),
      detail: PT("Geöffnete Tür erkannt: {name}.", { name: PT("Haustür") }),
      minutes: 10, delay: 30, n: 20, icon: "🛡️", source: "Max", count: 5,
      names: PT("Terrassentür"), action: PT("Ausschalten"), m: 5, level: 15, state: PT("Feucht"),
      title: PT("⚠️ Sensoren überbrückt"), message: PT("Beim Aktivieren waren offen: Terrassentür."),
    };
  }

  _tplRender(text) {
    const v = this._tplSample();
    return String(text).replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  }

  _textsHtml() {
    const cat = this._tplCatalog();
    const on = !!this._draft.custom_templates;
    const groups = [
      ["alarm", "Alarm", "alarm"],
      ["entry", "Eingangsverzögerung", "timer"],
      ["state", "Scharf & unscharf", "shield"],
      ["warnings", "Hinweise", "warn"],
      ["household", "Haushalt", "drop"],
      ["sensor", "Texte je Melder-Art", "door"],
    ];
    const chan = { push_title: ["bell", "Push · Titel"], push: ["bell", "Push · Text"], wa: ["chat", "WhatsApp"], tts: ["speaker", "Ansage"], cause: ["list", "Auslöser"] };
    const body = !on
      ? `<p class="muted small-note">${PT("Aus: Safe Home verwendet die eingebauten Texte und die Namen aus Home Assistant.")}</p>`
      : !cat.length
        ? `<div class="wa-note">${pi("warn")}<span>${PT("Bitte Home Assistant neu starten, damit die Vorlagen geladen werden.")}</span></div>`
        : `<div class="wk-note">${pi("info")}<span>${PT("Leere oder unveränderte Texte nutzen den Standard. Platzhalter wie {sensor} werden beim Senden ersetzt – antippen fügt sie ein. Eigene Sensornamen trägst du direkt beim Sensor ein.")}</span></div>
          ${groups
            .map(([g, label, ic]) => {
              const items = cat.filter((t) => t.group === g);
              if (!items.length) return "";
              const mod = items.filter((t) => this._tplValue(t) !== t.default).length;
              const open = (this._tplOpen || {})[g];
              return `<details class="tg" data-tg="${g}" ${open ? "open" : ""}>
                <summary>${pi(ic)}<b>${PT(label)}</b><span class="tg-n">${mod ? PT("{n} geändert", { n: mod }) : PT("Standard")}</span>${pi("chev", "wa-chev")}</summary>
                <div class="tg-b">${items
                  .map((t) => {
                    const val = this._tplValue(t);
                    const isMod = val !== t.default;
                    const [cic, cl] = chan[t.channel] || ["list", t.channel];
                    return `<div class="tpl ${isMod ? "mod" : ""}" data-tkey="${t.key}">
                      <div class="tpl-h"><b>${PT(TPL_LABELS[t.key] || t.key)}</b><span class="tpl-ch ch-${t.channel}">${pi(cic)}${PT(cl)}</span><span class="tpl-sp"></span>
                        <button class="btn ghost sm" data-treset="${t.key}" ${isMod ? "" : "hidden"}>${pi("refresh")} ${PT("Standard")}</button></div>
                      <textarea class="fb tpl-in" data-tpl="${t.key}" rows="${t.channel === "wa" && t.key === "wa_alarm" ? 5 : t.channel === "push_title" || t.channel === "cause" ? 1 : 2}" spellcheck="true">${pesc(val)}</textarea>
                      <div class="tpl-ph">${t.placeholders.map((ph) => `<button type="button" class="ph" data-ph="${ph}" title="${pesc(PT(PH_HELP[ph] || ph))}">{${ph}}</button>`).join("")}</div>
                      <div class="tpl-prev"><span>${PT("Vorschau")}:</span> <em data-tprev="${t.key}">${pesc(this._tplRender(val))}</em></div>
                    </div>`;
                  })
                  .join("")}</div>
              </details>`;
            })
            .join("")}
          <div class="tests"><button class="btn ghost sm" data-treset-all>${pi("refresh")} ${PT("Alle Texte auf Standard")}</button></div>`;
    return `${this._rowHtml(PT("Eigene Texte verwenden"), PT("Wortlaut von Push, WhatsApp und Ansagen."), this._swHtml("data-custom-tpl", on, PT("Eigene Texte verwenden")))}${on ? body : ""}`;
  }

  _setTpl(key, value) {
    const item = this._tplCatalog().find((t) => t.key === key);
    if (!item) return;
    const tpls = { ...(this._draft.templates || {}) };
    const v = String(value).replace(/\r\n/g, "\n");
    if (!v.trim() || v.trim() === item.default) delete tpls[key];
    else tpls[key] = v;
    this._set("templates", tpls);
    // Der WhatsApp-Alarmtext liegt jetzt in den Vorlagen – der alte Einzeltext entfällt
    if (key === "wa_alarm" && this._draft.whatsapp_message) this._set("whatsapp_message", "");
  }

  _bindTemplates(root) {
    root.querySelector("[data-custom-tpl]")?.addEventListener("click", () => {
      this._set("custom_templates", !this._draft.custom_templates);
      this._render();
    });
    root.querySelectorAll("details.tg").forEach((d) =>
      d.addEventListener("toggle", () => {
        this._tplOpen = { ...(this._tplOpen || {}), [d.dataset.tg]: d.open };
      })
    );
    const refresh = (box, key) => {
      const item = this._tplCatalog().find((t) => t.key === key);
      const ta = box.querySelector("[data-tpl]");
      const mod = ta.value.trim() !== item.default && !!ta.value.trim();
      box.classList.toggle("mod", mod);
      box.querySelector("[data-treset]").hidden = !mod;
      box.querySelector("[data-tprev]").textContent = this._tplRender(ta.value.trim() ? ta.value : item.default);
    };
    root.querySelectorAll("[data-tpl]").forEach((ta) =>
      ta.addEventListener("input", () => {
        this._setTpl(ta.dataset.tpl, ta.value);
        refresh(ta.closest(".tpl"), ta.dataset.tpl);
      })
    );
    root.querySelectorAll("[data-treset]").forEach((b) =>
      b.addEventListener("click", () => {
        const item = this._tplCatalog().find((t) => t.key === b.dataset.treset);
        const box = b.closest(".tpl");
        box.querySelector("[data-tpl]").value = item.default;
        this._setTpl(item.key, item.default);
        if (item.key === "wa_alarm") this._set("whatsapp_message", "");
        refresh(box, item.key);
      })
    );
    root.querySelectorAll(".ph").forEach((b) =>
      b.addEventListener("mousedown", (e) => e.preventDefault())
    );
    root.querySelectorAll(".ph").forEach((b) =>
      b.addEventListener("click", () => {
        const box = b.closest(".tpl");
        const ta = box.querySelector("[data-tpl]");
        const ins = `{${b.dataset.ph}}`;
        const a = ta.selectionStart ?? ta.value.length;
        const z = ta.selectionEnd ?? ta.value.length;
        ta.value = ta.value.slice(0, a) + ins + ta.value.slice(z);
        ta.focus();
        ta.setSelectionRange(a + ins.length, a + ins.length);
        ta.dispatchEvent(new Event("input"));
      })
    );
    root.querySelector("[data-treset-all]")?.addEventListener("click", () => {
      this._set("templates", {});
      this._set("whatsapp_message", "");
      this._render();
      this._showToast(PT("Alle Texte stehen wieder auf Standard"), "ok");
    });
  }

  _waInfoHtml() {
    const items = [
      PT("TextMeBot ist ein kostenpflichtiges Angebot eines Drittanbieters – nicht von Safe Home, Home Assistant oder WhatsApp. Für den Versand ist in der Regel ein bezahltes Abo nötig. Preise und Bedingungen findest du auf der Website von TextMeBot."),
      PT("Gesendet wird über das WhatsApp-Konto, das mit deinem TextMeBot-API-Key verbunden ist."),
      PT("Es gibt keine Zustellgarantie: Nachrichten können verzögert ankommen oder ausfallen, wenn TextMeBot oder WhatsApp gestört sind. Nutze WhatsApp deshalb nur zusätzlich zu Push-Benachrichtigungen und Sirene."),
      PT("Telefonnummern und Nachrichtentexte werden zum Versand an TextMeBot übermittelt."),
      PT("Mit den Häkchen legst du fest, wer gerade benachrichtigt wird – z. B. zeitweise nur eine Person."),
      PT("Den API-Key bekommst du auf textmebot.com („Request ApiKey“) – gesendet wird vom WhatsApp-Konto, das mit dem Key verbunden ist. Nummer international angeben (z. B. +49…), für Gruppen die Gruppen-ID. Zwischen zwei Nachrichten liegen einige Sekunden Abstand, damit TextMeBot keine verwirft."),
    ];
    return `<details class="wa-info"${this._waInfoOpen ? " open" : ""}>
      <summary>${pi("warn")}<b>${PT("Wichtige Hinweise zu WhatsApp-Benachrichtigungen")}</b>${pi("chev", "wa-chev")}</summary>
      <ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>
      <a class="btn ghost sm" href="https://textmebot.com" target="_blank" rel="noopener noreferrer">${pi("ext")} ${PT("Zur Website von TextMeBot")}</a>
    </details>`;
  }

  _waUpdate(i, field, value) {
    const list = (Array.isArray(this._draft.whatsapp_recipients) ? this._draft.whatsapp_recipients : []).map((r) => ({ ...r }));
    if (!list[i]) return;
    list[i][field] = field === "delay" ? Number(value) || 0 : value;
    if (field === "enabled") {
      this._set("whatsapp_recipients", list);
      const host = this.shadowRoot.querySelector(".wa")?.parentElement;
      if (host) this._render();
      return;
    }
    this._set("whatsapp_recipients", list);
  }

  /** Entität des Schalters „Home-Zone“ (auto) bzw. „Nachtzeit“ (night) – dieselbe wie auf den Karten. */
  _modEntity(kind) {
    const a = this._hass?.states?.[this._data?.entity_id]?.attributes || {};
    if (kind === "vacation") return this._data?.vacation_entity;
    return kind === "auto" ? a.auto_mode_entity : a.night_auto_entity;
  }

  _modOn(kind) {
    const eid = this._modEntity(kind);
    if (kind === "vacation") return eid ? this._hass.states[eid]?.state === "on" : !!this._data?.vacation?.enabled;
    return eid ? this._hass.states[eid]?.state === "on" : kind === "auto" ? !!(this._draft.auto_arm || this._draft.auto_disarm) : !!this._draft.night_auto;
  }

  _modSwitchHtml(kind) {
    const on = this._modOn(kind);
    const eid = this._modEntity(kind);
    const d = this._draft;
    const hm = (v) => String(v || "").slice(0, 5);
    const title = kind === "auto" ? PT("Wenn alle weg sind") : kind === "vacation" ? PT("Urlaubsmodus") : PT("Jede Nacht");
    const txt =
      kind === "auto" ? PT("Auf Unterwegs – und wieder aus, wenn jemand heimkommt") : kind === "vacation" ? PT("Es sieht aus, als wäre jemand da") : PT("Von {a} bis {b} Uhr auf Nacht", { a: hm(d.night_start), b: hm(d.night_end) });
    return `<div class="qrow modsw ${on ? "on" : ""}" data-modsw="${kind}"><div><b>${title}</b><small>${txt}</small></div>${this._swHtml(`data-modtoggle="${kind}" ${eid ? "" : "disabled"}`, on, title)}</div>`;
  }

  async _modToggle(kind) {
    const eid = this._modEntity(kind);
    if (!eid) return;
    try {
      await this._hass.callService("switch", this._modOn(kind) ? "turn_off" : "turn_on", { entity_id: eid });
    } catch (err) {
      this._showToast(err?.message || PT("Speichern fehlgeschlagen"), "err");
    }
  }

  _refreshModSwitches() {
    this.shadowRoot.querySelectorAll("[data-modsw]").forEach((el) => {
      const kind = el.dataset.modsw;
      if (el.classList.contains("on") === this._modOn(kind)) return;
      const tmp = document.createElement("div");
      tmp.innerHTML = this._modSwitchHtml(kind);
      const fresh = tmp.firstElementChild;
      el.replaceWith(fresh);
      fresh.querySelector("[data-modtoggle]")?.addEventListener("click", () => this._modToggle(kind));
      this._refreshRules();
    });
  }

  _rulesHtml() {
    const d = this._draft;
    const hm = (v) => String(v || "").slice(0, 5);
    const auto = this._modOn("auto");
    const night = this._modOn("night");
    const off = (txt) => `<span class="rule-off">${txt}</span>`;
    const rule = (ic, title, text, active = true) =>
      `<div class="rule ${active ? "" : "inactive"}">${pi(ic)}<div><b>${title}</b><span>${text}</span></div></div>`;
    const start = hm(d.night_start);
    const end = hm(d.night_end);
    const rearm = Number(d.night_rearm_delay) || 0;
    return [
      rule("away", PT("Alle gehen"), PT("Sobald die letzte Person die Home-Zone verlässt, wird nach {s} s auf Unterwegs geschaltet – auch aus dem Nachtmodus.", { s: d.auto_arm_delay ?? 120 }) + (d.auto_arm ? "" : " " + off(PT("(ausgeschaltet)"))), auto && !!d.auto_arm),
      rule("home", PT("Jemand kommt heim"), PT("Kommt jemand heim, wird Unterwegs automatisch ausgeschaltet – auch wenn schon jemand anderes zuhause ist.") + (d.auto_disarm ? "" : " " + off(PT("(ausgeschaltet)"))), auto && !!d.auto_disarm),
      rule(
        "night",
        PT("{t} Uhr – Nachtbeginn", { t: start }),
        d.night_only_when_home
          ? PT("Ist jemand zuhause, beginnt der Nachtmodus. Ist niemand zuhause, bleibt bzw. wird Unterwegs scharf – kein Nachtmodus.")
          : PT("Der Nachtmodus beginnt – auch wenn niemand zuhause ist."),
        night
      ),
      rule(
        "person",
        PT("Heimkehr in der Nacht"),
        d.auto_disarm
          ? rearm > 0
            ? PT("Kommt jemand nachts heim, wird für ihn unscharf geschaltet und nach {m} Minuten wieder der Nachtmodus aktiv.", { m: rearm })
            : PT("Kommt jemand nachts heim, wird unscharf geschaltet und bleibt es.")
          : PT("Nachts wird für Heimkehrer nicht automatisch unscharf geschaltet.") + " " + off(PT("(Heimkehr-Automatik ausgeschaltet)")),
        night && auto && !!d.auto_disarm
      ),
      rule(
        "clock",
        PT("{t} Uhr – Nachtende", { t: end }),
        PT("Mit Personen zuhause wird ausgeschaltet. Ist niemand mehr da, wird nicht ausgeschaltet, sondern Unterwegs aktiviert. Unterwegs bleibt morgens immer scharf."),
        night
      ),
      !auto ? `<p class="muted small-note">${PT("Hinweis: Die Home-Zone-Automatik ist ausgeschaltet – Safe Home schaltet dann nur nach Zeitplan.")}</p>` : "",
      `<p class="muted small-note">${PT("Ein- und ausgeschaltet werden beide Automatiken nur über ihren Schalter – hier oben oder als „Anwesenheit“ und „Nachtzeit“ auf den Karten, beides ist derselbe Schalter. Von Hand gewähltes Unterwegs wird von der Automatik nie überschrieben.")}</p>`,
    ].join("");
  }

  // ----------------------------------------------------------------- Haushalt
  _hhItems() {
    return (Array.isArray(this._draft.household_sensors) ? this._draft.household_sensors : []).map((i) =>
      typeof i === "string" ? { entity: i, state: "on" } : { entity: i.entity, state: i.state || "on" }
    );
  }

  _hhIsBinary(eid) {
    return /^(binary_sensor|switch|input_boolean)\./.test(eid);
  }

  /** Lesbarer Name eines Zustands (z. B. on -> Feucht bei Wassersensoren). */
  _hhLabel(eid, state) {
    const s = this._hass.states[eid];
    if (this._hhIsBinary(eid) && (state === "on" || state === "off")) {
      const txt = STATE_TEXT[s?.attributes?.device_class] || ["Aus", "An"];
      return PT(state === "on" ? txt[1] : txt[0]);
    }
    if (state === "unavailable" || state === "unknown") return PT("Nicht erreichbar");
    return state;
  }

  _hhChip(eid) {
    const s = this._hass.states[eid];
    if (!s) return `<span class="st off">${PT("Nicht gefunden")}</span>`;
    const item = this._hhItems().find((i) => i.entity === eid);
    const alert = item && s.state === item.state;
    const cls = ["unavailable", "unknown"].includes(s.state) ? "off" : alert ? "on" : "ok";
    return `<span class="st ${cls}">${pesc(this._hhLabel(eid, s.state))}</span>`;
  }

  _hhSuggestions() {
    const have = new Set(this._hhItems().map((i) => i.entity));
    return Object.keys(this._hass.states).filter(
      (e) => e.startsWith("binary_sensor.") && !have.has(e) && ["moisture"].includes(this._hass.states[e].attributes?.device_class)
    );
  }

  _householdBody() {
    const items = this._hhItems();
    const sugg = this._hhSuggestions();
    const rows = items
      .map((it, i) => {
        const eid = it.entity;
        const s = this._hass.states[eid];
        const dc = s?.attributes?.device_class;
        let picker;
        if (this._hhIsBinary(eid)) {
          picker = `<select class="fb" data-hhstate="${i}">${["on", "off"]
            .map((v) => `<option value="${v}" ${it.state === v ? "selected" : ""}>${pesc(this._hhLabel(eid, v))}</option>`)
            .join("")}</select>`;
        } else {
          const opts = [...new Set([...(s?.attributes?.options || []), s?.state, it.state].filter((x) => x && !["unavailable", "unknown"].includes(x)))];
          picker = `<input class="fb" data-hhstate="${i}" list="hhl-${i}" value="${pesc(it.state)}" placeholder="${PT("Zustand, z. B. fertig")}"><datalist id="hhl-${i}">${opts.map((o) => `<option value="${pesc(o)}">`).join("")}</datalist>`;
        }
        const bin = this._hhIsBinary(eid);
        return `<div class="hhrow">
          <div class="s-name">${pi(bin ? this._typeIcon(eid) : "bell")}<div><b>${pesc(this._name(eid))}</b><small>${pesc(eid)}${this._area(eid) ? ` · ${pesc(this._area(eid))}` : ""}</small></div></div>
          <div class="hh-state" data-hhlive="${pesc(eid)}">${this._hhChip(eid)}</div>
          <label class="hh-pick hh-typ"><span>${PT("Art")}</span>${bin ? this._typeSelect(eid) : `<span class="muted">–</span>`}</label>
          <label class="hh-pick"><span>${PT("Melden bei")}</span>${picker}</label>
          <div class="s-del"><button class="iconbtn" data-hhdel="${i}" aria-label="${PT("Entfernen")}">${pi("trash")}</button></div>
        </div>`;
      })
      .join("");
    const hhOn = !!this._draft.household_enabled || !this._hideOff();
    if (!hhOn) return this._optRow("household_enabled", PT("Haushalt überwachen"));
    return `${this._optRow("household_enabled", PT("Haushalt überwachen"))}
      <div class="toolbar"><div class="addhost hh-add"></div>${sugg.length ? `<button class="btn soft" data-hhsuggest>${pi("spark")} ${PT("{n} Wassersensoren hinzufügen", { n: sugg.length })}</button>` : ""}</div>
      ${items.length ? `<div class="stable">${rows}</div>` : `<div class="emptybox">${pi("drop")}<p>${PT("Noch keine Sensoren. Füge oben z. B. deine Wassersensoren hinzu.")}</p></div>`}`;
  }

  _hhSet(list) {
    this._set("household_sensors", list);
  }

  _hhAdd(eid) {
    if (!eid || this._hhItems().some((i) => i.entity === eid)) return;
    const s = this._hass.states[eid];
    const state = this._hhIsBinary(eid) ? "on" : s?.state && !["unavailable", "unknown"].includes(s.state) ? s.state : "";
    this._hhSet([...this._hhItems(), { entity: eid, state: state || "on" }]);
    this._render();
  }

  _bindHousehold(root) {
    root.querySelectorAll("[data-hhstate]").forEach((el) => {
      const i = Number(el.dataset.hhstate);
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => {
        const list = this._hhItems();
        list[i] = { ...list[i], state: el.value.trim() || "on" };
        this._hhSet(list);
        const chip = root.querySelector(`[data-hhlive="${CSS.escape(list[i].entity)}"]`);
        if (chip) chip.innerHTML = this._hhChip(list[i].entity);
      });
    });
    root.querySelectorAll("[data-hhdel]").forEach((b) =>
      b.addEventListener("click", () => {
        const list = this._hhItems();
        list.splice(Number(b.dataset.hhdel), 1);
        this._hhSet(list);
        this._render();
      })
    );
    root.querySelector("[data-hhsuggest]")?.addEventListener("click", () => {
      const add = this._hhSuggestions().map((e) => ({ entity: e, state: "on" }));
      this._hhSet([...this._hhItems(), ...add]);
      this._render();
    });
    const host = root.querySelector(".hh-add");
    if (!host) return;
    if (this._hasForm) {
      const f = document.createElement("ha-form");
      f.hass = this._hass;
      f.data = {};
      f.schema = [{ name: "add", selector: { entity: { filter: [{ domain: "binary_sensor" }, { domain: "sensor" }, { domain: "switch" }, { domain: "input_boolean" }] } } }];
      f.computeLabel = () => PT("Sensor hinzufügen");
      f.addEventListener("value-changed", (ev) => ev.detail.value.add && this._hhAdd(ev.detail.value.add));
      host.appendChild(f);
    } else {
      host.innerHTML = `<input class="fb" list="hh-all" placeholder="${PT("binary_sensor.… hinzufügen")}"><datalist id="hh-all">${Object.keys(this._hass.states)
        .filter((e) => /^(binary_sensor|sensor|switch|input_boolean)\./.test(e))
        .map((e) => `<option value="${pesc(e)}">`)
        .join("")}</datalist>`;
      host.querySelector("input").addEventListener("change", (e) => this._hhAdd(e.target.value.trim()));
    }
  }

  _securityHtml() {
    if (!this._users && !this._usersLoading) this._loadUsers();
    const on = this._draft.pins_enabled !== false;
    const offMain = () => (this._draft.pin_areas_off || []).includes("main");
    return `${this._headHtml(PT("Personen"), PT("Wer darf schalten, und mit welchem PIN?"))}
      ${on ? `<section class="box"><div class="pin-host">${this._pinsHtml()}</div></section>` : this._noteHtml(PT("PINs sind ausgeschaltet – jeder mit Zugriff aufs Dashboard kann schalten."), "warn")}
      ${this._section(
        PT("PIN für das Haus"), PT("Ob ein Teilbereich einen PIN braucht, stellst du beim Teilbereich ein."),
        `${this._rowHtml(PT("PINs verwenden"), PT("Hauptschalter für alle PINs"), this._swHtml("data-pins-on", on, PT("PINs verwenden")))}
         ${on ? `${this._rowHtml(PT("PIN zum Ausschalten"), "", this._swHtml('data-parea="main"', !offMain(), PT("PIN zum Ausschalten")))}${this._optRow("code_arm_required")}` : ""}`,
        "",
        {
          id: "house",
          keys: ["pin_areas_off"],
          sum: () => {
            const dd = this._draft;
            if (dd.pins_enabled === false) return PT("Kein PIN nötig");
            const l = [offMain() ? "" : PT("Zum Ausschalten"), dd.code_arm_required ? PT("zum Scharfschalten") : ""].filter(Boolean);
            return l.join(` ${PT("und")} `) || PT("Kein PIN nötig");
          },
        }
      )}
      ${on ? this._section(PT("Feinheiten"), PT("Brauchst du selten."), `${this._optRow("silence_requires_code")}<div class="formhost" data-form="security_adv"></div>`, "", {
        id: "fine",
        keys: ["code_max_attempts", "code_lockout_minutes"],
        sum: () => {
          const n = Number(this._draft.code_max_attempts ?? 5);
          return n > 0 ? PT("Sperre nach {n} falschen PINs", { n }) : PT("Keine Sperre bei falschen PINs");
        },
      }) : ""}`;
  }

  /** Alle Bereiche: Haus + Teilbereiche → [[id, Name]] */
  _pinAreas() {
    return [["main", PT("Haus")], ...this._zones().map((z, i) => [z.id, this._zoneName(z, i)])];
  }

  /** PIN für einen Bereich gelten lassen oder nicht – mindestens ein Bereich bleibt. */
  _togglePinArea(pid, area) {
    const ids = this._pinAreas().map((x) => x[0]);
    this._set("pins", this._pinList().map((p) => {
      if (p.id !== pid) return p;
      const set = new Set((Array.isArray(p.areas) ? p.areas : ids).filter((x) => ids.includes(x)));
      set.has(area) ? set.delete(area) : set.add(area);
      if (!set.size) {
        this._showToast(PT("Ein PIN braucht mindestens einen Bereich."), "err");
        return p;
      }
      return { ...p, areas: ids.every((x) => set.has(x)) ? null : [...set] };
    }));
  }

  _pinCovers(p, area) {
    return !Array.isArray(p.areas) || p.areas.includes(area);
  }

  /** Wo der PIN gilt – antippbar, sobald es Teilbereiche gibt. */
  _pinAreaPills(p) {
    const areas = this._pinAreas();
    if (areas.length < 2 || !p || !p.code) return "";
    return `<div class="pin-areas"><span>${PT("Gilt für")}</span>${this._chipsHtml("data-pa", areas.map(([id, name]) => [`${p.id}|${id}`, name, this._pinCovers(p, id)]))}</div>`;
  }

  // ---------------------------------------------------------------- PINs
  async _loadUsers() {
    this._usersLoading = true;
    try {
      const res = await this._ws({ type: "safe_home/users" });
      this._users = (res.users || []).filter((u) => u.active !== false);
    } catch (err) {
      this._users = [];
      this._usersErr = true;
    }
    this._usersLoading = false;
    this._redrawPins();
  }

  _pinList() {
    return (Array.isArray(this._draft.pins) ? this._draft.pins : []).map((p) => ({ ...p }));
  }

  static nowStamp() {
    const d = new Date();
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`;
  }

  _pinStatus(p) {
    if (!p || !p.code) return ["off", PT("Kein PIN")];
    if (p.type === "user") return ["ok", PT("PIN gesetzt")];
    if (p.enabled === false) return ["off", PT("Deaktiviert")];
    const now = SafeHomePanel.nowStamp();
    if (p.start && now < p.start) return ["plan", PT("Geplant")];
    if (p.end && now >= p.end) return ["exp", PT("Abgelaufen")];
    return ["ok", p.end ? PT("Aktiv") : PT("Unbegrenzt")];
  }

  _pinField(key, value) {
    return `<span class="pin-in"><input class="fb" type="password" inputmode="numeric" autocomplete="new-password" maxlength="32" data-pin="${key}" value="${pesc(value || "")}" placeholder="${PT("mind. 4 Ziffern")}" aria-label="${PT("PIN")}">
      <button class="iconbtn" data-pin-eye title="${PT("PIN anzeigen")}" aria-label="${PT("PIN anzeigen")}">${pi("eye")}</button>
      <button class="iconbtn" data-pin-dice title="${PT("Zufälligen PIN erzeugen")}" aria-label="${PT("Zufälligen PIN erzeugen")}">${pi("dice")}</button></span>`;
  }

  _pinsHtml() {
    const pins = this._pinList();
    const users = this._users || [];
    const userPins = pins.filter((p) => p.type === "user");
    const known = new Set(users.map((u) => u.id));
    const orphan = userPins.filter((p) => !known.has(p.user_id));
    const chip = (p) => {
      const [cls, txt] = this._pinStatus(p);
      return `<span class="pin-st ${cls}" data-pin-st>${txt}</span>`;
    };
    const userRows = [...users.map((u) => ({ u, p: userPins.find((p) => p.user_id === u.id) })), ...orphan.map((p) => ({ u: { id: p.user_id, name: p.name, gone: true }, p }))]
      .map(
        ({ u, p }) => `<div class="pin-row user" data-uid="${pesc(u.id)}" data-uname="${pesc(u.name)}">
          <span class="pin-av">${pesc((u.name || "?").trim()[0] || "?")}</span>
          <div class="pin-who"><b>${pesc(u.name || "–")}</b><small>${u.gone ? PT("Benutzer gelöscht") : u.admin ? PT("Administrator") : PT("Standardbenutzer")}</small></div>
          ${this._pinField("code", p?.code)}
          ${chip(p)}
          ${this._pinAreaPills(p)}
        </div>`
      )
      .join("");
    const guests = pins
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => p.type !== "user")
      .map(
        ({ p, i }) => `<div class="pin-row guest ${p.enabled === false ? "off" : ""}" data-gi="${i}">
          <label class="pin-on" title="${PT("Aktiv")}"><input type="checkbox" data-pin="enabled" ${p.enabled === false ? "" : "checked"}></label>
          <label class="pin-f name"><span>${PT("Name")}</span><input class="fb" data-pin="name" maxlength="40" value="${pesc(p.name || "")}" placeholder="${PT("Name, z. B. Handwerker")}"></label>
          <label class="pin-f code"><span>${PT("PIN")}</span>${this._pinField("code", p.code)}</label>
          <label class="pin-f d1"><span>${PT("Gültig ab")}</span><input class="fb" type="datetime-local" data-pin="start" value="${pesc(p.start || "")}"></label>
          <label class="pin-f d2"><span>${PT("Gültig bis")}</span><input class="fb" type="datetime-local" data-pin="end" value="${pesc(p.end || "")}"></label>
          ${chip(p)}
          <button class="iconbtn" data-pin-del="${i}" aria-label="${PT("Entfernen")}">${pi("trash")}</button>
          ${this._pinAreaPills(p)}
        </div>`
      )
      .join("");
    const none = !pins.some((p) => p.code);
    return `<div class="pins">
      ${none ? `<div class="wa-note">${pi("warn")}<span>${PT("Noch kein PIN – jeder mit Zugriff aufs Dashboard kann die Alarmanlage bedienen. Lege am besten zuerst einen PIN für dich selbst an.")}</span></div>` : ""}
      <h3 class="pin-h">${pi("person")} ${PT("Benutzer")}</h3>
      <div class="stable pin-list">${userRows || `<div class="muted pad">${this._usersErr ? PT("Benutzer konnten nicht geladen werden.") : "…"}</div>`}</div>
      <h3 class="pin-h">${pi("key")} ${PT("Gäste")}</h3>
      ${guests ? `<div class="stable pin-list">${guests}</div>` : `<div class="emptybox">${pi("key")}<p>${PT("Noch keine Gast-PINs. Lege z. B. einen PIN für Handwerker, Babysitter oder Feriengäste an – auf Wunsch nur für einen bestimmten Zeitraum.")}</p></div>`}
      <div class="tests"><button class="btn soft" data-pin-add>${pi("plus")} ${PT("Gast-PIN hinzufügen")}</button></div>
    </div>`;
  }

  _redrawPins() {
    const host = this.shadowRoot.querySelector(".pin-host");
    if (!host) return;
    host.innerHTML = this._pinsHtml();
    this._bindPins();
  }

  _bindPins() {
    const host = this.shadowRoot.querySelector(".pin-host");
    if (!host) return;
    const save = (list) => this._set("pins", list);
    const refreshChip = (row, p) => {
      const el = row.querySelector("[data-pin-st]");
      if (!el) return;
      const [cls, txt] = this._pinStatus(p);
      el.className = `pin-st ${cls}`;
      el.textContent = txt;
    };
    host.querySelectorAll(".pin-row.user").forEach((row) => {
      const inp = row.querySelector('[data-pin="code"]');
      inp.addEventListener("change", () => this._redrawPins()); // Bereichsauswahl erscheint, sobald ein PIN gesetzt ist
      inp.addEventListener("input", () => {
        const list = this._pinList();
        const uid = row.dataset.uid;
        const code = inp.value.trim();
        const idx = list.findIndex((p) => p.type === "user" && p.user_id === uid);
        if (idx >= 0 && !code) list.splice(idx, 1);
        else if (idx >= 0) list[idx] = { ...list[idx], code, name: row.dataset.uname };
        else if (code) list.push({ id: `u_${uid}`.slice(0, 16), type: "user", user_id: uid, name: row.dataset.uname, code, start: null, end: null, enabled: true });
        save(list);
        refreshChip(row, code ? { type: "user", code } : null);
      });
    });
    host.querySelectorAll(".pin-row.guest").forEach((row) => {
      const i = Number(row.dataset.gi);
      row.querySelectorAll("[data-pin]").forEach((inp) => {
        const field = inp.dataset.pin;
        const ev = inp.type === "checkbox" || inp.type === "datetime-local" ? "change" : "input";
        inp.addEventListener(ev, () => {
          const list = this._pinList();
          if (!list[i]) return;
          list[i] = { ...list[i], [field]: inp.type === "checkbox" ? inp.checked : field === "code" || field === "name" ? inp.value : inp.value || null };
          save(list);
          row.classList.toggle("off", list[i].enabled === false);
          refreshChip(row, list[i]);
        });
      });
    });
    host.querySelectorAll("[data-pa]").forEach((b) =>
      b.addEventListener("click", () => {
        this._togglePinArea(...b.dataset.pa.split("|"));
        this._redrawPins();
      })
    );
    host.querySelectorAll("[data-pin-eye]").forEach((b) =>
      b.addEventListener("click", () => {
        const inp = b.parentElement.querySelector("input");
        inp.type = inp.type === "password" ? "text" : "password";
      })
    );
    host.querySelectorAll("[data-pin-dice]").forEach((b) =>
      b.addEventListener("click", () => {
        const used = new Set(this._pinList().map((p) => String(p.code)));
        let code;
        do {
          const a = new Uint32Array(1);
          crypto.getRandomValues(a);
          code = String(100000 + (a[0] % 900000));
        } while (used.has(code));
        const inp = b.parentElement.querySelector("input");
        inp.value = code;
        inp.type = "text";
        inp.dispatchEvent(new Event("input"));
      })
    );
    host.querySelectorAll("[data-pin-del]").forEach((b) =>
      b.addEventListener("click", () => {
        const list = this._pinList();
        list.splice(Number(b.dataset.pinDel), 1);
        save(list);
        this._redrawPins();
      })
    );
    host.querySelector("[data-pin-add]")?.addEventListener("click", () => {
      const list = this._pinList();
      list.push({ id: `g${Date.now().toString(36)}`.slice(0, 16), type: "guest", user_id: "", name: "", code: "", start: null, end: null, enabled: true });
      save(list);
      this._redrawPins();
      const names = this.shadowRoot.querySelectorAll('.pin-row.guest [data-pin="name"]');
      names[names.length - 1]?.focus();
    });
  }

  /** Verlauf: live aus den Attributen, ältere Einträge aus dem Speicher. */
  _events() {
    const live = Array.isArray(this._attrs().events) ? this._attrs().events : [];
    const old = this._data.events || [];
    if (!live.length) return old;
    const last = live[live.length - 1].time;
    return [...live, ...old.filter((e) => e.time < last)];
  }

  _logHtml() {
    const all = this._events();
    const groups = { all: null, alarm: ["triggered", "pending"], mode: ["armed", "disarmed", "arming"], warn: ["warning", "bypass", "household"] };
    const ev = all.filter((e) => !this._logAll || !groups[this._logFilter] || groups[this._logFilter].includes(e.type));
    const tone = { armed: "away", disarmed: "home", triggered: "alarm", pending: "pending", arming: "arming", warning: "pending", bypass: "pending", household: "pending" };
    const LIMIT = 6;
    const shown = this._logAll ? ev : ev.slice(0, LIMIT);
    return `<section class="box log-box">
      ${this._logAll ? `<div class="seg-ctl">${[["all", PT("Alle")], ["alarm", PT("Alarme")], ["mode", PT("Schaltungen")], ["warn", PT("Warnungen")]].map(([k, l]) => `<button class="${this._logFilter === k ? "on" : ""}" data-lf="${k}">${l}</button>`).join("")}</div>` : ""}
      ${shown.length ? `<ul class="log">${shown.map((e) => `<li><i class="dot t-${tone[e.type] || "info"}"></i><span>${pesc(e.message)}</span><time>${this._fmt(e.time)}</time></li>`).join("")}</ul>` : `<div class="emptybox">${pi("list")}<p>${PT("Keine Einträge.")}</p></div>`}
      ${all.length > LIMIT ? `<div class="log-more"><button class="btn ghost sm" data-log-all>${this._logAll ? PT("Weniger anzeigen") : PT("Alle {n} anzeigen", { n: all.length })}</button></div>` : ""}</section>`;
  }

  _redrawLog() {
    const host = this.shadowRoot.querySelector(".log-host");
    if (!host) return;
    const html = this._logHtml();
    if (host._html === html) return;
    host._html = html;
    host.innerHTML = html;
    host.querySelector("[data-log-all]")?.addEventListener("click", () => {
      this._logAll = !this._logAll;
      this._redrawLog();
    });
    host.querySelectorAll("[data-lf]").forEach((b) =>
      b.addEventListener("click", () => {
        this._logFilter = b.dataset.lf;
        this._redrawLog();
      })
    );
  }

  // --------------------------------------------------------------------- Info
  _resourceHtml() {
    const r = this._resource || { state: "pending", message: PT("Wird abgefragt …"), url: "/safe_home_static/safe-home-card.js" };
    const url = r.url || "/safe_home_static/safe-home-card.js";
    const badge = {
      ok: ["#34d399", PT("Eingetragen")],
      pending: ["#fbbf24", PT("Wird eingetragen")],
      yaml: ["#fbbf24", PT("Manuell nötig")],
      error: ["#ef2945", PT("Fehler")],
    }[r.state] || ["#64748b", r.state];
    const yaml = `lovelace:\n  resources:\n    - url: ${url}\n      type: module`;
    if (r.state === "ok" && customElements.get("safe-home-card"))
      return `<section class="box res-ok"><div class="res-line">${pi("check")}<span><b>${PT("Dashboard-Ressource eingetragen")}</b><small>${PT("Die Kartendatei ist eingetragen und in diesem Browser geladen – die Karten erscheinen zuverlässig.")}</small></span>
        <button class="btn ghost sm" data-res="copy">${pi("list")} ${PT("Adresse kopieren")}</button></div></section>`;
    return this._section(
      PT("Dashboard-Ressource"),
      PT("Damit die Safe-Home-Karten beim Start der App zuverlässig erscheinen, muss die Kartendatei als Ressource eingetragen sein."),
      `<div class="res">
        <span class="pill" style="--tone:${badge[0]}">${pesc(badge[1])}</span>
        <p>${pesc(r.message || "")}</p>
      </div>
      <div class="res-url"><code>${pesc(url)}</code><span class="muted">${PT("Typ: JavaScript-Modul")}</span></div>
      ${r.state === "yaml" ? `<pre class="yaml">${pesc(yaml.replace(/\\n/g, "\n"))}</pre>` : ""}
      <div class="tests">
        ${r.state !== "yaml" ? `<button class="btn primary" data-res="register">${pi("refresh")} ${PT("Jetzt eintragen")}</button>` : ""}
        <button class="btn soft" data-res="copy">${pi("list")} ${PT("Adresse kopieren")}</button>
        <a class="btn soft" href="/config/lovelace/resources">${pi("ext")} ${PT("Ressourcen öffnen")}</a>
      </div>
      ${this._loadStatusHtml()}
      <p class="muted small-note">${PT("Manuell: Einstellungen → Dashboards → ⋮ (oben rechts) → Ressourcen → „Ressource hinzufügen“, Adresse oben eintragen, Typ „JavaScript-Modul“. Ist der Menüpunkt nicht sichtbar, im Benutzerprofil den „Erweiterten Modus“ einschalten.")}</p>`
    );
  }

  _loadStatusHtml() {
    const defined = !!customElements.get("safe-home-card");
    const tone = defined ? "#34d399" : "#ef2945";
    const text = defined
      ? PT("Kartendatei ist in diesem Browser geladen.")
      : PT("Kartendatei ist in diesem Browser nicht geladen – bitte Seite neu laden. Bleibt das so, die Adresse oben im Browser öffnen und prüfen, ob die Datei erreichbar ist.");
    return `<div class="loadstate"><i style="background:${tone}"></i><span>${pesc(text)}</span></div>`;
  }

  // ------------------------------------------------------------ Android-Widget
  _widgetOpts() {
    if (!this._wOpts) {
      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem("safe_home_widget_opts") || "{}") || {};
      } catch (e) {
        saved = {};
      }
      this._wOpts = { people: true, sensors: true, background: true, ...saved };
    }
    return this._wOpts;
  }

  /** Jinja-Template für das Template-Widget der Android Companion App (Stil der Kompakt-Karte). */
  _widgetTemplate() {
    const o = this._widgetOpts();
    const e = this._data.entity_id || "alarm_control_panel.safe_home";
    const q = (t) => String(t).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const L = (t) => q(PT(t));
    const lines = [
      `{#- ${PT("Safe Home – Android-Widget im Stil der Kompakt-Karte")} -#}`,
      `{%- set e = '${e}' -%}`,
      `{%- set s = states(e) -%}`,
      `{%- set info = {`,
      `  'disarmed': ['#34d399', '🏠', '${L("Zuhause")}', '${L("Alarmanlage unscharf")}'],`,
      `  'armed_away': ['#ffba5e', '🛡️', '${L("Unterwegs")}', '${L("Alle Sensoren scharf")}'],`,
      `  'armed_night': ['#a78bfa', '🌙', '${L("Nacht")}', '${L("Nachtsensoren scharf")}'],`,
      `  'arming': ['#3b7bff', '⏳', '${L("Wird scharf")}', '${L("Ausgangsverzögerung")}'],`,
      `  'pending': ['#fbbf24', '⚠️', '${L("Bitte entschärfen")}', '${L("Eingangsverzögerung")}'],`,
      `  'triggered': ['#ef2945', '🚨', 'ALARM', '${L("Einbruch erkannt")}'],`,
      `} -%}`,
      `{%- set i = info.get(s, ['#64748b', '❔', '${L("Nicht verfügbar")}', '${L("Integration prüfen")}']) -%}`,
      `{%- set mode = state_attr(e, 'mode') -%}`,
      `{%- set target = state_attr(e, 'arming_target') -%}`,
      `{%- set sub = i[3] -%}`,
      `{%- if s in ['pending', 'triggered'] and state_attr(e, 'trigger_cause') -%}{%- set sub = state_attr(e, 'trigger_cause') -%}{%- endif -%}`,
      `{%- if s == 'triggered' and state_attr(e, 'silent_alarm') -%}{%- set sub = sub ~ ' · ${L("Stiller Alarm")}' -%}{%- endif -%}`,
      `{%- if s in ['arming', 'pending'] and state_attr(e, 'delay_until') -%}{%- set sub = sub ~ ' · ${L("bis")} ' ~ (as_timestamp(state_attr(e, 'delay_until')) | timestamp_custom('%H:%M:%S')) -%}{%- endif -%}`,
      `{%- if s == 'disarmed' and state_attr(e, 'auto_arm_pending') -%}{%- set sub = '${L("Alle weg – scharf in Kürze")}' -%}{%- endif -%}`,
      `{%- set active = 'home' if s == 'disarmed' else ('away' if s == 'armed_away' or (s == 'arming' and target == 'away') or (s in ['pending', 'triggered'] and mode == 'away') else ('night' if s == 'armed_night' or (s == 'arming' and target == 'night') or (s in ['pending', 'triggered'] and mode == 'night') else '')) -%}`,
      `{%- set modes = [['home', '#34d399', '${L("Zuhause")}'], ['away', '#ffba5e', '${L("Unterwegs")}'], ['night', '#a78bfa', '${L("Nacht")}']] -%}`,
      o.background ? `<p style="background-color:#0b2463; color:#eef3ff">` : `<p>`,
      `<small><font color="#9fb1d9"><b>SAFE HOME</b></font></small><br>`,
      `<big><big><font color="{{ i[0] }}"><b>{{ i[1] }} {{ i[2] }}</b></font></big></big><br>`,
      `<small><font color="#9fb1d9">{{ sub }}</font></small><br>`,
      `{%- for m in modes %}<font color="{{ m[1] if m[0] == active else '#64748b' }}">{{ '<b>● ' ~ m[2] ~ '</b>' if m[0] == active else '○ ' ~ m[2] }}</font>{% if not loop.last %}&nbsp;&nbsp;&nbsp;{% endif %}{% endfor %}`,
    ];
    // Zusatzzeile ohne Trenner am Anfang zusammensetzen (Listen sind in HA-Templates unveränderlich)
    if (o.people || o.sensors) {
      lines.push(`{%- set extra = '' -%}`);
      if (o.people)
        lines.push(
          `{%- set p = state_attr(e, 'persons') or [] -%}{%- if p | count > 0 -%}{%- set extra = '👤 ' ~ (state_attr(e, 'people_home') or 0) ~ '/' ~ (p | count) ~ ' ${q(PT("zuhause"))}' -%}{%- endif -%}`
        );
      if (o.sensors)
        lines.push(
          `{%- set os = state_attr(e, 'open_sensors') or [] -%}{%- set part = ('<font color="#fbbf24">🚪 ' ~ (os | count) ~ ' ${q(PT("offen"))}</font>') if os | count > 0 else '<font color="#34d399">✓ ${q(PT("alles zu"))}</font>' -%}{%- if s not in ['unavailable', 'unknown'] -%}{%- set extra = extra ~ ('&nbsp;&nbsp;·&nbsp;&nbsp;' if extra else '') ~ part -%}{%- endif -%}`
        );
      lines.push(`{%- if extra %}<br><small><font color="#9fb1d9">{{ extra }}</font></small>{% endif -%}`);
    }
    lines.push(`</p>`);
    return lines.join("\n");
  }

  _widgetHtml() {
    const o = this._widgetOpts();
    const tpl = this._widgetTemplate();
    const chk = (k, label) => `<label class="fb-check"><input type="checkbox" data-wopt="${k}" ${o[k] ? "checked" : ""}> ${label}</label>`;
    const steps = [
      PT("„Template kopieren“ tippen."),
      PT("In der Companion App: Startbildschirm lange gedrückt halten → Widgets → Home Assistant → „Template“ auf den Startbildschirm ziehen."),
      PT("Das kopierte Template in das Feld „Template“ einfügen – darunter erscheint die Vorschau. Als Design „Transparent“ oder ein dunkles Design wählen, falls angeboten."),
      PT("Speichern. Ändern lässt sich das Widget später unter Einstellungen → Companion App → Widgets verwalten."),
    ];
    return this._section(
      PT("Android-Widget (Companion App)"),
      PT("Erzeugt ein Template-Widget im Stil der Kompakt-Karte für den Android-Startbildschirm: Zustand, Hinweis und die drei Modi – der aktive ist hervorgehoben."),
      `<div class="wgen">
        <div class="wgen-l">
          <div class="fb-checks">${chk("people", PT("Personen zuhause"))}${chk("sensors", PT("Offene Sensoren"))}${chk("background", PT("Dunkelblauer Hintergrund"))}</div>
          <div class="wprev-h">${PT("Vorschau")}</div>
          <div class="wphone"><div class="wwidget" data-wprev>${this._wPreview ?? `<span class="muted">${PT("Vorschau wird geladen …")}</span>`}</div></div>
          <p class="muted small-note">${PT("Die Vorschau wird von deinem Home Assistant berechnet – so sieht es auch im Widget aus. Schrift und Abstände hängen vom Startbildschirm ab.")}</p>
        </div>
        <div class="wgen-r">
          <div class="wprev-h">${PT("Template")}</div>
          <textarea class="fb wtpl" readonly spellcheck="false" rows="12">${pesc(tpl)}</textarea>
          <div class="tests"><button class="btn primary" data-wcopy>${pi("list")} ${PT("Template kopieren")}</button></div>
          <ol class="wsteps">${steps.map((t) => `<li>${pesc(t)}</li>`).join("")}</ol>
          <p class="muted small-note">${PT("Tippen auf das Widget aktualisiert es. Für sofortige Aktualisierung im Hintergrund der Companion App den Benachrichtigungszugriff erlauben. Zum Schalten der Modi kannst du zusätzlich Button-Widgets mit den Aktionen alarm_control_panel.alarm_arm_away / alarm_arm_night / alarm_disarm anlegen.")}</p>
        </div>
      </div>`,
      "",
      { coll: true, id: "widget", sum: () => PT("Template-Widget im Stil der Kompakt-Karte für den Android-Startbildschirm") }
    );
  }

  /** Nur die Formatierungen zulassen, die auch das Android-Widget kennt. */
  _wSanitize(html) {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const allowed = { P: ["style"], BR: [], B: [], STRONG: [], BIG: [], SMALL: [], FONT: ["color"], I: [] };
    const walk = (node) => {
      for (const ch of [...node.childNodes]) {
        if (ch.nodeType === 1) {
          if (!allowed[ch.tagName]) {
            ch.replaceWith(...ch.childNodes);
            continue;
          }
          for (const a of [...ch.attributes]) if (!allowed[ch.tagName].includes(a.name)) ch.removeAttribute(a.name);
          if (ch.hasAttribute("style")) {
            const keep = ch.getAttribute("style").split(";").map((x) => x.trim()).filter((x) => /^(background-color|color|text-align)\s*:\s*[#\w\s(),.%-]+$/i.test(x));
            ch.setAttribute("style", keep.join(";"));
          }
          walk(ch);
        } else if (ch.nodeType !== 3) ch.remove();
      }
    };
    const root = doc.body.firstElementChild;
    walk(root);
    return root.innerHTML;
  }

  _wStartPreview() {
    this._wStopPreview();
    const conn = this._hass?.connection;
    const box = () => this.shadowRoot.querySelector("[data-wprev]");
    if (!conn?.subscribeMessage) {
      this._wPreview = `<span class="muted">${PT("Keine Vorschau verfügbar – teste das Template unter Entwicklerwerkzeuge → Template.")}</span>`;
      if (box()) box().innerHTML = this._wPreview;
      return;
    }
    const token = (this._wToken = (this._wToken || 0) + 1);
    conn
      .subscribeMessage(
        (msg) => {
          if (token !== this._wToken) return;
          this._wPreview = msg?.error ? `<span class="werr">${pesc(msg.error)}</span>` : this._wSanitize(String(msg?.result ?? ""));
          if (box()) box().innerHTML = this._wPreview;
        },
        { type: "render_template", template: this._widgetTemplate(), report_errors: true }
      )
      .then((unsub) => {
        if (token === this._wToken) this._wUnsub = unsub;
        else unsub();
      })
      .catch((err) => {
        this._wPreview = `<span class="werr">${pesc(err?.message || err)}</span>`;
        if (box()) box().innerHTML = this._wPreview;
      });
  }

  _wStopPreview() {
    this._wToken = (this._wToken || 0) + 1;
    if (this._wUnsub) {
      try {
        this._wUnsub();
      } catch (e) {
        /* ignore */
      }
      this._wUnsub = null;
    }
  }

  _bindWidget(root) {
    root.querySelectorAll("[data-wopt]").forEach((cb) =>
      cb.addEventListener("change", () => {
        const o = this._widgetOpts();
        o[cb.dataset.wopt] = cb.checked;
        this._store("safe_home_widget_opts", JSON.stringify(o));
        const ta = this.shadowRoot.querySelector(".wtpl");
        if (ta) ta.value = this._widgetTemplate();
        this._wStartPreview();
      })
    );
    root.querySelector("[data-wcopy]")?.addEventListener("click", async () => {
      const text = this._widgetTemplate();
      try {
        await navigator.clipboard.writeText(text);
        this._showToast(PT("Template kopiert – jetzt im Widget einfügen"), "ok");
      } catch (err) {
        const ta = this.shadowRoot.querySelector(".wtpl");
        ta?.focus();
        ta?.select();
        this._showToast(PT("Kopieren nicht möglich – Text ist markiert, bitte manuell kopieren"), "err");
      }
    });
    this._wStartPreview();
  }

  _infoHtml() {
    return `
      ${this._widgetHtml()}
      ${this._resourceHtml()}
      <section class="box about">
        <img src="${this._draft?.ui_theme === "ha" || this.hasAttribute("data-ha") ? P_LOGO_COLOR : P_LOGO}" alt="" class="biglogo">
        <h2>Safe Home</h2>
        <p class="muted">${PT("Version")} ${pesc(this._data.version || PANEL_VERSION)}</p>
        <p>${PT("Die Alarmanlage für Home Assistant – weitestgehend automatisch.")}</p>
        <div class="links">
          <a class="btn soft" href="https://github.com/digital7even/safe_home" target="_blank" rel="noopener">${pi("ext")} ${PT("Dokumentation")}</a>
          <a class="btn soft" href="https://github.com/digital7even/safe_home/issues" target="_blank" rel="noopener">${pi("ext")} ${PT("Problem melden")}</a>
          <a class="btn soft" href="/config/integrations/integration/safe_home">${pi("ext")} Integration</a>
          <a class="btn soft" href="/config/integrations/dashboard/add?domain=safe_home">${pi("plus")} ${PT("Weitere Instanz")}</a>
        </div>
        <p class="thanks">${P_LANG === "de" ? `Mit <span class="heart">❤️</span> entwickelt in Deutschland` : `Made with <span class="heart">❤️</span> in Germany`}<br><a href="https://github.com/digital7even" target="_blank" rel="noopener">Digital7even</a></p>
      </section>`;
  }

  // ------------------------------------------------------------- Formulare
  _formSchema(key) {
    const o = this._draft;
    const hide = this._hideOff();
    const S = {
      battery: [{ name: "battery_threshold", selector: { number: { min: 5, max: 90, step: 5, mode: "slider", unit_of_measurement: "%" } } }],
      sensor_behaviour: [
        {
          name: "open_sensor_policy",
          selector: {
            select: {
              mode: "list",
              options: [
                { value: "bypass", label: PT("Überbrücken und melden – wird überwacht, sobald er geschlossen ist") },
                { value: "block", label: PT("Scharfschalten verhindern und melden") },
              ],
            },
          },
        },
      ],
      lights: [
        { name: "sirens", selector: ents(["siren", "switch", "input_boolean", "script"]) },
        { name: "alarm_lights", selector: ents("light") },
      ],
      alarm_time: [
        { type: "grid", name: "", schema: [{ name: "trigger_time", selector: { duration: {} } }, { name: "siren_duration", selector: { duration: {} } }] },
      ],
      cameras: [{ name: "cameras", selector: ents("camera") }],
      tts: [{ type: "grid", name: "", schema: [{ name: "tts_entity", selector: ents("tts", false) }, { name: "media_players", selector: ents("media_player") }] }],
      alexa: o.alexa_enabled || !hide ? [{ name: "alexa_devices", selector: { entity: { multiple: true, filter: [{ domain: "media_player", integration: "alexa_media" }] } } }] : [],
      tts_repeat: [{ name: "tts_entry_repeat", selector: { number: { min: 0, max: 60, step: 5, mode: "box", unit_of_measurement: "s" } } }],
      presence: [{ name: "persons", selector: ents(["person", "device_tracker"]) }],
      presence_adv: [{ name: "auto_arm_delay", selector: sec() }],
      night: [
        { type: "grid", name: "", schema: [{ name: "night_start", selector: { time: {} } }, { name: "night_end", selector: { time: {} } }] },
      ],
      night_adv: [{ name: "night_rearm_delay", selector: { number: { min: 0, max: 240, step: 1, mode: "box", unit_of_measurement: "min" } } }],
      siren_adv: [
        ...(o.siren_time_enabled || !hide
          ? [{ type: "grid", name: "", schema: [{ name: "siren_time_start", selector: { time: {} } }, { name: "siren_time_end", selector: { time: {} } }] }]
          : []),
      ],
      vacation: [
        { name: "vacation_lights", selector: ents(["light", "switch"]) },
        { type: "grid", name: "", schema: [{ name: "vacation_start", selector: { time: {} } }, { name: "vacation_end", selector: { time: {} } }] },
        { name: "vacation_covers", selector: ents("cover") },
        ...((o.vacation_covers || []).length || !hide
          ? [{ type: "grid", name: "", schema: [{ name: "vacation_cover_open", selector: { time: {} } }, { name: "vacation_cover_close", selector: { time: {} } }] }]
          : []),
      ],
      security_adv: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "code_max_attempts", selector: { number: { min: 0, max: 20, step: 1, mode: "box" } } },
            { name: "code_lockout_minutes", selector: { number: { min: 1, max: 120, step: 1, mode: "box", unit_of_measurement: "min" } } },
          ],
        },
      ],
    };
    return S[key];
  }

  _mountForms() {
    this.shadowRoot.querySelectorAll(".formhost").forEach((host) => {
      const key = host.dataset.form;
      const schema = this._formSchema(key);
      if (!schema || !schema.length) {
        host.hidden = true;
        return;
      }
      const toForm = () => {
        const o = { ...this._draft, name: this._title };
        for (const k of DURATION_KEYS) if (k in o) o[k] = toDur(o[k]);
        return o;
      };
      const data = this._hasForm ? toForm() : { ...this._draft, name: this._title };
      if (this._hasForm) {
        const f = document.createElement("ha-form");
        f.hass = this._hass;
        f.data = data;
        f.schema = schema;
        const changed = (n) => n in (this._data?.defaults || {}) && !NOT_A_SETTING.has(n) && !this._sameAsDefault(n);
        f.computeLabel = (s) => (LABELS[s.name] ? PT(LABELS[s.name]) : s.name) + (changed(s.name) ? " ●" : "");
        f.computeHelper = (s) => {
          const h = HELPERS[s.name] ? PT(HELPERS[s.name]) : "";
          const dv = changed(s.name) ? PT("Standard: {v}", { v: this._fmtDefault(s.name) }) : "";
          return [h, dv].filter(Boolean).join(" · ") || undefined;
        };
        f.computeError = (err, s) => this._errors[s?.name] || err;
        const errs = {};
        for (const k of Object.keys(this._errors)) errs[k] = this._errors[k];
        f.error = errs;
        f.addEventListener("value-changed", (ev) => {
          const v = ev.detail.value;
          for (const name of flatNames(schema)) {
            const nv = DURATION_KEYS.includes(name) ? fromDur(v[name]) : v[name];
            const ov = name === "name" ? this._title : this._draft[name];
            if (JSON.stringify(nv ?? null) !== JSON.stringify(ov ?? null)) this._set(name, nv ?? (Array.isArray(ov) ? [] : nv));
          }
          f.data = toForm();
          if (JSON.stringify(flatNames(this._formSchema(key))) !== f._shSig) return this._render();
          f.schema = [...schema];
          this._paintDevs(host, schema);
          if (["tts", "alexa"].includes(key)) this._refreshTtsHint();
          if (key === "lights") this._refreshSirenSummary();
          if (["presence", "presence_adv", "night", "night_adv"].includes(key)) this._refreshRules();
        });
        f._shSig = JSON.stringify(flatNames(schema));
        host.appendChild(f);
        this._forms.push(f);
        this._paintDevs(host, schema);
      } else {
        host.innerHTML = fallbackForm(schema, data, this._errors);
        this._paintDevs(host, schema);
        host.querySelectorAll("[data-f]").forEach((inp) =>
          inp.addEventListener("change", () => {
            this._set(inp.dataset.f, readFallback(inp, this._draft[inp.dataset.f]));
            if (JSON.stringify(flatNames(this._formSchema(key))) !== JSON.stringify(flatNames(schema))) return this._render();
            if (["tts", "alexa"].includes(key)) this._refreshTtsHint();
            if (key === "lights") this._refreshSirenSummary();
            if (["presence", "presence_adv", "night", "night_adv"].includes(key)) this._refreshRules();
          })
        );
      }
    });
  }

  /** Liste „geändert – Standard: …“ unter einem Formular (mit Zurücksetzen). */
  _paintDevs(host, schema) {
    let box = host.nextElementSibling?.classList?.contains("devs-host") ? host.nextElementSibling : null;
    if (!box) {
      box = document.createElement("div");
      box.className = "devs-host";
      host.after(box);
    }
    box.innerHTML = this._devsHtml(schema);
    box.querySelectorAll("[data-reset]").forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.dataset.reset;
        this._set(k, clone(this._data.defaults[k]));
        this._render();
      })
    );
  }

  _refreshRules() {
    const el = this.shadowRoot.querySelector(".rules");
    if (el) el.innerHTML = this._rulesHtml();
  }

  _refreshSirenSummary() {
    if (!!this.shadowRoot.querySelector(".siren-sum") !== !!this._sirenSummaryHtml()) this._render();
  }

  _bindTab(tab) {
    const root = this.shadowRoot;
    const each = (sel, fn) => root.querySelectorAll(sel).forEach((b) => b.addEventListener("click", () => fn(b)));
    // Liste einer Option umschalten und neu zeichnen
    const flip = (key, v, def = []) => {
      const set = new Set(Array.isArray(this._draft[key]) ? this._draft[key] : def);
      set.has(v) ? set.delete(v) : set.add(v);
      this._set(key, [...set]);
      this._render();
    };
    this._forms = [];
    this._mountForms();
    this._bindSections(root);
    this._bindAdv(root);
    each("[data-modtoggle]", (b) => this._modToggle(b.dataset.modtoggle));
    each("[data-go]", (b) => this._goto(...b.dataset.go.split("#")));
    each("[data-opt]", (b) => {
      this._set(b.dataset.opt, !this._val(b.dataset.opt));
      this._render();
    });
    each("[data-parea]", (b) => flip("pin_areas_off", b.dataset.parea));
    each("[data-muted]", (b) => flip("siren_excluded_sensors", b.dataset.muted));
    each("[data-smode]", (b) => flip("siren_modes", b.dataset.smode, ["away", "night"]));
    each("[data-delayed]", (b) => this._toggleSensor("delayed_sensors", b.dataset.delayed));
    each("[data-sw]", (b) => this._toggleSensor(b.dataset.sw, b.dataset.eid));
    each("[data-del]", (b) => this._removeSensor(b.dataset.del, b.dataset.delarea));
    each("[data-senopen]", (b) => {
      this._senOpen = this._senOpen === b.dataset.senopen ? null : b.dataset.senopen;
      this._render();
    });
    this._bindTypes(root);
    this._bindAliases(root);
    root.querySelectorAll("[data-alias]").forEach((i) => i.addEventListener("change", () => this._render()));
    if (tab === "house" || (tab === "zones" && this._zoneId)) this._bindAddSensor(root);
    if (tab === "house") {
      this._bindWeek();
      root.querySelector("details.explain")?.addEventListener("toggle", (e) => (this._explainOpen = e.target.open));
      root.querySelector("[data-mainname]")?.addEventListener("input", (e) => this._set("name", e.target.value));
      root.querySelectorAll("[data-marea]").forEach((b) =>
        b.addEventListener("click", () => {
          const v = b.dataset.marea;
          this._mainOwn = v === "own";
          if (v !== "own") this._set("main_area", v);
          this._render();
          if (v === "own") this.shadowRoot.querySelector("[data-mareaname]")?.focus();
        })
      );
      root.querySelector("[data-mareaname]")?.addEventListener("change", (e) => {
        const n = e.target.value.replace(/[<>&"'`{}]/g, "").trim();
        const l = n.toLowerCase();
        this._set("main_area", !n || l === "haus" || l === "house" ? "house" : l === "wohnung" || l === "apartment" ? "apartment" : n);
        this._mainOwn = false;
        this._render();
      });
      root.querySelectorAll("[data-delay]").forEach((inp) =>
        inp.addEventListener("input", () => {
          this._set(inp.dataset.delay, inp.value === "" ? 0 : Math.max(0, Math.min(3600, Math.round(Number(inp.value) || 0))));
          this._refreshTimeline();
        })
      );
      const search = root.querySelector(".search input");
      search?.addEventListener("input", () => {
        this._search = search.value;
        const pos = search.selectionStart;
        this._render();
        const s2 = this.shadowRoot.querySelector(".search input");
        s2?.focus();
        s2?.setSelectionRange(pos, pos);
      });
      each("[data-suggest]", () => {
        for (const e of this._suggestions()) {
          const dc = this._hass.states[e].attributes.device_class;
          this._toMain(e, dc === "door" && /haust|front|eingang|entry/i.test(e + this._name(e)));
        }
        delete this._errors.base;
        this._render();
      });
    }
    if (tab === "zones") {
      this._bindZones(root);
      root.querySelectorAll(".zl-host").forEach((h) => this._bindZoneList(h));
      root.querySelectorAll(".zb-host").forEach((h) => this._bindZoneToggle(h));
    }
    if (tab === "messages") {
      this._bindMatrix();
      this._bindPhones();
      this._bindHousehold(root);
      this._bindTemplates(root);
      root.querySelector(".wa-info")?.addEventListener("toggle", (e) => (this._waInfoOpen = e.target.open));
      root.querySelectorAll(".wa-row [data-wa]").forEach((inp) => {
        const i = Number(inp.closest(".wa-row").dataset.i);
        const ev = inp.tagName === "SELECT" || inp.type === "checkbox" ? "change" : "input";
        inp.addEventListener(ev, () => this._waUpdate(i, inp.dataset.wa, inp.type === "checkbox" ? inp.checked : inp.value));
      });
      each("[data-wa-del]", (b) => {
        const list = [...(this._draft.whatsapp_recipients || [])];
        list.splice(Number(b.dataset.waDel), 1);
        this._set("whatsapp_recipients", list);
        this._render();
      });
      each("[data-wa-add]", () => {
        const list = [...(this._draft.whatsapp_recipients || [])];
        list.push({ name: "", phone: "", apikey: "", delay: list.length ? 5 : 0 });
        this._set("whatsapp_recipients", list);
        this._render();
        const rows = this.shadowRoot.querySelectorAll(".wa-row");
        rows[rows.length - 1]?.querySelector('[data-wa="name"]')?.focus();
      });
    }
    if (tab === "people") {
      this._bindPins();
      each("[data-pins-on]", () => {
        this._set("pins_enabled", this._draft.pins_enabled === false);
        this._render();
      });
    }
    if (tab === "overview") {
      root.querySelectorAll(".st-host").forEach((h) => this._bindState(h));
      root.querySelectorAll(".zl-host").forEach((h) => this._bindZoneList(h));
      this._redrawLog();
      each("[data-test]", (b) => this._test(b.dataset.test));
      this._bindDrill();
      this._refreshDrill();
      this._bindReports();
      this._bindLook(root);
      this._repSig = JSON.stringify(this._reports().map((r) => [r.id, r.end, (r.steps || []).length, r.image]));
    }
    if (tab !== "info") this._wStopPreview();
    if (tab === "info") {
      this._bindWidget(root);
      root.querySelector('[data-res="register"]')?.addEventListener("click", async (e) => {
        e.currentTarget.disabled = true;
        await this._loadResource(true);
        this._showToast(this._resource.state === "ok" ? PT("Ressource eingetragen") : this._resource.message, this._resource.state === "ok" ? "ok" : "err");
        this._render();
      });
      root.querySelector('[data-res="copy"]')?.addEventListener("click", async () => {
        const url = this._resource?.url || "/safe_home_static/safe-home-card.js";
        try {
          await navigator.clipboard.writeText(url);
          this._showToast(PT("Adresse kopiert"), "ok");
        } catch (err) {
          this._showToast(url, "ok");
        }
      });
    }
  }

  _bindAddSensor(root) {
    const addhost = root.querySelector(".addhost:not(.hh-add)");
    if (!addhost) return;
    if (this._hasForm) {
      const f = document.createElement("ha-form");
      f.hass = this._hass;
      f.data = {};
      f.schema = [{ name: "add", selector: { entity: { domain: "binary_sensor" } } }];
      f.computeLabel = () => PT("Sensor hinzufügen");
      f.addEventListener("value-changed", (ev) => ev.detail.value.add && this._addSensor(ev.detail.value.add));
      addhost.appendChild(f);
    } else {
      addhost.innerHTML = `<input class="fb" list="sh-bs" placeholder="${PT("binary_sensor.… hinzufügen")}"><datalist id="sh-bs">${Object.keys(this._hass.states)
        .filter((e) => e.startsWith("binary_sensor."))
        .map((e) => `<option value="${pesc(e)}">`)
        .join("")}</datalist>`;
      addhost.querySelector("input").addEventListener("change", (e) => this._addSensor(e.target.value.trim()));
    }
  }

  _updateLive() {
    if (!this._data) return;
    // Schalter „Anwesenheit“/„Nachtzeit“ geändert -> ein-/ausgeblendete Felder anpassen
    if (this._lastVis !== undefined && this._visSig() !== this._lastVis) return this._render();
    const root = this.shadowRoot;
    const live = (sel, html, bind) =>
      root.querySelectorAll(sel).forEach((h) => {
        if (h._html === html) return;
        const first = h._html === undefined;
        h._html = html;
        if (first && h.innerHTML === html) return;
        h.innerHTML = html;
        bind?.(h);
      });
    if (root.querySelector(".st-host")) live(".st-host", this._stateHtml(), (h) => this._bindState(h));
    if (root.querySelector(".zl-host")) live(".zl-host", this._zoneListHtml(), (h) => this._bindZoneList(h));
    const z = this._zones().find((x) => x.id === this._zoneId);
    if (z) live(".zb-host", this._zoneBtnHtml(z), (h) => this._bindZoneToggle(h));
    this._redrawLog();
    const wk = root.querySelector(".wk");
    if (wk && wk.classList.contains("dis") !== this._presenceOn()) this._redrawWeek();
    root.querySelectorAll("[data-hhlive]").forEach((el) => {
      const html = this._hhChip(el.dataset.hhlive);
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    this._refreshModSwitches();
    const reps = JSON.stringify(this._reports().map((r) => [r.id, r.end, (r.steps || []).length, r.image]));
    if (root.querySelector(".rep-host") && reps !== this._repSig) {
      this._repSig = reps;
      this._redrawReports();
    }
    const probe = this._reports().find((r) => r.test);
    const psig = probe ? JSON.stringify([probe.id, probe.end, (probe.steps || []).length]) : "";
    if (psig !== this._probeSig) {
      this._probeSig = psig;
      if (probe?.end && this._data.drill?.active && this._data.drill.dry) this._data.drill = { active: false };
      this._redrawDrill();
    }
    for (const f of this._forms) f.hass = this._hass;
    root.querySelectorAll("[data-live]").forEach((el) => {
      const html = this._stateChip(el.dataset.live);
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    const st = this._hass.states[this._data.entity_id];
    const pill = root.querySelector(".top .pill");
    if (pill && st) {
      const info0 = STATE_PILL[st.state] || STATE_PILL.unknown;
      const info = { ...info0, l: PT(info0.l) };
      if (pill.textContent !== info.l) {
        pill.textContent = info.l;
        pill.style.setProperty("--tone", info.c);
      }
    }
  }

  _refreshTimeline() {
    const host = this.shadowRoot.querySelector(".tl-host");
    if (host) host.innerHTML = this._timelineHtml();
  }

  /** Anzeigename – mit eigenem Namen, wenn „Eigene Vorlagen festlegen“ an ist. */
  _name(eid) {
    if (this._draft?.custom_templates) {
      const alias = (this._draft.sensor_names || {})[eid];
      if (alias) return alias;
    }
    return this._rawName(eid);
  }
  _rawName(eid) {
    return this._hass.states[eid]?.attributes?.friendly_name || eid;
  }
  _bindAliases(root) {
    root.querySelectorAll("[data-alias]").forEach((inp) =>
      inp.addEventListener("input", () => {
        const names = { ...(this._draft.sensor_names || {}) };
        const v = inp.value.replace(/\s+/g, " ").trim();
        if (v) names[inp.dataset.alias] = v;
        else delete names[inp.dataset.alias];
        this._set("sensor_names", names);
        if (v && !this._draft.custom_templates) this._set("custom_templates", true); // eigene Namen gelten nur damit
      })
    );
  }
  _area(eid) {
    const h = this._hass;
    const ent = h.entities?.[eid];
    const id = ent?.area_id || (ent?.device_id ? h.devices?.[ent.device_id]?.area_id : null);
    return id ? h.areas?.[id]?.name : null;
  }
  _fmt(iso, full = false) {
    if (!iso) return "";
    const d = new Date(iso);
    const t = d.toLocaleTimeString(P_LOCALE, { hour: "2-digit", minute: "2-digit", ...(full ? { second: "2-digit" } : {}) });
    if (d.toDateString() === new Date().toDateString()) return full ? `${PT("Heute")} ${t}` : t;
    return `${d.toLocaleDateString(P_LOCALE, { day: "2-digit", month: "2-digit", ...(full ? { year: "numeric" } : {}) })} ${t}`;
  }
}

const STATE_PILL = {
  disarmed: { l: "Zuhause", c: "#34d399" },
  armed_away: { l: "Unterwegs", c: "#ffba5e" },
  armed_night: { l: "Nacht", c: "#a78bfa" },
  arming: { l: "Wird scharf", c: "#3b7bff" },
  pending: { l: "Eingangsverzögerung", c: "#fbbf24" },
  triggered: { l: "ALARM", c: "#ef2945" },
  unknown: { l: "Nicht verfügbar", c: "#64748b" },
};

function flatNames(schema) {
  const out = [];
  for (const s of schema) {
    if (s.schema) out.push(...flatNames(s.schema));
    else if (s.name) out.push(s.name);
  }
  return out;
}

async function ensureHaForm() {
  if (customElements.get("ha-form")) return true;
  try {
    const helpers = await window.loadCardHelpers?.();
    if (helpers) {
      for (const cfg of [{ type: "button", entity: "sun.sun" }, { type: "entities", entities: [] }]) {
        const card = await helpers.createCardElement(cfg);
        await card?.constructor?.getConfigElement?.();
        if (customElements.get("ha-form")) break;
      }
    }
  } catch (e) {
    /* Fallback unten */
  }
  try {
    await Promise.race([customElements.whenDefined("ha-form"), new Promise((_, rej) => setTimeout(rej, 4000))]);
    return true;
  } catch (e) {
    return false;
  }
}

// Einfache Eingabefelder, falls ha-form nicht verfügbar ist
function fallbackForm(schema, data, errors) {
  return schema
    .map((s) => {
      if (s.type === "grid" && Array.isArray(s.schema)) return `<div class="fb-grid">${fallbackForm(s.schema, data, errors)}</div>`;
      const label = pesc(LABELS[s.name] ? PT(LABELS[s.name]) : s.name);
      const v = data[s.name];
      const sel = s.selector || {};
      const err = errors[s.name] ? `<em class="fb-err">${pesc(errors[s.name])}</em>` : "";
      let input;
      if (sel.boolean) input = `<input type="checkbox" data-f="${s.name}" ${v ? "checked" : ""}>`;
      else if (sel.duration) input = `<input class="fb" type="number" min="0" step="1" data-f="${s.name}" value="${pesc(v)}" placeholder="s">`;
      else if (sel.number) input = `<input class="fb" type="number" min="${sel.number.min}" max="${sel.number.max}" data-f="${s.name}" value="${pesc(v)}">`;
      else if (sel.time) input = `<input class="fb" type="time" step="1" data-f="${s.name}" value="${pesc(v)}">`;
      else if (sel.select && sel.select.multiple && sel.select.mode === "list") {
        const cur = Array.isArray(v) ? v : [];
        input = `<span class="fb-checks">${sel.select.options
          .map((o) => `<label class="fb-check"><input type="checkbox" data-f="${s.name}" data-multi="${pesc(o.value)}" ${cur.includes(o.value) ? "checked" : ""}> ${pesc(o.label)}</label>`)
          .join("")}</span>`;
      } else if (sel.select && !sel.select.multiple)
        input = `<select class="fb" data-f="${s.name}">${sel.select.options.map((o) => `<option value="${pesc(o.value)}" ${o.value === v ? "selected" : ""}>${pesc(o.label)}</option>`).join("")}</select>`;
      else if (sel.entity || (sel.select && sel.select.multiple))
        input = `<input class="fb" data-f="${s.name}" data-list="${Array.isArray(v) || sel.select ? 1 : ""}" value="${pesc(Array.isArray(v) ? v.join(", ") : v || "")}" placeholder="${PT("Entitäten, durch Komma getrennt")}">`;
      else input = `<input class="fb" type="${sel.text?.type === "password" ? "password" : "text"}" data-f="${s.name}" value="${pesc(v)}">`;
      const tag = sel.select && sel.select.multiple && sel.select.mode === "list" ? "div" : "label"; // keine verschachtelten <label>
      return `<${tag} class="fb-row ${sel.boolean ? "inline" : ""}"><span>${label}</span>${input}${err}</${tag}>`;
    })
    .join("");
}
function flatSchema(schema) {
  const out = [];
  for (const s of schema) s.schema ? out.push(...flatSchema(s.schema)) : out.push(s);
  return out;
}
function readFallback(inp, old) {
  if (inp.dataset.multi !== undefined) {
    // Gruppe von Kästchen (Mehrfachauswahl)
    return [...inp.closest(".fb-checks").querySelectorAll("input[data-multi]")].filter((x) => x.checked).map((x) => x.dataset.multi);
  }
  if (inp.type === "checkbox") return inp.checked;
  if (inp.type === "number") return Number(inp.value);
  if (inp.dataset.list || Array.isArray(old))
    return inp.value.split(",").map((x) => x.trim()).filter(Boolean);
  return inp.value;
}

const PANEL_STYLE = `
:host{
  --sh-bg1:#071538; --sh-bg2:#0b2463; --sh-surface:rgba(255,255,255,.05); --sh-surface2:rgba(255,255,255,.09);
  --sh-line:rgba(160,190,255,.16); --sh-text:#eef3ff; --sh-muted:#9fb1d9; --sh-accent:#3b7bff;
  --sh-home:#34d399; --sh-away:#ffba5e; --sh-night:#a78bfa; --sh-pending:#fbbf24; --sh-alarm:#ef2945;
  display:block; height:100%; color:var(--sh-text); font-family:var(--ha-font-family-body, "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
}
/* Eigenes Design: HA-Formulare dunkel einfärben (im Home-Assistant-Design nicht) */
:host(:not([data-ha])){
  /* Home-Assistant-Formulare an das dunkle Design anpassen */
  --primary-color:#3b7bff; --accent-color:#3b7bff; --primary-text-color:#eef3ff; --secondary-text-color:#9fb1d9;
  --text-primary-color:#fff; --disabled-text-color:#64748b; --divider-color:rgba(160,190,255,.16);
  --card-background-color:#0f2560; --secondary-background-color:#0b1d4d; --primary-background-color:#071538;
  --input-fill-color:rgba(255,255,255,.06); --input-disabled-fill-color:rgba(255,255,255,.03); --input-ink-color:#eef3ff;
  --input-label-ink-color:#9fb1d9; --input-idle-line-color:rgba(160,190,255,.3); --input-hover-line-color:#9fb1d9;
  --input-dropdown-icon-color:#9fb1d9; --mdc-theme-primary:#3b7bff; --mdc-theme-surface:#0f2560; --mdc-theme-text-primary-on-background:#eef3ff;
  --mdc-text-field-fill-color:rgba(255,255,255,.06); --mdc-text-field-ink-color:#eef3ff; --mdc-text-field-label-ink-color:#9fb1d9;
  --mdc-select-fill-color:rgba(255,255,255,.06); --mdc-select-ink-color:#eef3ff; --mdc-select-label-ink-color:#9fb1d9;
  --mdc-checkbox-unchecked-color:#9fb1d9; --switch-checked-color:#3b7bff; --switch-unchecked-button-color:#cbd5e1; --switch-unchecked-track-color:#475569;
  --ha-card-background:#0f2560; --sidebar-selected-icon-color:#3b7bff;
  /* Neuere HA-Versionen: Formularfelder und Auswahllisten (sonst weißer Hintergrund mit heller Schrift) */
  --ha-color-form-background:#0b2463; --ha-color-form-background-hover:#123a9a; --ha-color-form-background-disabled:#091c4d;
  --ha-color-surface-default:#0b2463; --ha-color-surface-low:#091c4d; --ha-color-text-primary:#eef3ff; --ha-color-text-secondary:#9fb1d9;
  --input-outlined-idle-border-color:rgba(160,190,255,.3); --input-outlined-hover-border-color:#9fb1d9; --input-disabled-ink-color:#64748b;
  --mdc-select-container-color:#0b2463; --mdc-select-dropdown-icon-color:#9cc0ff; --mdc-theme-on-surface:#eef3ff;
  --md-sys-color-surface:#0b2463; --md-sys-color-surface-container:#0b2463; --md-sys-color-surface-container-low:#0b2463;
  --md-sys-color-surface-container-high:#0f2a6e; --md-sys-color-surface-container-highest:#123178; --md-sys-color-on-surface:#eef3ff;
  --md-sys-color-on-surface-variant:#9fb1d9; --md-menu-container-color:#0b2463; --md-list-container-color:#0b2463;
  --md-list-item-label-text-color:#eef3ff; --md-menu-item-label-text-color:#eef3ff;
  --wa-color-surface-default:#0b2463; --wa-color-surface-raised:#0b2463; --wa-color-surface-lowered:#091c4d;
  --wa-color-text-normal:#eef3ff; --wa-color-text-quiet:#9fb1d9;
  --paper-listbox-background-color:#0b2463; --paper-listbox-color:#eef3ff;
  --material-background-color:#0b2463; --material-body-text-color:#eef3ff; --lumo-base-color:#0b2463; --lumo-body-text-color:#eef3ff;
}
*{box-sizing:border-box}
.app{position:relative; min-height:100vh; min-height:100dvh; overflow:hidden;
  background:radial-gradient(90% 60% at 100% 0%, #123a9a 0%, transparent 60%), linear-gradient(160deg,var(--sh-bg2),var(--sh-bg1) 65%)}
.glow{position:absolute; top:-260px; right:-200px; width:640px; height:640px; background:radial-gradient(closest-side, rgba(59,123,255,.25), transparent); pointer-events:none}
.ic{width:20px; height:20px; flex:none}
.top{position:sticky; top:0; z-index:5; display:flex; align-items:center; gap:14px; padding:14px 24px; background:rgba(7,21,56,.72); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); border-bottom:1px solid var(--sh-line)}
.logo{width:40px; height:40px; object-fit:contain; filter:drop-shadow(0 3px 8px rgba(0,0,0,.45))}
.ttl{flex:1; min-width:0}
.ttl h1{margin:0; font-size:1.25rem; font-weight:800; letter-spacing:.2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
.ttl span{font-size:.8rem; color:var(--sh-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:block}
@media (max-width:520px){.top{gap:8px; padding:10px 10px 10px 8px} .top .logo{width:32px; height:32px} .ttl h1{font-size:1.05rem} .top .pill{padding:5px 10px; font-size:.75rem} .top .iconbtn{width:34px; height:34px}}
.pill{font-size:.78rem; font-weight:700; padding:6px 12px; border-radius:999px; color:var(--tone); background:color-mix(in srgb,var(--tone) 16%, transparent); border:1px solid color-mix(in srgb,var(--tone) 45%, transparent); white-space:nowrap}
.inst{appearance:none; background:var(--sh-surface); color:var(--sh-text); border:1px solid var(--sh-line); border-radius:10px; padding:8px 12px; font:inherit; font-size:.85rem}
.iconbtn{all:unset; cursor:pointer; display:grid; place-items:center; width:38px; height:38px; border-radius:10px; color:var(--sh-muted)}
.iconbtn:hover{background:var(--sh-surface2); color:var(--sh-text)}
.body{position:relative; display:grid; grid-template-columns:230px minmax(0,1fr); gap:24px; max-width:1240px; margin:0 auto; padding:24px 24px 120px}
.tabs{position:sticky; top:92px; align-self:start; display:flex; flex-direction:column; gap:4px}
.tab{all:unset; box-sizing:border-box; cursor:pointer; position:relative; display:flex; align-items:center; gap:12px; padding:11px 14px; border-radius:12px; color:var(--sh-muted); font-size:.92rem; font-weight:600}
.tab:hover{background:var(--sh-surface); color:var(--sh-text)}
.tab.active{background:linear-gradient(150deg,#3b7bff,#1d3fb8); color:#fff; box-shadow:0 6px 18px rgba(59,123,255,.35)}
.dot-err{position:absolute; right:12px; width:8px; height:8px; border-radius:50%; background:var(--sh-alarm)}
.body.narrow{grid-template-columns:minmax(0,1fr); padding:0 12px 120px; gap:12px}
.narrow .tabs{position:sticky; top:0; z-index:4; flex-direction:row; overflow-x:auto; gap:6px; padding:6px; margin:0 -12px; background:rgba(7,21,56,.8); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); scrollbar-width:none}
.narrow .tabs::-webkit-scrollbar{display:none}
.narrow .tab{flex:none; padding:9px 12px; font-size:.84rem}
.narrow .top{padding:10px 12px}
.app.is-narrow .top{position:relative}
.content{display:flex; flex-direction:column; gap:18px; min-width:0}
.box{background:rgba(255,255,255,.04); border:1px solid var(--sh-line); border-radius:20px; padding:20px}
.box-h{margin-bottom:16px}
.box-tg{all:unset; box-sizing:border-box; cursor:pointer; display:flex; align-items:center; gap:12px; width:100%; margin:0; border-radius:14px}
.box-tg:focus-visible{outline:2px solid #9cc0ff; outline-offset:4px}
.box-tt{flex:1; min-width:0}
.box-chev{flex:none; width:22px; height:22px; color:#9cc0ff; transition:transform .25s}
.box.coll{padding:0} .box.coll > .box-tg{padding:18px 20px}
.box.coll > .box-b{display:none; padding:0 20px 20px}
.box.coll.open > .box-b{display:block}
.box.coll.open > .box-tg{padding-bottom:14px}
.box.coll.open .box-chev{transform:rotate(180deg)}
.box.coll:not(.open) .box-tt p{display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden}
.box.coll:not(.open):hover{background:rgba(255,255,255,.06)}
@media (max-width:860px){ .box.coll > .box-tg{padding:15px 16px} .box.coll > .box-b{padding:0 14px 16px} }
.box-h h2{margin:0; font-size:1.05rem; font-weight:700}
.box-h p{margin:6px 0 0; font-size:.86rem; color:var(--sh-muted); line-height:1.5}
.muted{color:var(--sh-muted)} .pad{padding:16px}
.btn{all:unset; box-sizing:border-box; cursor:pointer; display:inline-flex; align-items:center; gap:8px; padding:10px 16px; border-radius:12px; font-size:.88rem; font-weight:700; white-space:nowrap}
.btn .ic{width:18px; height:18px}
.btn.primary{background:var(--sh-accent); color:#fff; box-shadow:0 6px 16px rgba(59,123,255,.35)}
.btn.primary[disabled]{opacity:.6; cursor:wait}
.btn.ghost{color:var(--sh-text); border:1px solid var(--sh-line)}
.btn.soft{background:rgba(59,123,255,.14); border:1px solid rgba(59,123,255,.4); color:#dbe7ff}
.btn.soft:hover{background:rgba(59,123,255,.25)}
.tiles{display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px}
.tile{all:unset; box-sizing:border-box; cursor:pointer; display:flex; flex-direction:column; gap:6px; padding:16px; border-radius:18px; background:rgba(255,255,255,.05); border:1px solid var(--sh-line)}
.tile .ic{color:#9cc0ff; width:22px; height:22px}
.tile b{font-size:1.8rem; font-weight:800; line-height:1.1} .tile b.sm{font-size:1.1rem; padding:8px 0 4px}
.tile span{font-size:.8rem; color:var(--sh-muted)}
.tile.warn{border-color:rgba(251,191,36,.45); background:rgba(251,191,36,.08)} .tile.warn .ic{color:var(--sh-pending)}
.hints{display:flex; flex-direction:column; gap:8px}
.hint{all:unset; box-sizing:border-box; cursor:pointer; display:flex; align-items:center; gap:12px; padding:12px 14px; border-radius:14px; background:rgba(251,191,36,.08); border:1px solid rgba(251,191,36,.3); font-size:.88rem; color:#fde68a}
.hint span{flex:1} .hint .go{opacity:.6; width:16px; height:16px}
.allgood{display:flex; align-items:center; gap:10px; color:#a7f3d0} .allgood .ic{color:var(--sh-home)}
.toolbar{display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:12px}
.search{display:flex; align-items:center; gap:8px; padding:0 12px; height:44px; border-radius:12px; background:var(--sh-surface); border:1px solid var(--sh-line); color:var(--sh-muted); min-width:200px; flex:1}
.search input{all:unset; flex:1; color:var(--sh-text); font-size:.9rem}
.addhost{flex:1; min-width:240px}
.counts{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px}
.chip{font-size:.75rem; font-weight:600; padding:5px 10px; border-radius:999px; background:var(--sh-surface2); color:#c7d6ff}
.stable{border:1px solid var(--sh-line); border-radius:16px; overflow:hidden}
.shead,.srow{display:grid; grid-template-columns:minmax(0,2fr) 170px minmax(96px,.8fr) 84px 84px 84px 44px; align-items:center; gap:8px; padding:10px 14px}
.shead{font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; color:var(--sh-muted); background:rgba(255,255,255,.03)}
.shead span{display:flex; align-items:center; gap:6px; justify-content:center} .shead span:first-child,.shead span:nth-child(2),.shead span:nth-child(3){justify-content:flex-start}
.shead .ic{width:15px; height:15px}
.srow{border-top:1px solid var(--sh-line)}
.srow:hover{background:rgba(255,255,255,.025)}
.s-name{display:flex; align-items:center; gap:12px; min-width:0}
.s-name > .ic{color:#9cc0ff}
.s-name div{display:flex; flex-direction:column; min-width:0}
.s-name b{font-size:.9rem; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
.s-name small{font-size:.72rem; color:var(--sh-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
.s-sw,.s-del{display:flex; justify-content:center}
.shead.has-area,.srow.has-area{grid-template-columns:minmax(0,1.4fr) 156px 86px minmax(150px,1.2fr) 60px 60px 68px 38px; gap:6px}
.srow.has-area .fb{font-size:.8rem; padding:7px 6px}
.shead.has-area span{font-size:.66rem; letter-spacing:.6px} .shead.has-area span:nth-child(4){justify-content:flex-start} .shead.has-area .ic{display:none}
.s-type.fb{padding:7px 8px; min-width:0; appearance:auto; font-size:.82rem}
.tts-hint .wa-note{margin-top:10px}
.btn.danger{background:linear-gradient(135deg,#ef2945,#c81e3a); color:#fff; box-shadow:0 6px 16px rgba(239,41,69,.3)}
.btn.danger.confirm{animation:shPulse 1s ease-in-out infinite}
.btn[disabled]{opacity:.45; cursor:not-allowed; box-shadow:none}
@keyframes shPulse{50%{box-shadow:0 0 0 6px rgba(239,41,69,.25)}}
.drill{margin-top:16px; padding:16px; border-radius:16px; border:1px solid rgba(239,41,69,.3); background:linear-gradient(135deg,rgba(239,41,69,.08),rgba(239,41,69,.02))}
.drill.active{border-color:rgba(239,41,69,.7); background:linear-gradient(135deg,rgba(239,41,69,.2),rgba(239,41,69,.06))}
.drill-h{display:flex; gap:12px; align-items:flex-start; margin-bottom:14px}
.drill-h > .ic{flex:none; width:22px; height:22px; color:#fda4af; margin-top:2px}
.drill-h div{display:flex; flex-direction:column; gap:3px} .drill-h b{font-size:.95rem} .drill-h small{font-size:.8rem; color:var(--sh-muted); line-height:1.4}
.drill-row{display:flex; flex-wrap:wrap; gap:10px; align-items:center}
.drill-sel{flex:1; min-width:200px}
.seg2{display:inline-flex; padding:3px; border-radius:12px; background:rgba(255,255,255,.06); border:1px solid var(--sh-line)}
.seg2 button{all:unset; cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:8px 12px; border-radius:9px; font-size:.84rem; font-weight:600; color:var(--sh-muted)}
.seg2 button .ic{width:15px; height:15px}
.seg2 button.on{background:var(--sh-accent); color:#fff}
.drill-note{display:flex; align-items:center; gap:8px; margin-top:10px; font-size:.82rem; color:#fde68a} .drill-note .ic{width:16px; height:16px}
.drill-live{display:flex; gap:10px; align-items:center; margin-top:12px; padding:10px 12px; border-radius:12px; background:rgba(239,41,69,.18); color:#fecdd3}
.drill-live > .ic{flex:none; color:#fb7185; animation:shPulse 1.2s infinite; border-radius:50%}
.drill-live span{display:flex; flex-direction:column} .drill-live small{font-size:.76rem; opacity:.85}
.np{position:relative; display:flex; flex-direction:column; gap:6px; margin-bottom:18px}
.np-label{font-size:.86rem; color:var(--sh-muted)}
.np-field{display:flex; align-items:center; gap:8px; min-height:48px; padding:6px 10px 6px 8px; border-radius:12px; background:var(--sh-bg2); border:1px solid var(--sh-line); cursor:pointer}
.np-field:hover,.np.open .np-field{border-color:rgba(156,192,255,.55)}
.np-field:focus-visible{outline:2px solid #9cc0ff; outline-offset:2px}
.np-chips{flex:1; display:flex; flex-wrap:wrap; gap:6px; min-width:0}
.np-ph{color:var(--sh-muted); padding-left:6px; font-size:.9rem}
.np-chip{display:inline-flex; align-items:center; gap:6px; padding:5px 6px 5px 10px; border-radius:999px; background:rgba(59,123,255,.22); border:1px solid rgba(79,141,255,.45); font-size:.84rem; font-weight:600}
.np-chip .ic{width:14px; height:14px; color:#9cc0ff} .np-chip.other{background:rgba(255,255,255,.08); border-color:var(--sh-line)}
.np-x{all:unset; cursor:pointer; display:grid; place-items:center; width:20px; height:20px; border-radius:50%; font-size:1rem; line-height:1; color:#c7d6ff}
.np-x:hover{background:rgba(255,255,255,.15)}
.np-chev .ic{width:18px; height:18px; color:#9cc0ff; transition:transform .2s} .np.open .np-chev .ic{transform:rotate(180deg)}
.np-box{position:relative}
.np-menu{position:absolute; z-index:20; left:0; right:0; top:calc(100% + 6px); display:flex; flex-direction:column; gap:2px; padding:6px; border-radius:14px; background:var(--sh-bg2); border:1px solid rgba(156,192,255,.4); box-shadow:0 16px 40px rgba(0,0,0,.45); max-height:320px; overflow:auto}
.np-item{all:unset; cursor:pointer; display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:10px}
.np-item:hover,.np-item:focus-visible{background:rgba(255,255,255,.06)}
.np-item.on{background:rgba(59,123,255,.18)}
.np-ic{flex:none; display:grid; place-items:center; width:34px; height:34px; border-radius:10px; background:rgba(79,141,255,.18); color:#9cc0ff}
.np-t{flex:1; display:flex; flex-direction:column; min-width:0} .np-t b{font-size:.9rem} .np-t small{font-size:.74rem; color:var(--sh-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
.np-check{width:22px; height:22px; display:grid; place-items:center; border-radius:7px; border:1.5px solid var(--sh-line)}
.np-item.on .np-check{background:var(--sh-accent); border-color:var(--sh-accent); color:#fff} .np-check .ic{width:15px; height:15px}
.np-empty{display:flex; gap:10px; align-items:center; padding:12px; font-size:.86rem; color:var(--sh-muted)}
.np-other{padding:8px 12px; font-size:.76rem; color:var(--sh-muted); border-top:1px solid var(--sh-line); margin-top:4px}
.np-help{font-size:.76rem; color:var(--sh-muted)}
.tts-prev{margin-top:14px; padding:14px 16px; border-radius:14px; background:rgba(79,141,255,.08); border:1px solid rgba(79,141,255,.25)}
.tts-prev > b{display:flex; align-items:center; gap:8px; font-size:.88rem; margin-bottom:8px}
.tts-prev ul{list-style:none; margin:0 0 8px; padding:0; display:flex; flex-direction:column; gap:8px}
.tts-prev li{display:flex; gap:10px; align-items:flex-start; font-size:.86rem; line-height:1.35}
.tts-prev li > .ic{flex:none; width:18px; height:18px; margin-top:2px; color:#9cc0ff}
.tts-prev li small{display:block; font-size:.7rem; text-transform:uppercase; letter-spacing:.8px; color:var(--sh-muted)}
.s-area select.fb{padding:7px 9px; appearance:auto; font-size:.84rem}
.srow.in-zone{background:rgba(124,92,255,.05)}
.na{color:var(--sh-muted); opacity:.6; cursor:help}
.chip.zc{display:inline-flex; align-items:center; gap:5px; background:rgba(124,92,255,.18); color:#d8ccff} .chip.zc .ic{width:13px; height:13px}
.areas{display:flex; flex-direction:column; gap:12px}
.area{border:1px solid var(--sh-line); border-radius:16px; padding:14px; background:var(--sh-surface)}
.area.main{background:linear-gradient(135deg,rgba(59,123,255,.16),rgba(59,123,255,.04)); border-color:rgba(79,141,255,.35)}
.area.zone{border-color:rgba(124,92,255,.35); background:linear-gradient(135deg,rgba(124,92,255,.12),rgba(124,92,255,.02))}
.area-h{display:flex; align-items:center; gap:12px}
.area-ic{flex:none; width:40px; height:40px; border-radius:12px; display:grid; place-items:center; background:rgba(79,141,255,.2); color:#9cc0ff}
.area.zone .area-ic{background:rgba(124,92,255,.22); color:#c4b5fd}
.area-t{display:flex; flex-direction:column; flex:1; min-width:0} .area-t b{font-size:.98rem} .area-t small{font-size:.78rem; color:var(--sh-muted)}
.area-h .zname{flex:1; min-width:0; font-weight:700; font-size:.98rem; padding:9px 12px}
.area-hint{display:flex; align-items:center; gap:8px; margin-top:10px; font-size:.82rem; color:#fde68a} .area-hint .ic{width:16px; height:16px}
.area-grid{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:12px}
.area-grid label{display:flex; flex-direction:column; gap:5px; font-size:.76rem; color:var(--sh-muted)}
.area-grid .fb{padding:9px 10px; color-scheme:dark}
.area-opt{display:flex; flex-direction:column; gap:8px; margin-top:12px}
.area-sw{display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:12px; background:rgba(255,255,255,.04)}
.area-sw > .ic{flex:none; color:#c4b5fd}
.area-sw > div{flex:1; display:flex; flex-direction:column; min-width:0} .area-sw b{font-size:.9rem} .area-sw small{font-size:.76rem; color:var(--sh-muted)}
.area-sub{padding:0 4px 4px 4px} .area-sub .area-grid{margin-top:2px}
.pills{display:flex; flex-wrap:wrap; gap:6px; margin-top:10px}
.pill{all:unset; cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:7px 12px; border-radius:999px; font-size:.8rem; font-weight:600; background:rgba(255,255,255,.06); border:1px solid var(--sh-line); color:var(--sh-muted)}
.pill .ic{width:14px; height:14px}
.pill.on{background:rgba(124,92,255,.3); border-color:rgba(167,139,250,.7); color:#fff}
.pill:focus-visible{outline:2px solid #9cc0ff; outline-offset:2px}
.zadd{align-self:flex-start}
/* Bereiche klar getrennt: Hauptbereich und jeder Teilbereich mit eigener Farbe */
.area{position:relative; border-left:4px solid var(--zc, var(--sh-line))}
.area.zone{border-color:color-mix(in srgb, var(--zc) 45%, transparent); border-left-color:var(--zc); background:linear-gradient(135deg,color-mix(in srgb, var(--zc) 14%, transparent),color-mix(in srgb, var(--zc) 3%, transparent))}
.area.zone .area-ic{background:color-mix(in srgb, var(--zc) 24%, transparent); color:var(--zc)}
.area-kind{font-size:.68rem; font-weight:800; letter-spacing:1.1px; text-transform:uppercase; color:var(--zc, var(--sh-muted)); margin-bottom:4px}
.area-sep{display:flex; align-items:center; gap:10px; margin:6px 2px 0; font-size:.74rem; font-weight:800; letter-spacing:1.2px; text-transform:uppercase; color:var(--sh-muted)}
.area-sep::after{content:""; flex:1; height:1px; background:var(--sh-line)}
.area-sep i{font-style:normal; min-width:22px; height:22px; border-radius:11px; display:grid; place-items:center; background:rgba(255,255,255,.08); color:var(--sh-text)}
.main-stats{display:flex; flex-wrap:wrap; gap:14px; margin-top:12px; font-size:.84rem; color:var(--sh-muted)}
.main-stats span{display:inline-flex; align-items:center; gap:6px} .main-stats b{color:var(--sh-text)} .main-stats .ic{width:16px; height:16px; color:var(--zc)}
.zsens{display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; align-items:center}
.zs-chip{display:inline-flex; align-items:center; gap:7px; padding:5px 6px 5px 10px; border-radius:999px; background:rgba(255,255,255,.06); border:1px solid var(--sh-line); font-size:.82rem}
.zsens.ro .zs-chip{padding-right:12px}
.zs-chip > .ic{width:15px; height:15px; color:var(--zc)} .zs-chip b{font-weight:600}
.zs-dl{display:inline-flex; align-items:center; gap:4px; border:0; border-radius:999px; padding:3px 8px; font:inherit; font-size:.72rem; cursor:pointer; background:rgba(255,255,255,.06); color:var(--sh-muted)}
.zs-dl .ic{width:13px; height:13px} .zs-dl.on{background:rgba(251,191,36,.18); color:#fde68a}
.zsens .zs-pick{width:auto; min-width:180px; padding:7px 10px; font-size:.82rem; border-radius:999px; appearance:auto}
.area-note{display:flex; align-items:center; gap:8px; margin-top:10px; font-size:.8rem; color:var(--sh-muted)} .area-note .ic{width:15px; height:15px; flex:none}
.devs{display:flex; flex-wrap:wrap; gap:6px; margin:6px 0 4px}
.dev{all:unset; cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:.74rem; background:rgba(251,191,36,.1); border:1px solid rgba(251,191,36,.35); color:#fde68a}
.dev .dot{width:7px; height:7px; border-radius:50%; background:#fbbf24} .dev small{opacity:.75} .dev .ic{width:13px; height:13px; opacity:.8}
.dev:hover{background:rgba(251,191,36,.2)}
:host([data-ha]) .dev{color:var(--primary-text-color)}
/* Als Nächstes */
.next-ev{display:flex; align-items:center; gap:10px; padding:12px 16px; margin:0 0 14px; border-radius:14px; background:rgba(59,123,255,.12); border:1px solid rgba(79,141,255,.35); font-size:.9rem}
.next-ev .ic{width:18px; height:18px; color:#9cc0ff; flex:none} .next-ev span{color:var(--sh-muted); font-size:.78rem; text-transform:uppercase; letter-spacing:1px; font-weight:700} .next-ev b{font-weight:600}
.next-ev.none{background:rgba(255,255,255,.04); border-color:var(--sh-line)} .next-ev.none b{color:var(--sh-muted); font-weight:500}
/* Alarmberichte */
.reps{display:flex; flex-direction:column; gap:8px}
.rep{border:1px solid var(--sh-line); border-radius:14px; background:rgba(255,255,255,.03); overflow:hidden}
.rep.live{border-color:rgba(239,41,69,.6); background:rgba(239,41,69,.08)} .rep.test{border-style:dashed}
.rep-h{all:unset; box-sizing:border-box; width:100%; cursor:pointer; display:flex; align-items:center; gap:12px; padding:12px 14px}
.rep-ic{width:34px; height:34px; border-radius:10px; display:grid; place-items:center; background:rgba(239,41,69,.16); color:#ff8196; flex:none} .rep.test .rep-ic{background:rgba(59,123,255,.16); color:#9cc0ff}
.rep-t{flex:1; min-width:0; display:flex; flex-direction:column} .rep-t b{font-size:.9rem} .rep-t small{font-size:.78rem; color:var(--sh-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.rep-m{display:flex; flex-direction:column; align-items:flex-end; font-size:.78rem} .rep-m small{color:var(--sh-muted)}
.rep-chev{width:16px; height:16px; transition:transform .2s} .rep.open .rep-chev{transform:rotate(180deg)}
.tag{font-style:normal; font-size:.64rem; font-weight:800; padding:2px 6px; border-radius:6px; background:#3b7bff; color:#fff; margin-right:6px; vertical-align:1px}
.rep-b{padding:0 14px 14px}
.rep-img{display:block; max-width:min(420px,100%); border-radius:12px; margin:0 0 10px; border:1px solid var(--sh-line)}
.rep-steps{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:2px}
.rep-steps li{display:flex; align-items:center; gap:10px; font-size:.82rem; padding:5px 8px; border-radius:8px}
.rep-steps li:nth-child(odd){background:rgba(255,255,255,.03)}
.rep-steps time{font-variant-numeric:tabular-nums; color:var(--sh-muted); font-size:.76rem; min-width:62px}
.rep-steps .ic{width:15px; height:15px; flex:none; color:var(--sh-muted)} .rep-steps span{flex:1}
.rep-steps li.ok .st-ic{color:#34d399} .rep-steps li.fail{background:rgba(239,41,69,.1)} .rep-steps li.fail .st-ic{color:#ff8196}
.probe{border:1px solid var(--sh-line); border-radius:14px; padding:12px 14px; margin:12px 0}
.probe.live{border-color:rgba(59,123,255,.6); background:rgba(59,123,255,.08)} .probe.ok{border-color:rgba(52,211,153,.4)} .probe.warn{border-color:rgba(251,191,36,.5); background:rgba(251,191,36,.06)}
.probe-h{display:flex; gap:10px; align-items:flex-start; margin-bottom:8px} .probe-h > .ic{width:20px; height:20px; flex:none; margin-top:2px}
.probe-h div{display:flex; flex-direction:column} .probe-h small{color:var(--sh-muted); font-size:.78rem}
.probe.ok .probe-h > .ic{color:#34d399} .probe.warn .probe-h > .ic{color:#fbbf24} .probe.live .probe-h > .ic{color:#9cc0ff}
/* Benachrichtigungen als Tabelle */
.nm-wrap{overflow-x:auto; margin:14px 0 6px; border:1px solid var(--sh-line); border-radius:14px}
table.nm{width:100%; border-collapse:collapse; font-size:.84rem}
table.nm th,table.nm td{padding:8px 10px; border-bottom:1px solid var(--sh-line); text-align:center; white-space:nowrap}
table.nm tr:last-child th,table.nm tr:last-child td{border-bottom:0}
table.nm thead th,table.nm tr:first-child th{font-size:.7rem; font-weight:700; letter-spacing:.6px; text-transform:uppercase; color:var(--sh-muted); background:rgba(255,255,255,.03)}
table.nm tr:first-child th .ic{width:15px; height:15px; display:block; margin:0 auto 3px}
table.nm tr:first-child th span{display:block; max-width:110px; overflow:hidden; text-overflow:ellipsis}
table.nm tr > th:first-child{text-align:left; font-weight:600; position:sticky; left:0; background:var(--sh-bg2, #0b2463); z-index:1}
table.nm tr > th:first-child .ic{width:16px; height:16px; vertical-align:-3px; margin-right:8px; color:var(--sh-muted)}
table.nm tr.nm-none > th:first-child{color:var(--sh-muted)}
.nm-cell{position:relative}
.nm-ck{width:26px; height:26px; border-radius:8px; border:1.5px solid var(--sh-line); background:transparent; cursor:pointer; display:inline-grid; place-items:center; color:#fff; vertical-align:middle}
.nm-ck .ic{width:16px; height:16px}
.nm-ck.on{background:var(--sh-accent, #3b7bff); border-color:var(--sh-accent, #3b7bff)}
.nm-tx{border:0; background:transparent; color:var(--sh-muted); cursor:pointer; padding:3px; border-radius:6px; vertical-align:middle; opacity:.65}
.nm-tx .ic{width:14px; height:14px} .nm-tx:hover,.nm-tx.act{opacity:1; color:var(--sh-text); background:rgba(255,255,255,.08)}
.nm-tx.mod{color:#fbbf24; opacity:1}
.nm-na{color:var(--sh-muted); opacity:.5}
tr.nm-ed > td{white-space:normal; text-align:left; background:rgba(255,255,255,.03); padding:12px}
.nm-editor{display:flex; flex-direction:column; gap:10px; max-width:760px}
.nm-ed-h{display:flex; align-items:center; gap:12px; flex-wrap:wrap} .nm-ed-h > b{display:flex; align-items:center; gap:6px} .nm-ed-h .fb-check{flex:1}
:host([data-ha]) table.nm tr > th:first-child{background:var(--card-background-color, #fff)}
.apills{display:flex; flex-wrap:wrap; gap:5px}
.apill{display:inline-flex; align-items:center; gap:4px; border:1px solid color-mix(in srgb, var(--ac) 45%, transparent); background:transparent; color:var(--sh-muted); border-radius:999px; padding:4px 9px; font:inherit; font-size:.74rem; font-weight:600; cursor:pointer; font-style:normal; white-space:nowrap}
.apill .ic{width:12px; height:12px}
.apill.on{background:color-mix(in srgb, var(--ac) 22%, transparent); color:var(--sh-text); border-color:var(--ac)}
.si-tags i.zt{background:color-mix(in srgb, var(--ac, #7c5cff) 22%, transparent)}
.zs-seg{margin-top:2px; flex-wrap:wrap} .zs-add{margin-top:10px; padding:9px 10px}
.si-tags i.zt{background:rgba(124,92,255,.22); color:#d8ccff}
.st{font-size:.74rem; font-weight:700; padding:4px 9px; border-radius:8px}
.st.ok{color:#6ee7b7; background:rgba(52,211,153,.12)} .st.on{color:#fde68a; background:rgba(251,191,36,.15)} .st.off{color:#94a3b8; background:rgba(148,163,184,.12)}
.sw{all:unset; cursor:pointer; position:relative; width:44px; height:26px; border-radius:99px; background:rgba(255,255,255,.14); transition:background .2s}
.sw i{position:absolute; top:3px; left:3px; width:20px; height:20px; border-radius:50%; background:#cbd5e1; transition:transform .2s}
.sw.on{background:var(--sh-accent)} .sw.on i{transform:translateX(18px); background:#fff}
.sw:focus-visible{outline:2px solid #9cc0ff; outline-offset:2px}
.emptybox{display:flex; flex-direction:column; align-items:center; gap:8px; padding:30px; text-align:center; color:var(--sh-muted)}
.emptybox .ic{width:34px; height:34px}
.tl{margin-bottom:14px}
.tl-h{display:flex; align-items:center; gap:8px; font-size:.85rem; font-weight:700; margin-bottom:8px}
.tl-bar{display:flex; gap:4px; border-radius:12px; overflow:hidden}
.seg{display:flex; flex-direction:column; gap:2px; padding:10px 12px; min-width:0}
.seg b{font-size:.72rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis} .seg span{font-size:.8rem; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
@media (max-width:520px){.seg{padding:8px 7px} .tl-bar{gap:3px}}
.seg.exit{background:rgba(59,123,255,.25)} .seg.armed{background:rgba(79,141,255,.12)} .seg.entry{background:rgba(251,191,36,.2)} .seg.alarm{background:rgba(239,41,69,.25)} .seg.silent{background:rgba(239,41,69,.1); background-image:repeating-linear-gradient(135deg,rgba(239,41,69,.12) 0 6px,transparent 6px 12px)}
.tests{display:flex; flex-wrap:wrap; gap:10px}
.people{display:flex; flex-wrap:wrap; gap:12px; margin-bottom:16px}
.pp{display:flex; flex-direction:column; align-items:center; gap:3px; width:84px}
.pp .av{width:54px; height:54px; border-radius:50%; display:grid; place-items:center; font-weight:800; font-size:1.2rem; background:linear-gradient(150deg,#2a4a9a,#16306e); border:3px solid rgba(255,255,255,.14); overflow:hidden}
.pp .av img{width:100%; height:100%; object-fit:cover}
.pp.home .av{border-color:var(--sh-home)} .pp:not(.home) .av{filter:grayscale(.9); opacity:.6}
.pp b{font-size:.85rem} .pp small{font-size:.72rem; color:var(--sh-muted)} .pp.home small{color:#6ee7b7}
.seg-ctl{display:flex; gap:4px; padding:4px; border-radius:12px; background:var(--sh-surface); border:1px solid var(--sh-line); flex-wrap:wrap}
.seg-ctl button{all:unset; cursor:pointer; padding:7px 12px; border-radius:9px; font-size:.82rem; font-weight:600; color:var(--sh-muted)}
.seg-ctl button.on{background:var(--sh-accent); color:#fff}
.log{list-style:none; margin:0; padding:0}
.log li{display:flex; align-items:center; gap:12px; padding:11px 4px; border-top:1px solid var(--sh-line); font-size:.88rem}
.log li:first-child{border-top:none}
.log span{flex:1; min-width:0}
.log time{color:var(--sh-muted); font-size:.78rem; font-variant-numeric:tabular-nums; white-space:nowrap}
.dot{width:9px; height:9px; border-radius:50%; flex:none; background:#7c8db5}
.t-home{background:var(--sh-home)} .t-away{background:var(--sh-away)} .t-alarm{background:var(--sh-alarm); box-shadow:0 0 8px var(--sh-alarm)} .t-pending{background:var(--sh-pending)} .t-arming{background:var(--sh-accent)}
.res{display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:12px}
.res p{margin:0; font-size:.88rem; flex:1; min-width:220px}
.res-url{display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px}
.res-url code, .yaml{font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:.84rem; background:rgba(0,0,0,.3); border:1px solid var(--sh-line); border-radius:8px; padding:6px 10px; color:#dbe7ff}
.yaml{display:block; white-space:pre; padding:12px; margin:0 0 14px; overflow-x:auto}
.loadstate{display:flex; align-items:flex-start; gap:10px; margin-top:14px; padding:10px 12px; border-radius:10px; background:rgba(0,0,0,.2); font-size:.85rem}
.loadstate i{width:10px; height:10px; border-radius:50%; flex:none; margin-top:4px}
.small-note{font-size:.8rem; margin:14px 0 0; line-height:1.5}
.about{display:flex; flex-direction:column; align-items:center; text-align:center; gap:6px; padding:36px 20px}
.about h2{margin:6px 0 0; font-size:1.6rem}
.about p{margin:4px 0}
.biglogo{width:96px; height:96px; object-fit:contain; filter:drop-shadow(0 8px 20px rgba(0,0,0,.45))}
.links{display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:16px 0}
.thanks{margin-top:14px !important; font-size:.92rem; color:var(--sh-muted); line-height:1.7}
.thanks a{color:#9cc0ff; font-weight:700; text-decoration:none}
.heart{display:inline-block; animation:beat 1.6s ease-in-out infinite}
@keyframes beat{0%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1)}}
.banner{display:flex; gap:12px; padding:14px 16px; border-radius:14px; font-size:.88rem}
.banner.err{background:rgba(239,41,69,.12); border:1px solid rgba(239,41,69,.45); color:#fecdd3}
.banner ul{margin:6px 0 0; padding-left:18px}
.savebar{position:fixed; left:50%; bottom:20px; z-index:10; transform:translate(-50%, calc(100% + 60px)); visibility:hidden; display:flex; align-items:center; gap:10px; padding:10px 10px 10px 18px; border-radius:16px; background:rgba(11,29,77,.95); border:1px solid rgba(59,123,255,.5); box-shadow:0 18px 40px rgba(0,0,0,.5); backdrop-filter:blur(10px); transition:transform .25s ease, visibility .25s; max-width:calc(100% - 24px)}
.savebar.show{transform:translate(-50%,0); visibility:visible}
.savebar > span{display:flex; align-items:center; gap:8px; font-size:.88rem; font-weight:600; color:#fde68a; margin-right:6px; white-space:nowrap}
.toast-host{position:fixed; top:80px; right:20px; z-index:11}
.toast{display:flex; align-items:center; gap:10px; padding:12px 16px; border-radius:12px; font-size:.88rem; font-weight:600; box-shadow:0 12px 30px rgba(0,0,0,.45); animation:tin .25s ease}
.toast.ok{background:#047857; color:#fff} .toast.err{background:#be123c; color:#fff}
@keyframes tin{from{opacity:0; transform:translateY(-8px)}}
.center{display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:10px; min-height:60vh; padding:24px; position:relative}
.center.err .ic{width:36px; height:36px; color:var(--sh-alarm)}
.empty h2{margin:10px 0 0} .empty p{color:var(--sh-muted); max-width:420px}
.spinner{width:36px; height:36px; border-radius:50%; border:3px solid rgba(255,255,255,.15); border-top-color:var(--sh-accent); animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.siren-sum{display:flex; gap:12px; align-items:flex-start; padding:12px 14px; margin-bottom:14px; border-radius:12px; background:rgba(59,123,255,.1); border:1px solid rgba(59,123,255,.35)}
.siren-sum .ic{flex:none; width:22px; height:22px; color:#9cc0ff; margin-top:1px}
.siren-sum div{display:flex; flex-direction:column; gap:3px}
.siren-sum b{font-size:.9rem}
.siren-sum small{font-size:.8rem; color:var(--sh-muted)}
.siren-sum.warn{background:rgba(251,191,36,.1); border-color:rgba(251,191,36,.4)}
.siren-sum.warn .ic, .siren-sum.warn b{color:#fde68a}
.si-head{display:flex; justify-content:space-between; align-items:center; gap:10px; margin:18px 0 10px; font-size:.78rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; color:var(--sh-muted)}
.si-all{display:flex; gap:6px}
.btn.sm{padding:6px 10px; font-size:.76rem; text-transform:none; letter-spacing:0}
.sirow{display:grid; grid-template-columns:minmax(0,2.2fr) minmax(0,1.2fr) auto; align-items:center; gap:10px; padding:10px 14px; border-top:1px solid var(--sh-line)}
.sirow:first-child{border-top:0}
.si-tags{display:flex; flex-wrap:wrap; gap:4px}
.si-tags i{font-style:normal; font-size:.68rem; font-weight:700; padding:3px 8px; border-radius:999px; background:var(--sh-surface2); color:#c7d6ff}
.si-sw{display:flex; align-items:center; gap:10px; justify-content:flex-end}
.si-lbl{font-size:.78rem; font-weight:700; color:#34d399; min-width:44px; text-align:right}
.si-lbl.off{color:var(--sh-muted)}
@media (max-width:860px){ .sirow{grid-template-columns:minmax(0,1fr) auto} .si-tags{grid-column:1; grid-row:2} .si-sw{grid-row:1 / span 2; grid-column:2} }
.wgen{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.25fr); gap:22px; align-items:start}
.wprev-h{margin:14px 0 8px; font-size:.75rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; color:var(--sh-muted)}
.wgen-r .wprev-h{margin-top:0}
.wphone{padding:22px 16px; border-radius:22px; background:linear-gradient(160deg,#334155,#0f172a 70%); border:1px solid var(--sh-line)}
.wwidget{border-radius:18px; overflow:hidden; background:rgba(15,23,42,.55); color:#eef3ff; font-family:Roboto,system-ui,sans-serif; font-size:14px; line-height:1.35; min-height:60px}
.wwidget p{margin:0; padding:12px 14px}
.wwidget > span{display:block; padding:14px}
.werr{color:#fca5a5}
.wtpl{font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:.74rem; line-height:1.45; resize:vertical; white-space:pre; overflow:auto}
.wsteps{margin:14px 0 0; padding-left:20px; font-size:.86rem; line-height:1.55; color:var(--sh-text)}
.wsteps li{margin-bottom:4px}
@media (max-width:860px){ .wgen{grid-template-columns:1fr} }
.modsw{display:flex; align-items:center; gap:14px; padding:14px 16px; margin-bottom:14px; border-radius:14px; background:var(--sh-surface); border:1px solid var(--sh-line)}
.modsw > .ic{flex:none; width:26px; height:26px; color:var(--sh-muted)}
.modsw div{flex:1; display:flex; flex-direction:column; gap:2px; min-width:0}
.modsw b{font-size:.98rem}
.modsw small{font-size:.8rem; color:var(--sh-muted)}
.modsw.on{border-color:rgba(59,123,255,.55); background:rgba(59,123,255,.12)}
.modsw.on > .ic{color:#9cc0ff}
.modsw .sw[disabled]{opacity:.4; cursor:default}
.hhrow{display:grid; grid-template-columns:minmax(0,2fr) minmax(90px,.8fr) minmax(140px,.9fr) minmax(150px,1fr) 48px; align-items:center; gap:10px; padding:10px 14px; border-top:1px solid var(--sh-line)}
.hhrow:first-child{border-top:0}
.hh-pick{display:flex; flex-direction:column; gap:4px; font-size:.72rem; color:var(--sh-muted)}
.hh-pick .fb{padding:8px 10px}
.hh-pick select.fb{appearance:auto}
.hh-add{flex:1; min-width:220px}
@media (min-width:1px){ .hhrow{grid-template-columns:minmax(0,1fr) auto} .hh-pick{grid-column:1 / -1} .hhrow .s-del{grid-column:2; grid-row:1 / span 1} .hh-typ{grid-column:1 / -1} .hh-state{grid-column:1} }
.rules{display:flex; flex-direction:column; gap:8px}
.rule{display:flex; gap:12px; align-items:flex-start; padding:12px 14px; border-radius:12px; background:var(--sh-surface); border:1px solid var(--sh-line)}
.rule > .ic{flex:none; width:22px; height:22px; color:#9cc0ff; margin-top:1px}
.rule div{display:flex; flex-direction:column; gap:3px}
.rule b{font-size:.9rem}
.rule span{font-size:.84rem; color:var(--sh-muted); line-height:1.45}
.rule.inactive{opacity:.5}
.rule-off{color:#fbbf24 !important; font-weight:700}
.wa{margin-top:6px}
.wa-row{display:grid; grid-template-columns:52px minmax(0,1fr) minmax(0,1.15fr) minmax(0,1.15fr) 140px 38px; gap:10px; align-items:end; padding:12px 0; border-top:1px solid var(--sh-line)}
.wa-row label{display:flex; flex-direction:column; gap:5px; font-size:.76rem; color:var(--sh-muted); min-width:0}
.wa-row .fb{padding:9px 10px}
.wa-row select.fb{appearance:auto}
.wa-note{display:flex; gap:10px; align-items:flex-start; padding:12px 14px; margin-bottom:6px; border-radius:12px; font-size:.84rem; background:rgba(251,191,36,.1); border:1px solid rgba(251,191,36,.4); color:#fde68a}
.wa-note .ic{flex:none; width:20px; height:20px}
@media (min-width:1px){ .wa-row{grid-template-columns:1fr 1fr; } .wa-row .iconbtn{justify-self:end} .wa-on{grid-column:1 / -1; flex-direction:row !important; align-items:center} }
.wa-on{align-items:center; justify-content:flex-end; padding-bottom:10px; cursor:pointer}
.wa-on input{width:20px; height:20px; accent-color:var(--sh-accent); cursor:pointer; margin:0}
.wa-row.off > label:not(.wa-on){opacity:.45}
.chip.warnchip{background:rgba(251,191,36,.18); color:#fde68a}
.sub-h{display:flex; align-items:center; gap:8px; margin:18px 0 8px; font-size:.78rem; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:var(--sh-muted)}
.sub-h .ic{width:15px; height:15px}
.area.main .area-t .zname{font-weight:700; font-size:.98rem; padding:8px 12px; margin-bottom:4px}
.pin-master{margin-bottom:6px}
.pin-master .sw{flex:none}
.pa-list{display:flex; flex-direction:column; gap:6px; margin-bottom:6px}
.pa-row{display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:12px; background:rgba(255,255,255,.04); cursor:pointer}
.pa-row input{width:20px; height:20px; accent-color:var(--sh-accent); margin:0; cursor:pointer}
.pa-row > span{flex:1; display:flex; align-items:center; gap:8px; min-width:0} .pa-row > span .ic{width:16px; height:16px; color:#9cc0ff}
.pa-row small{font-size:.76rem; color:var(--sh-muted); text-align:right} .pa-row small.warn{color:#fde68a}
.pa-row.off > span{opacity:.55}
.pin-areas{flex-basis:100%; display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:2px 0 2px 48px; font-size:.76rem; color:var(--sh-muted)}
.pin-row.guest .pin-areas{grid-column:1 / -1; padding-left:34px}
.pill.sm{padding:4px 10px; font-size:.74rem}
.night-dis{opacity:.38; filter:grayscale(.8); pointer-events:none; user-select:none}
.bat-list{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px}
.chip.bat{display:inline-flex; align-items:center; gap:6px; background:rgba(251,191,36,.16); color:#fde68a; padding:6px 10px} .chip.bat .ic{width:15px; height:15px} .chip.bat em{font-style:normal; font-weight:800}
.bat-ok{margin-bottom:12px}
.wk-note{display:flex; gap:10px; align-items:center; padding:10px 14px; border-radius:12px; background:rgba(79,141,255,.1); border:1px solid rgba(79,141,255,.3); font-size:.84rem; margin-bottom:12px}
.wk-note .ic{flex:none; width:18px; height:18px; color:#9cc0ff}
.wk-off{display:flex; flex-wrap:wrap; gap:10px; align-items:center; padding:10px 14px; border-radius:12px; background:rgba(148,163,184,.12); border:1px solid rgba(148,163,184,.3); font-size:.84rem; margin-bottom:12px; color:#cbd5e1}
.wk-off span{flex:1; min-width:200px} .wk-off .ic{flex:none; width:18px; height:18px}
.wk.dis .wk-body{opacity:.38; filter:grayscale(.8); pointer-events:none; user-select:none}
.wk-en{margin-bottom:12px}
.wk-tools{display:flex; flex-wrap:wrap; gap:8px 10px; align-items:center; margin-bottom:14px}
.wk-lbl{font-size:.8rem; color:var(--sh-muted)} .wk-sp{flex:1}
.wk-tools .seg2 button[data-wktool="away"].on{background:linear-gradient(150deg,#ffba5e,#d97a1e)}
.wk-tools .seg2 button[data-wktool="night"].on{background:linear-gradient(150deg,#8b5cf6,#4c1d95)}
.wk-tools .seg2 button[data-wktool="off"].on{background:linear-gradient(150deg,#10b981,#047857)}
.wk-grid{display:flex; flex-direction:column; gap:6px; user-select:none}
.wk-row{display:flex; align-items:center; gap:10px}
.wk-day{flex:none; width:30px; font-size:.8rem; font-weight:700; color:var(--sh-muted)}
.wk-scale{position:relative; flex:1; height:16px}
.wk-scale span{position:absolute; transform:translateX(-50%); font-size:.68rem; color:var(--sh-muted)}
.wk-scale span:first-child{transform:none} .wk-scale span:last-child{transform:translateX(-100%)}
.wk-track{position:relative; flex:1; height:40px; border-radius:10px; cursor:crosshair; touch-action:none;
  background:linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px) 0 0/12.5% 100%, rgba(52,211,153,.08); border:1px solid var(--sh-line)}
.wk-bar{position:absolute; top:3px; bottom:3px; border-radius:8px; display:flex; align-items:center; justify-content:center; cursor:grab; overflow:hidden; font-size:.72rem; font-weight:700; color:#fff; box-shadow:0 2px 8px rgba(0,0,0,.3)}
.wk-bar.m-away{background:linear-gradient(150deg,#ffba5e,#d97a1e); color:#3b1d00}
.wk-bar.m-night{background:linear-gradient(150deg,#8b5cf6,#5b21b6)}
.wk-bar span{pointer-events:none; white-space:nowrap; padding:0 10px}
.wk-bar{container-type:inline-size} @container (max-width:86px){ .wk-bar span{display:none} }
.wk-h{position:absolute; top:0; bottom:0; width:10px; cursor:ew-resize}
.wk-h[data-side="l"]{left:0} .wk-h[data-side="r"]{right:0}
.wk-h::after{content:""; position:absolute; top:30%; bottom:30%; left:4px; width:2px; border-radius:2px; background:rgba(255,255,255,.65)}
.wk-read{min-height:20px; margin-top:8px; font-size:.82rem; font-weight:600; color:#c7d6ff}
.wk-legend{display:flex; flex-wrap:wrap; gap:14px; font-size:.78rem; color:var(--sh-muted); margin-top:4px}
.wk-legend span{display:inline-flex; align-items:center; gap:6px}
.wk-legend i{width:14px; height:10px; border-radius:3px} .wk-legend .m-away{background:#ffba5e} .wk-legend .m-night{background:#8b5cf6} .wk-legend .m-off{background:rgba(52,211,153,.35)}
@media (max-width:860px){ .wk-scale span.odd{display:none} .wk-day{width:24px} .wk-sp{display:none} }
.pins .wk-note,.pins .wa-note{margin-bottom:12px}
.pin-h{display:flex; align-items:center; gap:8px; margin:18px 0 10px; font-size:.82rem; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:var(--sh-muted)}
.pin-h .ic{width:16px; height:16px}
.pin-list{margin-bottom:8px}
.pin-row{display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:10px 14px; border-top:1px solid var(--sh-line)}
.pin-row:first-child{border-top:0}
.pin-av{flex:none; width:36px; height:36px; border-radius:50%; display:grid; place-items:center; font-weight:800; background:linear-gradient(150deg,#2a4a9a,#16306e); border:2px solid rgba(255,255,255,.14)}
.pin-who{flex:1; min-width:0; display:flex; flex-direction:column} .pin-who b{font-size:.92rem} .pin-who small{font-size:.74rem; color:var(--sh-muted)}
.pin-in{display:flex; align-items:center; gap:2px; min-width:0}
.pin-in .fb{width:170px; padding:9px 10px; font-variant-numeric:tabular-nums; letter-spacing:1px}
.pin-in .iconbtn{width:34px; height:34px}
.pin-st{flex:none; font-size:.72rem; font-weight:700; padding:4px 9px; border-radius:8px; white-space:nowrap}
.pin-st.ok{color:#6ee7b7; background:rgba(52,211,153,.14)} .pin-st.plan{color:#93c5fd; background:rgba(59,130,246,.16)}
.pin-st.exp{color:#fda4af; background:rgba(239,41,69,.14)} .pin-st.off{color:#94a3b8; background:rgba(148,163,184,.12)}
.pin-row.guest{display:grid; grid-template-columns:24px minmax(110px,1fr) minmax(170px,1.15fr) minmax(196px,1.2fr) minmax(196px,1.2fr) auto 36px; column-gap:10px; align-items:end}
.pin-row.guest .pin-st,.pin-row.guest .iconbtn[data-pin-del],.pin-on{align-self:center}
.pin-row.guest .pin-in .fb{width:100%}
.pin-f{display:flex; flex-direction:column; gap:5px; font-size:.74rem; color:var(--sh-muted); min-width:0}
.pin-f .fb{padding:9px 10px; color-scheme:dark}
.pin-on input{width:20px; height:20px; accent-color:var(--sh-accent); cursor:pointer; margin:0}
.pin-row.guest.off .pin-f{opacity:.45}
@media (min-width:861px){
  .pin-row.guest{grid-template-columns:24px 1fr 1fr 36px; row-gap:10px}
  .pin-row.guest .pin-on{grid-area:1 / 1} .pin-row.guest .pin-f.name{grid-area:1 / 2} .pin-row.guest .pin-f.code{grid-area:1 / 3} .pin-row.guest [data-pin-del]{grid-area:1 / 4}
  .pin-row.guest .d1{grid-area:2 / 2} .pin-row.guest .d2{grid-area:2 / 3} .pin-row.guest .pin-st{grid-area:3 / 2 / 4 / 4; justify-self:start}
}
@media (max-width:860px){
  .pin-row.user{flex-wrap:wrap} .pin-row.user .pin-in{order:3; width:100%} .pin-row.user .pin-in .fb{flex:1; width:auto}
  .pin-row.guest{grid-template-columns:24px 1fr 36px}
  .pin-row.guest .pin-f.name{grid-area:1 / 2} .pin-row.guest [data-pin-del]{grid-area:1 / 3}
  .pin-row.guest .pin-f.code{grid-area:2 / 1 / 3 / 4} .pin-row.guest .d1{grid-area:3 / 1 / 4 / 4} .pin-row.guest .d2{grid-area:4 / 1 / 5 / 4} .pin-row.guest .pin-st{grid-area:5 / 1 / 6 / 4}
}
.wa-info{margin-bottom:14px; border-radius:14px; border:1px solid rgba(251,191,36,.5); background:rgba(251,191,36,.08); overflow:hidden}
.wa-info summary{list-style:none; cursor:pointer; display:flex; align-items:center; gap:10px; padding:12px 14px; color:#fde68a}
.wa-info summary::-webkit-details-marker{display:none}
.wa-info summary b{flex:1; font-size:.9rem}
.wa-info summary .ic{flex:none; width:20px; height:20px}
.wa-info .wa-chev{transition:transform .2s} .wa-info[open] .wa-chev{transform:rotate(180deg)}
.wa-info ul{margin:0; padding:0 18px 4px 40px; display:flex; flex-direction:column; gap:7px; font-size:.84rem; line-height:1.45; color:var(--sh-text)}
.wa-info .btn{margin:10px 14px 14px 40px; text-decoration:none}
/* ---------- Texte & Vorlagen (1.22) ---------- */
.tpl-master{margin:2px 0 12px; font-weight:600}
details.tg{margin-top:10px; border-radius:14px; border:1px solid var(--sh-line); background:var(--sh-surface); overflow:hidden}
details.tg > summary{list-style:none; cursor:pointer; display:flex; align-items:center; gap:10px; padding:12px 14px}
details.tg > summary::-webkit-details-marker{display:none}
details.tg > summary > .ic:first-child{flex:none; width:19px; height:19px; color:var(--sh-accent)}
details.tg > summary b{flex:1; font-size:.92rem}
.tg-n{font-size:.76rem; font-weight:700; color:var(--sh-muted); white-space:nowrap}
details.tg .wa-chev{flex:none; width:18px; height:18px; color:var(--sh-muted); transition:transform .2s}
details.tg[open] .wa-chev{transform:rotate(180deg)}
.tg-b{display:flex; flex-direction:column; gap:12px; padding:2px 14px 14px}
.tpl{padding:12px; border-radius:12px; border:1px solid var(--sh-line); background:rgba(0,0,0,.12)}
.tpl.mod{border-color:color-mix(in srgb, var(--sh-accent) 60%, transparent)}
.tpl-h{display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px}
.tpl-h b{font-size:.86rem}
.tpl-sp{flex:1}
.tpl-h [hidden]{display:none !important}
.tpl-ch{display:inline-flex; align-items:center; gap:4px; font-size:.68rem; font-weight:700; text-transform:uppercase; letter-spacing:.6px; padding:3px 8px; border-radius:999px; background:var(--sh-surface2); color:var(--sh-muted)}
.tpl-ch .ic{width:12px; height:12px}
.tpl-ch.ch-wa{color:#4ade80} .tpl-ch.ch-tts{color:#c4b5fd} .tpl-ch.ch-push,.tpl-ch.ch-push_title{color:#93c5fd} .tpl-ch.ch-cause{color:#fcd34d}
.tpl-in{width:100%; box-sizing:border-box; resize:vertical; min-height:40px; font:inherit; font-size:.88rem; line-height:1.45}
.tpl-ph{display:flex; flex-wrap:wrap; gap:5px; margin-top:7px}
.ph{all:unset; cursor:pointer; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:.72rem; padding:3px 7px; border-radius:7px; background:var(--sh-surface2); color:var(--sh-text); border:1px solid var(--sh-line)}
.ph:hover,.ph:focus-visible{border-color:var(--sh-accent); color:var(--sh-accent)}
.tpl-prev{margin-top:8px; font-size:.8rem; color:var(--sh-muted); white-space:pre-wrap; line-height:1.45}
.tpl-prev em{font-style:normal; color:var(--sh-text)}
.fb.alias{display:block; width:100%; max-width:260px; box-sizing:border-box; margin-top:6px; padding:6px 10px; font-size:.82rem}
:host([data-ha]) .tpl{background:var(--card-background-color)}
:host([data-ha]) .tpl-ch.ch-wa{color:#15803d} :host([data-ha]) .tpl-ch.ch-tts{color:#6d28d9} :host([data-ha]) .tpl-ch.ch-push,:host([data-ha]) .tpl-ch.ch-push_title{color:var(--primary-color)} :host([data-ha]) .tpl-ch.ch-cause{color:#b45309}
/* ---------- Übersichtlichkeit (1.21): Kurzfassung, Erweitert, kompakte Zahlen ---------- */
.box-sum{margin:6px 0 0; font-size:.84rem; font-weight:600; color:var(--sh-text); opacity:.82; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden}
.box.coll.has-sum:not(.open) .box-desc{display:none}
.box.coll:not(.open) .box-tt p.box-sum{-webkit-line-clamp:2}
.box.coll.open .box-sum{display:none}
details.adv{margin-top:14px; border-top:1px dashed var(--sh-line); padding-top:4px}
details.adv > summary{list-style:none; cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:8px 2px; font-size:.84rem; font-weight:700; color:var(--sh-accent); user-select:none}
details.adv > summary::-webkit-details-marker{display:none}
details.adv .adv-chev{width:16px; height:16px; transition:transform .2s} details.adv[open] .adv-chev{transform:rotate(180deg)}
details.adv > .adv-b{padding-top:6px}
.dl-table{display:grid; grid-template-columns:auto minmax(0,150px) minmax(0,150px); gap:8px 12px; align-items:center; margin:2px 0 16px; justify-content:start}
.dl-table > b{display:flex; align-items:center; gap:6px; font-size:.76rem; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:var(--sh-muted)}
.dl-table > b .ic{width:15px; height:15px}
.dl-m{display:flex; align-items:center; gap:8px; font-size:.9rem; font-weight:600; padding-right:10px}
.dl-m .ic{width:18px; height:18px; color:var(--sh-muted)}
.num-f{position:relative; display:block}
.num-f input{all:unset; box-sizing:border-box; width:100%; padding:9px 30px 9px 12px; border-radius:10px; background:var(--sh-surface); border:1px solid var(--sh-line); color:var(--sh-text); font:inherit; font-size:.95rem; font-variant-numeric:tabular-nums; text-align:right; -moz-appearance:textfield}
.num-f input::-webkit-outer-spin-button,.num-f input::-webkit-inner-spin-button{-webkit-appearance:none; margin:0}
.num-f input:focus{border-color:var(--sh-accent); box-shadow:0 0 0 3px color-mix(in srgb, var(--sh-accent) 25%, transparent)}
.num-f i{position:absolute; right:12px; top:50%; transform:translateY(-50%); font-style:normal; font-size:.82rem; color:var(--sh-muted); pointer-events:none}
.fb-grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 14px}
.fb-grid .fb-row.inline{grid-column:1 / -1}
.info-btn{margin-left:4px; flex:none}
.info-btn.active{background:var(--sh-surface2); color:var(--sh-text)}
details.explain{border-radius:18px; border:1px solid var(--sh-line); background:var(--sh-surface); overflow:hidden}
details.explain > summary{list-style:none; cursor:pointer; display:flex; align-items:center; gap:10px; padding:16px 20px; flex-wrap:wrap}
details.explain > summary::-webkit-details-marker{display:none}
details.explain > summary > .ic:first-child{flex:none; width:20px; height:20px; color:var(--sh-accent)}
details.explain > summary b{font-size:.98rem}
details.explain > summary small{flex:1; color:var(--sh-muted); font-size:.82rem}
details.explain .wa-chev{flex:none; width:20px; height:20px; color:var(--sh-muted); transition:transform .2s}
details.explain[open] .wa-chev{transform:rotate(180deg)}
details.explain > .rules{padding:0 20px 18px}
.log-more{display:flex; justify-content:center; margin-top:10px}
.res-ok{padding:14px 18px}
.res-line{display:flex; align-items:center; gap:12px; flex-wrap:wrap}
.res-line > .ic{flex:none; width:22px; height:22px; color:#34d399}
.res-line > span{flex:1; min-width:200px; display:flex; flex-direction:column; gap:2px}
.res-line small{color:var(--sh-muted); font-size:.82rem}
@media (max-width:520px){
  .dl-table{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr); gap:8px; width:100%}
  .dl-m{padding-right:2px; font-size:.84rem}
  .fb-grid{grid-template-columns:minmax(0,1fr)}
}
.fb-row{display:flex; flex-direction:column; gap:6px; margin-bottom:14px; font-size:.86rem; color:var(--sh-muted)}
.fb-checks{display:flex; flex-wrap:wrap; gap:8px 22px}
.opt-block{margin-top:12px} .opt-block .small-note{margin:6px 0 0 26px}
.fb-check{display:inline-flex; align-items:center; gap:8px; color:var(--sh-text); font-size:.9rem; cursor:pointer}
.fb-row.inline{flex-direction:row-reverse; justify-content:flex-end; align-items:center; gap:10px}
.fb{width:100%; padding:11px 12px; border-radius:10px; background:var(--sh-surface); border:1px solid var(--sh-line); color:var(--sh-text); font:inherit}
:host(:not([data-ha])){color-scheme:dark}
select.fb,.fb select{-webkit-appearance:none !important; appearance:none !important; background-color:var(--sh-bg2) !important; color:var(--sh-text);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%239cc0ff' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat; background-position:right 10px center; padding-right:30px !important; cursor:pointer}
select.fb:hover{border-color:rgba(156,192,255,.5)}
select.fb option,select.fb optgroup{background-color:var(--sh-bg2); color:#fff}
.fb-err{color:#fda4af; font-style:normal; font-size:.78rem}
@media (max-width:860px){
  .shead{display:none}
  .srow,.srow.has-area{grid-template-columns:minmax(0,1fr) auto; row-gap:8px}
  .srow .s-sw.s-na{display:none} .srow .s-area select.fb,.srow .s-typ select.fb{width:auto; max-width:62%}
  .area-grid{grid-template-columns:1fr}
  .s-name{grid-column:1} .s-state{grid-column:2; grid-row:1; justify-self:end}
  .srow .s-sw{grid-column:1 / -1; display:flex; justify-content:space-between; align-items:center; padding-top:8px; border-top:1px dashed var(--sh-line)}
  .srow .s-sw::before{font-size:.84rem; color:var(--sh-muted)}
  .srow .s-sw::before{content:attr(data-label)}
  .s-del{grid-column:1 / -1; justify-content:flex-end}
  .savebar > span{display:none}
}

/* ---------- Neuer Aufbau (1.30): fünf Seiten, Fragen mit Antworten ---------- */
.body,.body.narrow{display:flex; flex-direction:column; gap:18px; max-width:792px; padding:16px 16px 130px}
.tabs,.narrow .tabs{position:static; align-self:stretch; display:flex; flex-direction:row; gap:2px; margin:0; padding:6px; overflow:visible; border-radius:18px; background:rgba(4,14,42,.6); border:0; backdrop-filter:none; -webkit-backdrop-filter:none}
.tab,.narrow .tab{flex:1 1 auto; flex-direction:column; justify-content:center; gap:4px; min-height:58px; padding:6px 4px; border-radius:13px; font-size:clamp(.7rem,3.1vw,.92rem); color:#c3d2f5; text-align:center}
.tab span{max-width:9.5em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.tab .ic{width:22px; height:22px}
.tab.active,.narrow .tab.active{background:var(--sh-accent); color:#fff; box-shadow:none}
.tab:focus-visible,.box-tg:focus-visible,.sen-n:focus-visible,.zi-o:focus-visible,.zb:focus-visible,.ck:focus-visible,.cp:focus-visible,.st-m button:focus-visible,.back:focus-visible,.zadd2:focus-visible{outline:3px solid #9dc0ff; outline-offset:2px}
.dot-err{top:8px; right:calc(50% - 20px)}
.is-embed .body{padding-top:12px}
.content{gap:14px}
.pg-h h1,.zh h1{margin:0; font-size:1.7rem; line-height:1.15; font-weight:700}
.pg-h p{margin:6px 0 0; color:var(--sh-muted); line-height:1.45; max-width:62ch}
.pg-s{margin:10px 0 0; font-size:1.2rem; font-weight:700}
.box,.box.coll{background:rgba(27,57,122,.42); border-radius:18px}
.box{padding:16px 18px}
.box.coll,.box.coll:not(.open):hover{padding:0; background:rgba(27,57,122,.42)}
.box.coll > .box-tg{padding:16px 18px; min-height:72px; gap:14px}
.box.coll.open > .box-tg{padding-bottom:16px}
.box.coll > .box-b{padding:14px 18px 18px; border-top:1px solid var(--sh-line)}
.box-tt h2{margin:0; font-size:1.1rem; font-weight:700}
.box.coll .box-sum,.box.coll.open .box-sum{display:block; margin:2px 0 0; font-size:.94rem; font-weight:400; color:var(--sh-muted); opacity:1; overflow-wrap:anywhere}
.box-act{flex:none; font-size:.88rem; font-weight:600; color:#9dc0ff}
.box-desc{margin:0 0 12px; font-size:.88rem; line-height:1.45; color:var(--sh-muted)}
.qrow{display:flex; align-items:center; gap:14px; padding:12px 0}
.qrow > div{flex:1; min-width:0; display:flex; flex-direction:column; gap:2px}
.qrow b{font-size:1rem; font-weight:600} .qrow small{font-size:.88rem; color:var(--sh-muted); line-height:1.4}
.qrow + .qrow,.sub + .qrow{border-top:1px solid var(--sh-line)}
.modsw,.modsw.on{background:none; border:0; border-radius:0; margin:0; padding:12px 0} .modsw b{font-size:1rem}
.sub + .modsw{border-top:1px solid var(--sh-line)}
.sw{flex:none; box-sizing:border-box; width:52px; height:30px; background:#47598a}
.sw i{width:24px; height:24px; background:#fff} .sw.on i{transform:translateX(22px)}
.sw::after{content:""; position:absolute; inset:-7px 0}
.sub{padding:12px 14px; margin:2px 0 12px; border-radius:14px; background:rgba(4,14,42,.45)}
.sub > small{color:var(--sh-muted); font-size:.88rem}
.cps{display:flex; flex-wrap:wrap; gap:8px; padding:8px 0}
.cp{all:unset; box-sizing:border-box; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; min-height:44px; min-width:44px; max-width:100%; padding:6px 14px; border-radius:22px; font-size:.94rem; font-weight:600; background:#1b3674; color:#b7c7ee; overflow-wrap:anywhere}
.cp .ic{width:16px; height:16px} .cp.on{background:var(--sh-accent); color:#fff}
.st-card{padding:20px; display:flex; flex-direction:column; gap:14px}
.st-t{display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px} .st-t h1{margin:0; font-size:1.7rem; line-height:1.15; font-weight:700} .st-t span{color:var(--sh-muted)}
.st-card.s-triggered{background:rgba(239,41,69,.25); border-color:var(--sh-alarm)} .st-card.s-pending{border-color:var(--sh-pending)}
.st-m{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px}
.st-m button{all:unset; box-sizing:border-box; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; min-height:76px; padding:12px 4px; border-radius:16px; font-size:.95rem; font-weight:600; background:#1b3674; color:#dbe6ff; text-align:center}
.st-m .ic{width:24px; height:24px}
.st-m .on.m-home{background:#34d399; color:#06281c} .st-m .on.m-away{background:#ffba5e; color:#3a2205} .st-m .on.m-night{background:#a78bfa; color:#1c0f45}
.st-l{display:flex; align-items:center; gap:10px; font-size:.95rem; color:#dbe6ff}
.zl{display:flex; flex-direction:column; gap:12px}
.zi{display:flex; align-items:center; gap:12px; padding:14px 16px; border-radius:18px; border:1px solid var(--sh-line); background:rgba(27,57,122,.42)}
.zi-o{all:unset; box-sizing:border-box; cursor:pointer; flex:1; min-width:0; display:flex; align-items:center; gap:14px; min-height:48px}
.zi-o > span:last-child{min-width:0; display:flex; flex-direction:column} .zi-o b{font-size:1.1rem} .zi-o small{font-size:.92rem; color:var(--sh-muted); overflow-wrap:anywhere}
.zi-ic{flex:none; width:44px; height:44px; display:grid; place-items:center; border-radius:13px; background:#1b3674; color:var(--zc)}
.zb{all:unset; box-sizing:border-box; flex:none; cursor:pointer; min-height:44px; min-width:96px; padding:0 16px; display:inline-grid; place-items:center; border-radius:22px; font-weight:700; background:#1b3674; color:#dbe6ff}
.zb.s-armed_away{background:#ffba5e; color:#3a2205} .zb.s-arming,.zb.s-pending{background:#fbbf24; color:#3a2205} .zb.s-triggered{background:var(--sh-alarm); color:#fff}
.zb.none{background:none; font-weight:500; font-size:.88rem; color:var(--sh-muted); cursor:default}
.zadd2{all:unset; box-sizing:border-box; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; min-height:56px; border-radius:18px; border:2px dashed #5d7fc9; font-weight:600}
.back{all:unset; cursor:pointer; align-self:flex-start; display:inline-flex; align-items:center; gap:6px; min-height:44px; font-weight:600; color:#9dc0ff} .back .ic{transform:rotate(90deg)}
.zh{display:flex; align-items:center; gap:12px} .zh h1{flex:1; min-width:0; overflow-wrap:anywhere} .zh .zname{flex:1; min-width:0; font-size:1.2rem; font-weight:700}
.ck{all:unset; box-sizing:border-box; cursor:pointer; display:flex; align-items:center; gap:12px; width:100%; min-height:60px; margin-top:10px; padding:10px 14px; border-radius:14px; border:2px solid var(--sh-line)}
.ck > i{flex:none; width:24px; height:24px; display:grid; place-items:center; border-radius:7px; border:2px solid #9dc0ff; color:#fff} .ck > i .ic{width:16px; height:16px}
.ck span{display:flex; flex-direction:column} .ck small{font-size:.88rem; color:var(--sh-muted)}
.ck.on{border-color:var(--sh-accent); background:#17377f} .ck.on > i{background:var(--sh-accent); border-color:var(--sh-accent)}
.ck + .sub{margin-top:8px}
.sen{border-top:1px solid var(--sh-line)} .sen:first-of-type{border-top:0}
.sen-m{display:flex; align-items:center; gap:12px; min-height:60px}
.sen-n{all:unset; box-sizing:border-box; cursor:pointer; flex:1; min-width:0; display:flex; align-items:center; gap:12px; min-height:48px} .sen-n > .ic{color:#9dc0ff}
.sen-n span{min-width:0; display:flex; flex-direction:column; align-items:flex-start} .sen-n b{font-weight:600; overflow-wrap:anywhere} .sen-n small{font-size:.84rem; color:var(--sh-muted)}
.sen-n .st{padding:2px 7px}
.sen-h{display:flex; justify-content:flex-end; gap:12px; font-size:.82rem; color:var(--sh-muted)} .sen-h span{width:52px; text-align:center} .sen-h span:first-child{width:66px; margin-right:-7px}
.sen-d{display:flex; flex-direction:column; gap:10px; padding:12px 14px; margin-bottom:12px; border-radius:14px; background:rgba(4,14,42,.45)}
.sen-d label{display:flex; flex-direction:column; gap:5px; font-size:.84rem; color:var(--sh-muted)} .sen-d .btn{align-self:flex-start}
.ev{padding:12px 0 4px; border-top:1px solid var(--sh-line)} .ev:first-child{border-top:0} .ev > b{font-weight:600} .ev > small{display:block; padding:4px 0 10px}
.evs{padding:4px 18px 8px}
.log-box .log{margin:0} .log-box .seg-ctl{margin-bottom:10px}
.btn{min-height:44px} .btn.sm{min-height:38px} .btn.del{margin-top:16px; color:#ffc2cb; border-color:#e0566c}
.tests{display:flex; flex-wrap:wrap; gap:10px}
.search{margin-bottom:8px} .addhost{min-width:0; flex:1 1 220px}
.sub-h{letter-spacing:0; text-transform:none; font-size:1rem; font-weight:600; color:var(--sh-text); margin:20px 0 4px}
.small-note{margin:4px 0 8px; font-size:.86rem; line-height:1.45}
.fb,.num-f input{font-size:1rem} .area-grid{grid-template-columns:1fr 1fr} .area-grid label{font-size:.86rem; justify-content:flex-end}
.dl-table{grid-template-columns:auto minmax(0,150px) minmax(0,150px)} .dl-table > b{letter-spacing:0; text-transform:none; font-size:.88rem}
.pin-areas{padding-left:0; gap:4px 10px} .pin-areas > span{font-size:.86rem} .pin-row{padding:14px 0} .pins .stable{border:0; border-radius:0}
.pin-h{letter-spacing:0; text-transform:none; font-size:1rem; color:var(--sh-text)}
details.explain{margin-top:12px; border-radius:14px} details.explain > summary{padding:12px 14px} details.explain > .rules{padding:0 14px 14px}
.dlg{position:fixed; inset:0; z-index:30; display:grid; place-items:center; padding:16px; background:rgba(3,9,28,.72)}
.dlg-b{box-sizing:border-box; width:min(340px,100%); padding:20px; border-radius:18px; border:1px solid var(--sh-line); background:var(--sh-bg2); color:var(--sh-text)}
.dlg-b h2{margin:0; font-size:1.15rem} .dlg-b p{margin:4px 0 14px; color:var(--sh-muted)} .dlg-b .fb{box-sizing:border-box; font-size:1.3rem; letter-spacing:4px} .dlg-a{display:flex; justify-content:flex-end; gap:10px; margin-top:16px}
@media (max-width:520px){ .zi{padding:12px} .zi-o{gap:10px} .zi-ic{width:38px; height:38px} .zb{min-width:84px; padding:0 12px} .box.coll > .box-tg,.box.coll > .box-b{padding-left:16px; padding-right:16px} .area-grid{align-items:end} }
@media (prefers-reduced-motion:reduce){ *{animation:none !important; transition:none !important} }
.box.coll:not(.open) .box-tt p.box-sum{display:block; -webkit-line-clamp:none; overflow:visible}
.sen-n span{gap:3px} .sen-m{padding:8px 0}
.pins .stable{overflow:visible} .pin-in .fb{min-width:0; flex:1 1 auto} .pin-row .pin-in{min-width:0} .pin-row.guest .pin-st{justify-self:start} .pin-row.guest .pin-areas{padding-left:0}
/* ---------- Kopfzeile und Menü bleiben beim Scrollen stehen (1.33) ---------- */
/* overflow:hidden würde „sticky“ aushebeln, clip nicht. Der Rand oben hält Platz für die Statusleiste des Handys. */
:host{--sh-it:var(--safe-area-inset-top, env(safe-area-inset-top, 0px)); --sh-ib:var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)); --sh-top:calc(66px + var(--sh-it))}
.app{overflow:visible; overflow:clip}
.top,.narrow .top,.app.is-narrow .top{position:sticky; top:0; z-index:6; box-sizing:border-box; height:var(--sh-top); padding-top:calc(6px + var(--sh-it)); padding-bottom:6px; background:#071538; border-bottom:0}
.app.is-narrow{--sh-top:calc(56px + var(--sh-it))}
.app.is-embed{--sh-top:0px; --sh-it:0px; --sh-ib:0px}
.tabs,.narrow .tabs{position:sticky; top:calc(var(--sh-top) + 8px); z-index:5; background:#081a45}
.tabs::before{content:""; position:absolute; z-index:-1; inset:-9px -100vw -8px; background:#071538; border-bottom:1px solid var(--sh-line); pointer-events:none}
.body,.body.narrow,.is-embed .body{padding-top:8px; padding-bottom:calc(130px + var(--sh-ib))}
.app{--sh-stick:calc(var(--sh-top) + 100px)}
.box,.content > *{scroll-margin-top:var(--sh-stick)}
.savebar{bottom:calc(20px + var(--sh-ib))}
.toast-host{top:calc(var(--sh-top) + 96px)}
:host([data-ha]) .tabs::before{background:var(--app-header-background-color, var(--primary-background-color))}
/* Handy quer: zu wenig Höhe, nur die Kopfzeile bleibt stehen */
@media (max-height:480px){.tabs,.narrow .tabs{position:relative; top:0} .app{--sh-stick:calc(var(--sh-top) + 12px)}}
/* ---------- Home-Assistant-Design (Beta): Farben aus dem aktiven HA-Theme ---------- */
:host([data-ha]){
  --sh-bg1:var(--primary-background-color); --sh-bg2:var(--secondary-background-color, var(--primary-background-color));
  --sh-surface:color-mix(in srgb, var(--primary-text-color) 5%, transparent); --sh-surface2:color-mix(in srgb, var(--primary-text-color) 9%, transparent);
  --sh-line:var(--divider-color); --sh-text:var(--primary-text-color); --sh-muted:var(--secondary-text-color); --sh-accent:var(--primary-color);
}
:host([data-ha]) .app{background:var(--primary-background-color)}
:host([data-ha]) .glow{display:none}
:host([data-ha]) .top{background:var(--app-header-background-color, var(--primary-background-color)); color:var(--app-header-text-color, var(--primary-text-color)); backdrop-filter:none; -webkit-backdrop-filter:none}
:host([data-ha]) .top .ttl span,:host([data-ha]) .top .iconbtn{color:inherit; opacity:.8}
:host([data-ha]) .logo{filter:none}
:host([data-ha]) .top .pill{color:inherit; background:rgba(255,255,255,.18); border-color:rgba(255,255,255,.45)}
:host([data-ha]) .top .inst{color:inherit; background:rgba(255,255,255,.15); border-color:rgba(255,255,255,.4)}
:host([data-ha]) .narrow .tabs{background:var(--primary-background-color)}
:host([data-ha]) .tab.active{background:var(--primary-color); color:var(--text-primary-color, #fff); box-shadow:none}
:host([data-ha]) .box{background:var(--ha-card-background, var(--card-background-color)); border-color:var(--ha-card-border-color, var(--divider-color)); box-shadow:var(--ha-card-box-shadow, none)}
:host([data-ha]) .box.coll:not(.open):hover{background:var(--ha-card-background, var(--card-background-color)); filter:brightness(.98)}
:host([data-ha]) .fb,:host([data-ha]) select.fb,:host([data-ha]) .fb select,:host([data-ha]) .np-field,:host([data-ha]) .np-menu,:host([data-ha]) .search{background-color:var(--card-background-color) !important; color:var(--primary-text-color)}
:host([data-ha]) select.fb option{background-color:var(--card-background-color); color:var(--primary-text-color)}
:host([data-ha]) .chip,:host([data-ha]) .si-tags i,:host([data-ha]) .pill{color:var(--primary-text-color)}
:host([data-ha]) .pill.on{color:var(--text-primary-color, #fff); background:var(--primary-color); border-color:var(--primary-color)}
:host([data-ha]) .hint,:host([data-ha]) .wa-note,:host([data-ha]) .wk-off,:host([data-ha]) .area-hint,:host([data-ha]) .drill-note,:host([data-ha]) .wa-info summary,:host([data-ha]) .chip.bat{color:var(--primary-text-color)}
:host([data-ha]) .wa-note .ic,:host([data-ha]) .hint .ic,:host([data-ha]) .wa-info summary .ic,:host([data-ha]) .area-hint .ic{color:var(--warning-color, #f59e0b)}
:host([data-ha]) .allgood,:host([data-ha]) .st.ok{color:var(--success-color, #16a34a)}
:host([data-ha]) .st.on,:host([data-ha]) .pa-row small.warn{color:var(--warning-color, #b45309)}
:host([data-ha]) .area.main,:host([data-ha]) .area.zone{background:var(--secondary-background-color, transparent)}
:host([data-ha]) .area-ic,:host([data-ha]) .np-ic{color:var(--primary-color)}
:host([data-ha]) .s-name > .ic,:host([data-ha]) .area-sw > .ic,:host([data-ha]) .tts-prev li > .ic,:host([data-ha]) .chev,:host([data-ha]) .box-chev,:host([data-ha]) .np-chev .ic{color:var(--primary-color)}
:host([data-ha]) .np-chip{color:var(--primary-text-color)} :host([data-ha]) .np-chip .ic{color:var(--primary-color)}
:host([data-ha]) .wk-bar.m-night,:host([data-ha]) .btn.primary,:host([data-ha]) .btn.danger{color:#fff}
:host([data-ha]) .btn.soft{color:var(--primary-color); background:color-mix(in srgb, var(--primary-color) 12%, transparent); border-color:color-mix(in srgb, var(--primary-color) 40%, transparent)}
:host([data-ha]) .drill-live{color:var(--primary-text-color)}
:host([data-ha]) .savebar{background:var(--card-background-color); color:var(--primary-text-color); box-shadow:0 8px 30px rgba(0,0,0,.25)}
:host([data-ha]) .tts-prev{background:color-mix(in srgb, var(--primary-color) 7%, transparent)}
:host([data-ha]) .tile .ic,:host([data-ha]) .siren-sum .ic,:host([data-ha]) .modsw.on > .ic,:host([data-ha]) .rule > .ic,:host([data-ha]) .np-x,:host([data-ha]) .thanks a{color:var(--primary-color)}
:host([data-ha]) .chip.zc,:host([data-ha]) .si-tags i.zt,:host([data-ha]) .area.zone .area-ic,:host([data-ha]) .area-sw > .ic{color:var(--primary-text-color)}
:host([data-ha]) .res-url code,:host([data-ha]) .yaml{background:var(--secondary-background-color, rgba(127,127,127,.12)); color:var(--primary-text-color)}
:host([data-ha]) .loadstate{background:color-mix(in srgb, var(--primary-text-color) 6%, transparent); color:var(--primary-text-color)}
:host([data-ha]) .banner.err{color:var(--error-color, #db4437)}
:host([data-ha]) .savebar > span,:host([data-ha]) .siren-sum.warn .ic,:host([data-ha]) .siren-sum.warn b{color:var(--warning-color, #b45309)}
:host([data-ha]) .drill-h > .ic{color:var(--error-color, #db4437)}
:host([data-ha]) .area.main{border-color:var(--divider-color)}
:host([data-ha]) .res-line > .ic{color:var(--success-color, #16a34a)}
:host([data-ha]) .num-f input{background:var(--card-background-color); color:var(--primary-text-color)}
:host([data-ha]) .info-btn{color:inherit}
:host([data-ha]) .info-btn.active{background:rgba(255,255,255,.2)}
:host([data-ha]) details.explain{background:var(--ha-card-background, var(--card-background-color))}
:host([data-ha]) .wk-track{background:linear-gradient(90deg,var(--divider-color) 1px,transparent 1px) 0 0/12.5% 100%, color-mix(in srgb, var(--success-color, #16a34a) 10%, transparent)}
.beta{display:inline-block; margin-left:6px; padding:1px 7px; border-radius:6px; font-size:.7rem; font-weight:800; letter-spacing:.3px; background:#facc15; color:#3b2f00; vertical-align:middle}
:host([data-ha]) .tabs,:host([data-ha]) .narrow .tabs{background:var(--ha-card-background, var(--card-background-color))}
:host([data-ha]) .tab{color:var(--secondary-text-color)} :host([data-ha]) .tab.active{color:var(--text-primary-color, #fff)}
:host([data-ha]) .box.coll,:host([data-ha]) .zi{background:var(--ha-card-background, var(--card-background-color)); border-color:var(--divider-color)}
:host([data-ha]) .cp,:host([data-ha]) .st-m button,:host([data-ha]) .zb,:host([data-ha]) .zi-ic{background:color-mix(in srgb, var(--primary-text-color) 10%, transparent); color:var(--primary-text-color)}
:host([data-ha]) .cp.on{background:var(--primary-color); color:var(--text-primary-color, #fff)}
:host([data-ha]) .st-m .on.m-home{background:#34d399; color:#06281c} :host([data-ha]) .st-m .on.m-away,:host([data-ha]) .zb.s-armed_away{background:#ffba5e; color:#3a2205} :host([data-ha]) .st-m .on.m-night{background:#a78bfa; color:#1c0f45}
:host([data-ha]) .zb.s-triggered{background:var(--sh-alarm); color:#fff} :host([data-ha]) .zb.none{background:none}
:host([data-ha]) .sub,:host([data-ha]) .sen-d{background:color-mix(in srgb, var(--primary-text-color) 5%, transparent)}
:host([data-ha]) .ck.on{background:color-mix(in srgb, var(--primary-color) 14%, transparent)}
:host([data-ha]) .box-act,:host([data-ha]) .back,:host([data-ha]) .sen-n > .ic{color:var(--primary-color)}
:host([data-ha]) .st-l{color:var(--primary-text-color)} :host([data-ha]) .sw{background:color-mix(in srgb, var(--primary-text-color) 30%, transparent)} :host([data-ha]) .sw.on{background:var(--primary-color)}
:host([data-ha]) .btn.del{color:var(--error-color, #db4437)}
`;

if (!customElements.get("safe-home-panel")) customElements.define("safe-home-panel", SafeHomePanel);
