<p align="center">
  <img src="docs/logo.png" width="120" alt="Safe Home Logo">
</p>

<h1 align="center">Safe Home</h1>
<p align="center"><b>Your autonomous alarm system for Home Assistant</b><br>
Arms and disarms itself, alerts you on every channel – and looks good doing it.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HACS-Custom-0b2463?style=for-the-badge" alt="HACS">
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.12%2B-0b2463?style=for-the-badge" alt="HA">
  <img src="https://img.shields.io/badge/Version-1.34.0-e8213b?style=for-the-badge" alt="Version">
</p>

<p align="center"><b>English</b> · <a href="README.de.md">Deutsch</a> · <a href="CHANGELOG.md">Release notes</a></p>

<p align="center"><img src="docs/preview-custom-tablet.jpg" alt="Safe Home – custom card on a tablet" width="100%"></p>

Safe Home turns your door, window and motion sensors into a full alarm system. It knows who is home and what time it is, and decides on its own whether it is in **Home**, **Away** or **Night** mode. When an alarm goes off, siren, lights, push, announcement and WhatsApp kick in – in your own words if you like. Everything is set up on its own page in the sidebar and operated with six dashboard cards.

> **Languages:** fully available in **English and German** – setup, cards, settings page, log, notifications and announcements. Cards and the settings page follow your user profile language; messages follow the system language (*Settings → System → General*). Other languages use English. The screenshots show the German interface.

---

## At a glance

| | |
|---|---|
| 🤖 **Autonomous** | Armed when everyone has left. Disarmed when someone comes home. Night mode by time – depending on who is home. Or a fixed weekly schedule. |
| 🚨 **Alarm on every channel** | Sirens, red alarm lights, critical push with camera snapshot and disarm button, announcement (Alexa too), WhatsApp with escalation. |
| 📋 **Who gets told what?** | Tap which message goes to which phone, via WhatsApp or as an announcement – with your own wording if you like. |
| 🏠 **Partitions & household** | Any number of partitions (garage, garden shed …) – switched together with the house if you like – plus household sensors such as water sensors. |
| 🧾 **Alarm reports & dry run** | A report for every alarm (the last 10 are kept). A dry run without siren shows whether every step works. |
| 🌴 **Vacation mode** | Lights turn on and off randomly in the evening, blinds move – while the system is armed. |
| 🔐 **PINs for everyone** | One PIN per user, guest PINs with a validity period, PIN per area, lock after wrong attempts. |
| 📱 **Six dashboard cards** | Standard, compact, tablet, square, badge and a full-screen card with weather, climate, covers, lights, cameras and more. During an alarm the whole card turns red. |
| ⚙️ **Dedicated settings page** | Deviations from the default are marked. Plus "What happens next?", function test and recommendations. |
| 🎨 **Two designs** | The Safe Home look or your Home Assistant theme – plus a matching HA theme "Safe Home" for the whole system. |

## Gallery

| Standard | Compact & badge | Square |
|---|---|---|
| <img src="docs/preview-standard.jpg" width="260" alt="Standard card"> | <img src="docs/preview-compact.jpg" width="280" alt="Compact card"><br><br><img src="docs/preview-badge.jpg" width="200" alt="Badges"> | <img src="docs/preview-square.jpg" width="240" alt="Square card"> |

| Alarm – the whole card turns red | Tablet |
|---|---|
| <img src="docs/preview-alarm.jpg" width="420" alt="Cards during an alarm"> | <img src="docs/preview-tablet.jpg" width="520" alt="Tablet card"> |

| Settings page | Partition | Smartphone |
|---|---|---|
| <img src="docs/panel-overview.jpg" width="330" alt="Overview"> | <img src="docs/panel-templates.jpg" width="330" alt="Setting up a partition"> | <img src="docs/panel-mobile.jpg" width="150" alt="Settings on a smartphone"> |

## Contents

- [Installation & first steps](#installation--first-steps)
- [The Safe Home page](#the-safe-home-page)
- [Modes & automation](#modes--automation) – [Day and night automation](#day-and-night-automation), [Weekly schedule](#weekly-schedule), [Vacation mode](#vacation-mode), [Delays & alarm duration](#delays--alarm-duration)
- [Sensors](#sensors) – [Type & announcements](#sensor-type--announcements), [Partitions](#partitions), [Household](#household-eg-water-sensors), [Batteries](#battery-monitoring)
- [When an alarm goes off](#when-an-alarm-goes-off) – [Siren](#audible-alarm), [Push](#push-notifications), [Announcements & Alexa](#announcements--alexa), [WhatsApp](#whatsapp-textmebot), [Notifications & texts](#notifications--texts), [Alarm reports](#alarm-reports), [Function test & dry run](#function-test-dry-run--triggering-an-alarm-from-a-sensor)
- [PINs & security](#pins--security)
- [Dashboard cards](#dashboard-cards)
- [Designs](#designs)
- [For your own automations](#for-your-own-automations) – entities, services, events
- [Troubleshooting](#troubleshooting)

---

## Installation & first steps

### Via HACS (recommended)
1. HACS → ⋮ → **Custom repositories** → `https://github.com/digital7even/safe_home`, category **Integration**.
2. Install **Safe Home** and restart Home Assistant.
3. **Settings → Devices & services → Add integration → Safe Home**.

### Manual
Copy the folder `custom_components/safe_home` to `config/custom_components/safe_home` and restart Home Assistant.

> The dashboard cards are loaded and registered as a dashboard resource automatically – nothing to add by hand. After an update, clear the browser cache or reload the app if needed.

### Ready in five minutes
Setup asks **five questions**:

1. Which sensors?
2. Which siren and which light?
3. Who gets notified?
4. Arm automatically?
5. PIN?

*Configure* under *Settings → Devices & services* later shows the same five questions. Everything else is configured in the sidebar under **Safe Home**:

1. **House → Which sensors?** – *Add suggestions* takes over door, window and motion sensors in one click. Per sensor: on *Away*, on *Night* or both.
2. **House → Armed when?** – pick the people and turn on *Every night* if you like.
3. **Messages** – tap who gets told what.
4. **People** – create a PIN for yourself.
5. **Overview → Test → Dry run** – play through an alarm once without the siren and check that every step works.

**Tip:** under *House → How much time?* tap only the front door, **not** the motion sensors – you can disarm when coming home, while a break-in through a window triggers immediately.

---

## The Safe Home page

After installation, **Safe Home** appears in the sidebar (administrators only). This is where you configure everything – in the same design as the cards.

| Page | Content |
|---|---|
| **Overview** | State of the house with the three modes, next planned step, open sensors, partitions to switch, **History**, **Recent alarms**, **Test** and **Appearance** |
| **House** (or *Apartment* or your own name) | Only the main area with *Home*, *Away* and *Night* |
| **Partitions** | Garage, basement and the like – each with its own page |
| **Messages** | Who gets told what? Plus phones, WhatsApp, announcements, water and household |
| **People** | PINs for users and guests |
| **Info** (ⓘ top right) | Android widget, dashboard resource status, version, links |

**House and partitions work the same way** – as questions that always show the current answer:

1. Which sensors?
2. Armed when?
3. How much time?
4. What happens on alarm?

*Change* opens a question. What you rarely need is at the end of the page under **Fine-tuning** (e.g. alarm duration, siren time window, weekly schedule, PIN lock).

- **House, apartment or your own name:** during setup or under *House → What is this area called?* you decide what your main area is called. The name is used on the page, on the cards, in messages, in the history and in the app. This guide calls it *House*.
- **Appearance** (under *Overview*): *Use the Home Assistant design* (beta), *Expand everything* and *Hide what is turned off* (default: on – settings of a switched-off feature only appear once you switch it on).
- **Straight to a page:** `/safe-home?page=house`, `?page=messages` or `?zone=z1` opens the matching place – the Android app does the same.

Changes only apply after **Save** – the bar appears at the bottom automatically. Safe Home validates everything first and shows errors at the right question. Only the switches *When everyone is away*, *Every night* and *Vacation mode* as well as arming and disarming apply immediately. With several instances, pick one at the top right.

## Modes & automation

| Mode | State | Monitors |
|---|---|---|
| 🏠 **Home** | disarmed | nothing |
| 🛡️ **Away** | armed | all selected sensors |
| 🌙 **Night** | partially armed | only the night sensors (e.g. doors and windows, no motion sensors) |

Switch modes on any card, via a service – or let Safe Home do it. The **home-zone automation** ("Presence detection") and **night mode on a schedule** ("Night time") each have a switch on the cards and under *House → Armed when?*; it applies immediately, without saving.

### Day and night automation

| Situation | Safe Home |
|---|---|
| Last person leaves the home zone | After the waiting time **Away** – even directly from night mode. |
| Someone comes home | **Away off** – even if someone else is already home, also during the entry delay or an alarm. At night, **night mode** returns after the waiting time (default 10 min). |
| **Night starts**, someone is home | **Night mode**. If Away was active automatically, it switches over. |
| **Night starts**, nobody home | **No night mode** – Away stays on or is switched on. |
| Someone comes home **at night** | Briefly disarmed, then night mode again after the waiting time (*Night mode again after coming home at night after … minutes*, 0 = stays disarmed). |
| **Night ends**, someone home | Disarmed ("good morning"). |
| **Night ends**, nobody there | Not disarmed but **Away** – the empty house stays protected. |

- People-related steps only apply with the home-zone automation switched on. Without it, Safe Home only follows the schedule and never disarms an empty house in the morning.
- **Short GPS dropouts** never disarm: whoever comes home must have been away when the system was armed or for at least five minutes – unless the house was empty.
- **Disarmed by hand at night:** the house stays off. With *Also after disarming by hand* it returns to Night after the waiting time if someone is home.
- **Away chosen by hand** is never overridden by the automation.
- On the page, *House → Armed when? → What exactly happens then?* shows these rules with your current times.

### Vacation mode
With the **Vacation mode** switch (*House → Vacation*, on the *Standard* card and in the app) Safe Home simulates presence – **while the system is set to Away or Night**:

- **Lights:** the selected lights turn on **randomly** for 10–45 minutes within the time window (default 18:00–23:30), not all at once.
- **Blinds** (optional): open and close at fixed times (default 07:30 and 20:00).
- At the end of the window and when disarming, **only the lights Safe Home turned on itself** are switched off.

### Weekly schedule
Under **House → Fine-tuning → Weekly schedule** you draw fixed armed times per weekday: drag bars for **Away** (orange) or **Night** (purple); outside the bars the system is **disarmed**. Drag the edges to change the time, drag the bar to move it, *Disarmed* erases. Grid: 15 minutes. *Copy Monday to Tue–Fri* and *Clear all* help with setup.

- Only active while **"Presence detection" is off**.
- At the start of a bar the system arms (with exit delay), at the end it disarms – but only if the schedule armed it. Manual modes and running alarms stay untouched.
- Bars that meet across midnight (e.g. Tue 22–24 and Wed 0–6) count as one period.
- While the schedule is active, the night-mode schedule pauses – they never overlap.

### Delays & alarm duration
- **Exit and entry delay** separately for Away and Night – under *House → How much time?*. The exit delay can be skipped on any card with **"Arm now"**.
- Only sensors under *Which door do you come home through?* start the countdown. Closing the door doesn't end it – only disarming does. If a sensor **without** delay reports during the countdown (e.g. motion in the living room), the alarm starts **immediately**.

| Setting | Meaning |
|---|---|
| **Alarm duration** | How long the alarm stays active; afterwards armed again (if *re-arm afterwards* is on), otherwise until disarmed. `0` = until disarmed. |
| **Siren duration** | How long the siren sounds; afterwards the alarm continues **silently** – push, WhatsApp and lights keep running. `0` = for the entire alarm duration. |

Example: alarm 10 min, siren 3 min → 3 minutes of siren, 7 minutes of silent alarm, then armed again.

---

## Sensors

### Sensor type & announcements
For each sensor you choose the **type** – **door contact, window contact, motion sensor, presence sensor, water sensor or camera**. Safe Home suggests it from the device class. The type determines the wording of all messages:

| Type | Push / WhatsApp / log | Announcement |
|---|---|---|
| Door contact | Door opened: Front door | Attention, possible break-in! Open door detected: Front door. |
| Window contact | Window opened: Kitchen | Attention, possible break-in! Open window detected: Kitchen. |
| Motion sensor | Motion detected: Hallway | Attention, possible break-in! Motion detected: Hallway. |
| Presence sensor | Presence detected: Living room | Attention, possible break-in! Person detected: Living room. |
| Camera | Camera detected motion: Driveway | Attention, possible break-in! Motion detected on camera: Driveway. |
| Water sensor | Water detected: Basement | Attention, water alarm! Water detected: Basement. |

All of these texts and the sensor names can be changed with [custom texts](#notifications--texts).

**More protection**
- **Open windows when arming:** bypass and report, or block arming. A bypassed sensor is monitored again as soon as it closes.
- **Tamper/radio loss:** notification when a sensor becomes unavailable while armed.
- **No false alarms after restarts:** only real changes from "closed" to "open" trigger.
- **Restart at the wrong moment:** if an alarm or countdown is running, Safe Home continues after a Home Assistant restart – with siren, remaining time and pending WhatsApp escalation.

### Partitions
Besides the **house** (Home / Away / Night) you can create **any number** of partitions, e.g. *Garage*, *Garden shed* or *Workshop*. A partition only knows **Armed** and **Disarmed** and gets its own entity `alarm_control_panel.<name>`. Tap it in the list to set it up.

**Armed when?** – combine as you like; with nothing selected you switch by hand only:

| Choice | What happens |
|---|---|
| **Together with the house** | Switches on and off automatically with the house. You choose whether on *Away*, on *Night* or both. *Home* turns it off again. |
| **By time** | Armed at the start time on selected weekdays, disarmed at the end time (e.g. 18:30–06:00, Mon–Fri) |
| **When people are away** | Armed when all selected people are away; disarmed as soon as one returns |

- You can still switch the partition on its own at any time.
- Together with the house, the **longer** of the two exit delays applies. *Arm now* applies to both.
- **Time and house:** when the time ends, the partition stays armed as long as the house is armed – and vice versa.
- **Time and people:** at the start time it only arms if none of the selected people are there.
- Whoever disarms the house also disarms partitions that follow it – even if the partition otherwise asks for its own PIN.

Each partition also has its own times to leave and disarm, its siren (*Same as the house*, *Own siren*, *No siren*) and the question *PIN needed?*.

**One sensor, several areas:** it only triggers in the areas that are currently armed. If the garage door belongs to the house and to the partition *Garage*, only the garage reports when the garage is armed, and only the house when it is set to *Away*. If both are armed, both go into alarm – with **one combined message**, and the siren is turned on only once.

Alarms use the same outputs as the house – always naming the partition, e.g. *"🚨 ALARM – Garage"*. On the cards, partitions appear as a list or dots; an alarm in a partition turns the whole card red and shows a banner with a disarm button.

### Household (e.g. water sensors)
Under **Messages → Water and household** you add sensors that are monitored **independently of the alarm system** – also in Home mode. They never trigger a siren but report via **push**, **WhatsApp** and/or **announcement**.

- Per sensor you choose **"Report when"** – e.g. *Wet* for a water sensor. Other entities work too (e.g. `sensor.dryer_status` = `done`).
- **Suggestions:** all water sensors in one click. Where the message and the **all clear** ("Washing machine is dry again") go is set under [Messages](#notifications--texts).
- Reporting sensors appear on the cards (💧) and in the log; automations can use the attribute `household_alerts`.

### Battery monitoring
Safe Home checks the batteries of all monitored sensors (battery entity of the same device or the `battery_level` attribute). Below the threshold (default **20 %**, 5–90 %) a yellow chip appears on the cards, a log entry is written and – if selected under *Messages* – a message is sent. Each battery is reported only once until it has been replaced (5 % above the threshold).

---

## When an alarm goes off

| Channel | What happens |
|---|---|
| 🔊 **Siren** | `siren`, `switch`, `input_boolean` or `script` – fine-tuned by mode, time window and sensor |
| 💡 **Alarm lights** | Selected lights turn red and are restored when disarming |
| 📱 **Push** | Companion App, optionally **critical** (bypasses silent mode), with **camera snapshot** and *Silence siren* / *Disarm* buttons |
| 🗣️ **Announcement** | Via speakers (TTS) and/or Alexa – matching the sensor type |
| 💬 **WhatsApp** | Via TextMeBot, with escalation to further recipients and all clear |
| 🖥️ **Cards** | The whole card turns red and pulses – everything returns to normal when disarmed |
| ⚙️ **Automations** | Event `safe_home_triggered`, persistent notification in Home Assistant |

### Audible alarm
Choose sirens and alarm lights under **House → What happens on alarm?**. When the siren may be loud is set under **House → Fine-tuning**:

| Setting | Meaning |
|---|---|
| **When may the siren be loud?** | On *Away* and/or *Night* (default: both) |
| **Only in a time window** | From–to, also across midnight. Default: around the clock |
| **Sensors without siren** | Tap them – the siren stays silent for these sensors |

If a rule applies, the alarm is **silent**: push, WhatsApp, lights (and by default the announcement) run, only the siren stays off; the log names the reason. If a sensor that may trigger the siren reports meanwhile, the siren starts afterwards. **Panic alarm** and manual triggering always sound.

### Push notifications
Under **Messages → Which phones?** you pick the smartphones with the Companion App. What goes to which phone is set [above it](#notifications--texts). Under *Fine-tuning*: *Alarms ring even in silent mode* and the *Disarm* button (with device unlock). The camera snapshot is chosen under *House → Fine-tuning*.

### Announcements & Alexa
Under **Messages → Announcements on speakers** you choose the TTS service and speakers. Plus:
- **Announcement during the entry delay** – *"Please disarm the alarm system within 30 seconds."*, repeated with the remaining time (default every 10 s, 0 = once).
- **Announcement during a silent alarm**. For which events there is an announcement (alarm, entry delay, household) is chosen under [Messages](#notifications--texts).
- **Alexa devices** ([Alexa Media Player](https://github.com/alandtse/alexa_media_player)): selectable after turning on *Use Alexa devices*; they speak with the normal Alexa voice, no TTS service needed.

### WhatsApp (TextMeBot)
Safe Home sends alarms straight to WhatsApp – no automation needed. Configure under **Messages → WhatsApp**.

> **Important:** [TextMeBot](https://textmebot.com) is a **paid third-party service** (not by Safe Home, Home Assistant or WhatsApp). There is no delivery guarantee – use WhatsApp only in addition to push and siren. Phone numbers and texts are sent to TextMeBot.

| Setting | Meaning |
|---|---|
| **Recipients** | Name, WhatsApp number (international, e.g. `+491701234567`, or group ID) and TextMeBot API key. Up to 10, each with an **Active** tick |
| **Send: immediately / after X min** | With a delay = **escalation**: only if the alarm hasn't been switched off by then |
| **All clear** | Everyone who received an alarm message gets "✅ All clear …" when it is switched off (if selected under *More messages*) |
| **Other messages** | Mode changes, open sensors, tamper, wrong PIN, battery, household – as selected (to recipients set to "immediately") |

Which messages go via WhatsApp and their wording are set under [Messages](#notifications--texts). The pre-filled example data is never sent to. Prefer an automation? See [`docs/automation-whatsapp.yaml`](docs/automation-whatsapp.yaml) – please use only one of the two variants.

### Notifications & texts
Under **Messages** every event shows who is told about it. Just tap: blue means "is notified".

| Events | Who |
|---|---|
| Intrusion, someone comes home, armed and disarmed, water and household – under *More messages*: all-clear, open sensors, sensor unavailable, wrong PIN, battery low | each phone separately, **WhatsApp** and **Announcement** (once switched on) |

- **Custom texts:** under *Fine-tuning* you change the wording of push, WhatsApp and announcements, for the alarm also per sensor type. A push text applies to all phones alike.
- **Placeholders** such as `{sensor}`, `{cause}`, `{mode}`, `{zone}`, `{time}`, `{date}` or `{name}` – tap to insert, with **live preview**. Unknown placeholders stay as they are; **Default** resets a text.
- **Custom name for a sensor:** tap the sensor under *House* or *Partitions*. The name is used in push, WhatsApp, announcements, the history and on all cards.

Example: *Alarm – text* = `{sensor} triggered at {time} – please check now!` → *"Front entrance triggered at 21:47 – please check now!"*

### Alarm reports
Safe Home creates a **report** for every alarm. You find it in the overview under **Recent alarms**, and for automations and the Android app as the attribute `reports`. A report shows, with times:

- which sensor triggered **first** and which ones followed
- which areas were affected
- siren on, silenced and off, alarm light
- every push notification, WhatsApp message and announcement with ✓ or ✗
- **who disarmed** (with a PIN, its owner)

If a camera is set, the **camera image from the moment of the alarm** is saved. The **last 10 reports** are kept even after a restart.

### Function test, dry run & triggering an alarm from a sensor
Under **Overview → Test** you check single outputs (notification, siren 3 s, alarm light 5 s, announcement, WhatsApp).

**Dry run:** choose a sensor and tap **Dry run**. Safe Home plays through a complete alarm – trigger, push, WhatsApp, announcements and light, exactly as configured.
- The **siren stays off**, all messages are marked **"TEST"**.
- Afterwards you see every step with ✓ or ✗, e.g. *"Push to Pixel ✓"* or *"WhatsApp to Anna ✗"*.
- After 2 minutes Safe Home resets automatically, earlier with **Reset**.

Or trigger a **real alarm from a sensor**:

1. Choose **Alarm system** (house and partitions) or **Household**, then a sensor.
2. **Trigger alarm** – confirm with a second click.
3. Sirens, lights, announcement, push and WhatsApp run **exactly as in an emergency**, with the real wording – the word "test" appears nowhere.
4. **Reset** ends everything and restores the previous state.

Let your housemates and WhatsApp recipients know beforehand.

---

## PINs & security

Under **People** every Home Assistant user gets their **own PIN**; plus **guest PINs**, e.g. for tradespeople or holiday guests.

| | |
|---|---|
| **User PINs** | One PIN per user. 🎲 creates a random 6-digit PIN, 👁 shows it. |
| **Guest PINs** | Name, PIN, **valid from** / **valid until** (optional), can be disabled. Status: *Active*, *Scheduled*, *Expired*, *Disabled*, *Unlimited*. |

- **Use PINs** – main switch under *PIN for the house*.
- **Per area:** whether the house needs a PIN is set under *PIN for the house*, for a partition under *PIN needed?*. An area without an assigned PIN can be operated without a PIN.
- **Per PIN:** *Valid for* – e.g. the tradesperson only *Garage*.
- **Silencing the siren** also requires the PIN (can be turned off) – a burglar at the wall tablet can't silence it. Automations using `safe_home.silence` need no PIN.
- **Lock after wrong PINs:** after 5 wrong attempts (adjustable) locked for 5 minutes, with a critical push. Survives restarts.
- Log and messages name whose PIN was used. PINs are at least 4 characters long and unique.
- **Panic alarm:** hold the button on the card for 2 seconds or call `safe_home.panic`.

---

## Dashboard cards

Six variants, all available under **Add card**. During an alarm – in the house or a partition – **the whole background of every card turns red**; when disarmed, everything returns to normal.

| Card | Type | For |
|---|---|---|
| **Standard** | `custom:safe-home-card` | All information stacked |
| **Compact** | `custom:safe-home-compact-card` | Only the state (with countdown) and the three modes |
| **Tablet** | `custom:safe-home-tablet-card` | All information, one to three columns by width, large buttons |
| **Square** | `custom:safe-home-square-card` | 1:1 for small wall displays: state, modes, round SOS button |
| **Badge** | `custom:safe-home-badge-card` / `custom:safe-home-badge` | Logo and state, transparent – also as a real dashboard badge |
| **Custom** | `custom:safe-home-custom-card` | Full screen for smartphone & tablet with many modules |

```yaml
type: custom:safe-home-card
entity: alarm_control_panel.safe_home
```

### Options (all variants)
```yaml
title: My home          # optional
layout: standard        # standard | compact | tablet | custom
show_automation: true   # home-zone & night automation, people
show_sensors: true      # open / bypassed sensors
show_events: true       # log
events_count: 5         # tablet: default 8
show_panic: true        # panic button (hold 2 s)
zones_display: inline   # tablet & custom: inline | dots | hidden
background_color: [20, 110, 70]   # custom background colour (red, green, blue)
haptic: true            # vibrate on tap
night_view: false       # night view: black, clock and state only (not Compact)
night_from: "22:00"     # night view from
night_to: "06:30"       # night view until
night_full: true        # black out the whole screen (default: Tablet & Custom yes, others no)
```
**Arm immediately:** press and hold *Away* or *Night* for about half a second – the exit delay is skipped.

**Night view:** follows the time of day, not the *Night* mode. A tap shows the normal card; one minute after the last touch it goes dark again. On alarm, entry delay and household messages it appears immediately. *Black out the whole screen* applies on every device showing this dashboard – for a wall tablet, best create a separate dashboard. A card cannot change the brightness of the display itself; Fully Kiosk Browser, for example, can.

If a PIN is required, a keypad opens. Set the **background colour** in the card editor with three sliders – surfaces, text and accent are derived to match.

### Square
```yaml
type: custom:safe-home-square-card
entity: alarm_control_panel.safe_home
show_panic: true        # round SOS button (hold 2 s)
square_status: false    # current mode, large
square_persons: false   # people home / away
square_view: all        # all = one view, swipe = swipe pages
```

### Badge
```yaml
type: custom:safe-home-badge-card
entity: alarm_control_panel.safe_home
show_zones: true      # partitions as dots
zone_names: false     # names next to the dots
show_name: false      # system name below the state
red_logo: false       # red instead of white logo (for light backgrounds)
```

### Custom – full screen for smartphone & tablet
Everything from the standard layout plus modules that can each be switched on and off in the editor, arranged by drag & drop and scaled in four sizes.

| Smartphone | Tablet |
|---|---|
| <img src="docs/preview-custom-phone.jpg" width="240" alt="Custom card smartphone"> | <img src="docs/preview-custom-tablet.jpg" width="520" alt="Custom card tablet"> |

| Module | Shows |
|---|---|
| **Clock & greeting** | Large time, "Good morning/afternoon/evening" and date |
| **People** | Profile pictures with *Home*, *Away* or zone name and since when |
| **Weather** | Temperature, condition, humidity, wind, pressure, forecast (2–8 entries) |
| **Room climate** | Thermometers and humidity per room, coloured by temperature |
| **Covers** | Up / stop / down, grouped by room – classic or as an animated cover |
| **Lights** | Lights and switches as tiles, with brightness and "All off" |
| **Scenes & scripts** | One tap starts them |
| **Cameras** | Live snapshots, refreshed automatically |
| **Fuel prices** | Up to 4 petrol stations (e.g. Tankerkönig), cheapest open one highlighted green |
| **Custom widgets 1–4** | Any dashboard cards as YAML – including HACS cards |
| **Alarm system** | Automation switches, open sensors, log, panic button |

<details>
<summary><b>All options of the custom card</b></summary>

```yaml
type: custom:safe-home-custom-card
entity: alarm_control_panel.safe_home
device: auto            # auto | phone | tablet
fullscreen: true        # fills the screen – best in a panel view
accent: auto            # auto | blue | indigo | cyan | emerald | amber | red
show_clock: true
show_people: true
people: []              # empty = people of the alarm system
show_weather: true
weather_entity: weather.forecast_home
show_forecast: true
forecast_days: 5
show_climate: true
climate_entities: [sensor.living_room_temperature, sensor.living_room_humidity]
show_covers: true
cover_entities: [cover.living_room, cover.bedroom]
covers_group_by_area: true
covers_design: animated # classic | animated
show_lights: true
light_entities: [light.living_room]
show_scenes: true
scene_entities: [scene.movie_night]
show_cameras: true
camera_entities: [camera.driveway]
camera_refresh: 10      # seconds
show_fuel: true
fuel_entities: [sensor.aral_main_street_super_e10]
fuel_sort: false        # true = cheapest first
show_custom_1: true     # custom widgets 1–4
custom_1_title: Energy
custom_1_card:
  type: entities
  entities: [sensor.power_consumption]
widget_sizes:           # xs | s | m | l – via − / + in the editor
  cameras: s
layout_order:           # set by drag & drop
  a: [alarm, people, automation, panic]
  b: [weather, climate, fuel, cameras, custom1]
  c: [covers, lights, scenes, sensors, events]
```
</details>

**Arranging:** in the card editor under *Layout* by drag & drop, or directly on the dashboard (edit mode) via each widget's handle. On smartphones the columns are stacked.

**If a custom widget causes errors:** Safe Home stops only that widget and shows the reason and *Try again* in its place – for example if it keeps rebuilding itself or reports errors five times in a row. If the page crashes or freezes while a widget is starting, the widget stays paused the next time you open the page in this browser. If a third-party widget computes endlessly, a card cannot interrupt it: close the page and open it again.

---

## Designs

### Home Assistant theme (Beta)
Under **Info → Display → Use Home Assistant theme** <sup>(Beta)</sup> the Safe Home page **and all cards** use the colours of your active HA theme (light or dark) – helpful with display problems caused by custom themes. The state colours stay, on light backgrounds the red logo is used. Applies on all devices after saving.

### "Safe Home" theme for all of Home Assistant
Safe Home ships its own HA theme with a light and a dark mode – it is added automatically at startup. Select it under **Profile → Theme → Safe Home**, also for individual dashboards. It remains available after *Reload themes*.

---

## For your own automations

### Entities
| Entity | Description |
|---|---|
| `alarm_control_panel.safe_home` | The alarm system (Home / Away / Night) |
| `alarm_control_panel.<partition>` | One per partition (armed / disarmed) |
| `switch.safe_home_presence_automation` | Home-zone automation on/off |
| `switch.safe_home_night_automation` | Night-mode schedule on/off |
| `switch.safe_home_vacation_mode` | Vacation mode on/off |
| `binary_sensor.safe_home_open_sensors` | On when a monitored sensor is open |
| `binary_sensor.safe_home_siren_active` | On while the siren is sounding |
| `sensor.safe_home_last_event` | Last log entry |
| `sensor.safe_home_last_alarm` | Time of the last alarm |
| `sensor.safe_home_people_home` | Number of people at home |

*(Exact IDs depend on name and language.)* Useful attributes of the alarm system: `triggered_sensors`, `silent_alarm`, `silent_reason`, `household_alerts`, `zones`, `sensor_names`, `main_area` (`house`, `apartment` or your own name), `next_event` (next planned step), `reports` (last 10 alarm reports) and `vacation`.

### Services
| Service | Description |
|---|---|
| `alarm_control_panel.alarm_disarm / alarm_arm_away / alarm_arm_night` | Standard Home Assistant services |
| `safe_home.panic` | Immediate alarm |
| `safe_home.silence` | Sirens off, alarm continues (optional `code`) |
| `safe_home.skip_exit_delay` | Skip a running exit delay (partitions too) |
| `safe_home.set_auto_mode` | Switch the automations (`enabled`, optional `night`) |

### Events
- `safe_home_triggered` – `cause`, `mode`, `name` (partitions: `mode: zone`, plus `zone` and `zone_id`)
- `safe_home_state_changed` – `state`, `mode`, `changed_by`

```yaml
# Example: open all covers on alarm
trigger:
  - platform: event
    event_type: safe_home_triggered
action:
  - service: cover.open_cover
    target:
      area_id: ground_floor
```

---

## Troubleshooting

**"Configuration error" after starting the app / cards missing:** Safe Home delivers the cards like a HACS card – the file lives in `config/www/safe_home/` and is registered as a **dashboard resource** (`/local/safe_home/safe-home-card.js`). If the `www` folder didn't exist before, **restart Home Assistant once more**. **Info** (ⓘ) shows the status; if there is a problem, *Register now* appears there.

**Dashboards/resources in YAML mode:** please add the resource yourself:
```yaml
lovelace:
  resources:
    - url: /local/safe_home/safe-home-card.js
      type: module
```

**"Custom element doesn't exist: safe-home-…":** Safe Home registers its cards correctly even when other cards replace the element registry. If the message still appears, please post the build ID from the card editor and a screenshot of the browser console (F12) in an [issue](https://github.com/digital7even/safe_home/issues).

**Device keeps jumping to the login page** (e.g. Fully Kiosk): set the start URL to the dashboard, allow web storage and turn off clearing cache/cookies on reload.

**Custom texts don't appear:** under *Messages → Fine-tuning* check that *Use custom texts* is on, then save. A text that equals the default exactly is not stored.

---

## Note

Safe Home is a software alarm system based on Home Assistant. It does not replace a certified intrusion alarm system with backup power and connection to a monitoring service. For maximum reliability, use a UPS for the Home Assistant server and the radio gateway.

---

<p align="center">
  Made with ❤️ in Germany.<br>
  Thank you for using <b>Safe Home</b>!<br><br>
  <a href="https://github.com/digital7even"><b>Digital7even</b></a>
</p>
