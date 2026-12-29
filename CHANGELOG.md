# Changelog

All notable changes to Safe Home. German version: [CHANGELOG.de.md](CHANGELOG.de.md)

## 1.34.0 – Custom widgets no longer bring down the dashboard

### New
- **Faulty widgets are stopped individually:** the reason and *Try again* appear in their place, and the rest of the dashboard keeps running. This applies when a widget keeps rebuilding itself or reports errors five times in a row.
- **Crash protection:** if the page crashes or freezes while a custom widget is starting, that widget stays paused the next time you open the page. You can always get back into the dashboard.

### Changed
- **Widgets keep running:** when the card redraws, custom widgets are no longer detached and attached again. Cameras, maps and charts no longer restart all the time.
- **Alarm first:** state and buttons appear before the custom widgets, which then load one after the other.
- **Own frame:** a widget can no longer extend over other areas.

### Fixed
- A widget that kept requesting a rebuild could freeze the whole dashboard.

## 1.33.0 – Header and menu stay in place

### Fixed
- **Settings page:** the header and menu stay at the top while scrolling. Until now they could be scrolled out of view.
- **Phone:** the header no longer sits under the status bar (time, battery), and the *Save* button no longer sits behind the navigation bar.
- On a phone in landscape only the header stays in place, so there is enough room for the content.

## 1.32.0 – House, apartment or your own name

### New
- **You decide what your main area is called:** *House*, *Apartment* or your own name, e.g. *Office*.
  - Set it under *House → What is this area called?*, or in the first step of a new setup.
  - The name is used on the page, on the cards, in messages, in the history and in the app (from 0.20.0).
  - Without a choice the area is called *House*. Settings, entities and automations are unchanged.

## 1.30.0 – Settings reorganised, partitions together with the house

### New
- **Partitions “Together with the house”:** garage and the like arm and disarm automatically. Per partition you choose whether on *Away*, on *Night* or both.
  - No matter whether you or the automation switches the house. You can still switch partitions on their own at any time.
  - Can be combined with times and people.
  - Existing partitions behave as before until you turn it on.
  - Good to know: whoever disarms the house also disarms partitions that follow it – even if they otherwise ask for their own PIN.
- **Settings on five pages:** *Overview*, *House*, *Partitions*, *Messages* and *People*. House and partitions are no longer mixed.
  - Each partition has its own page with everything that belongs to it.
  - House and partitions ask the same questions: *Which sensors? Armed when? How much time? What happens on alarm?* The current answer is always shown below.
  - Rarely used settings are at the end under *Fine-tuning*.
- **Tap messages instead of a table:** for every event you tap who is told about it. On phones everything is now visible without scrolling sideways.
- **History and switching on the overview:** switch house and partitions right there. The history updates by itself.
- **Also after disarming by hand (night):** if you like, the house returns to Night after the waiting time. Default: off.
- **Cards:** open sensors of partitions now appear as well, with the name of the partition.
- **Direct addresses** such as `/safe-home?zone=z1`, also used by the Android app.

### Fixed
- **Restart during an alarm:** the alarm was lost. It now continues with siren, remaining time and WhatsApp escalation.
- **Restart during a countdown:** when leaving, the system was armed at once; when coming home, the countdown was gone. Both now continue; the time to disarm starts over.
- **Restart with unknown location:** could look like someone coming home and disarm.
- **Coming home while someone else is already home:** *Away* is now disarmed automatically in that case too. Short GPS dropouts do not disarm.
- **Planned switches** (“everyone left”, “back to Night”) and the wrong-PIN counter survive a restart.
- **Vacation mode** no longer turns off a light that is on for the alarm.
- **Alarm lights with two areas in alarm** reliably turn off afterwards.
- **Test alarm:** if you save while it is running, it is reset cleanly.

### When updating
- All settings are carried over, nothing needs to be set up again.
- The *main area* is now called *house* everywhere.

## 1.29.0 – Cards: press and hold, vibration and night view

### New
- **Press and hold = arm immediately:** Hold *Away* or *Night* on a card for about half a second and Safe Home arms without the exit delay. The button fills up while you hold it. This also works for *Arm* on partitions.
  - If a PIN is required for arming, it is still requested.
  - If the exit delay is already running, only the rest is skipped.
- **Vibrate on tap:** Every tap on the cards vibrates briefly, press and hold a bit stronger. Can be turned off in the card editor. The *Vibrate* switch in your Home Assistant profile must be on.
- **Night view:** At times you choose (default 22:00–06:30) the card turns black and shows only the clock and the state, heavily dimmed.
  - A tap shows the normal card. One minute after the last touch it goes dark again.
  - On alarm, entry delay and household messages the normal card appears immediately.
  - *Black out the whole screen* also covers the header, sidebar and other cards – meant for wall tablets. It is preselected for *Tablet* and *Custom*.
  - The clock moves slightly every minute to prevent burn-in on OLED displays.
  - Available for *Standard*, *Tablet*, *Square* and *Custom*. Turn it on in the card editor.

## 1.28.0 – “Simple / All settings” switch removed

### Removed
- **The *Simple / All settings* switch:** it only hid a few settings that were mostly collapsed anyway and added no real value. The Safe Home page shows all settings again, as before 1.27.0. To see less, use *Hide sub-options of disabled features* under *Info* as before.

### Unchanged
- Settings that differ from the default are still marked with a dot, *“Default: …”* and a reset button.

## 1.27.0 – Areas, reports, vacation mode and simpler settings

### New
- **One sensor in several areas:** Each sensor can belong to the main area **and** to any number of sub-areas (previously exactly one area). It only triggers in the areas that are currently armed.
  - Example: garage door in the main area and in the sub-area “Garage”. If only the garage is armed, only the garage reports. If only the house is set to *Away*, only the main area reports.
  - If both are armed, both go into alarm. There is still **only one combined message** listing all affected areas, and the siren is turned on only once.
- **Any number of sub-areas:** The limit of three sub-areas is gone. Existing sub-areas stay as they are.
- **What happens next?** One line shows the next planned step, e.g. *“22:30 → Night (schedule)”*, *“Everyone left → 17:58 Away”* or *“Garage: 22:00 → armed”*.
  - It takes into account delays, alarm duration, presence, night time, the weekly plan, sub-area schedules and vacation mode.
  - Shown in the overview of the Safe Home page, on the *Standard* and *Tablet* cards and as the attribute `next_event`.
- **Alarm reports:** Every alarm gets a report with times. It shows:
  - which sensor triggered first and which ones followed
  - siren on, silenced and off, alarm light
  - every push notification, WhatsApp message and announcement, each with ✓ or ✗
  - who disarmed
  - the camera image from the moment of the alarm, if a camera is set

  The **last 10 reports are kept even after a restart**. You find them in the overview under *Recent alarms* and as the attribute `reports`, e.g. for the Android app.
- **Dry run** (in addition to the existing function test): The dry run plays through a complete alarm from a sensor – trigger, push, WhatsApp, announcements and light. The **siren stays off** and all messages are marked **“TEST”**.
  - Afterwards you see every step with ✓ or ✗.
  - It resets automatically after 2 minutes.
  - The existing single tests and *Trigger an alarm from a sensor* are unchanged.
- **Vacation mode:** A new *Vacation mode* switch. While it is on and the system is set to *Away* or *Night*, Safe Home simulates presence:
  - Selected lights turn on and off randomly for 10–45 minutes within a time window.
  - Blinds optionally open and close at fixed times.
  - When disarming, only the lights that Safe Home turned on itself are switched off.

  Set it up under *Automation*. The switch is also on the card and in the app.

### Changed
- **Notifications as a table:** Under *Alarm actions → Notifications* the events are rows and the channels are columns.
  - Events: alarm, entry delay, armed & disarmed, all-clear, open sensors, sensor unavailable, wrong PIN, battery, household.
  - Channels: each phone separately, WhatsApp and announcement.
  - One tick per cell decides what goes where. Use the **pen to edit the text right in the table**.
  - The separate *Texts & templates* area is gone. All existing texts are kept.
  - The previous single switches (e.g. *Also when arming and disarming*, *WhatsApp all-clear*, *Household report via*) are now part of the table. Your settings are carried over automatically when updating.
- **Simple and All settings:** At the top right of the Safe Home page you switch between **Simple** and **All settings**.
  - *Simple* (default) shows only the important decisions.
  - Anything that differs from the default is marked with a **dot**. Below it you see *“Default: …”* with a button to reset.
  - If changed settings are hidden in simple mode, the switch shows e.g. *“3 changed”*.
- **Main area and sub-areas clearly separated:** On the *Areas & sensors* page each area has its own block in its own colour, listing its sensors.
  - Sub-areas: entry delay per sensor right in the block.
  - In the sensor table, coloured badges show which areas a sensor belongs to. Tapping one assigns or removes it.
- **Setup with 5 questions instead of 5 form pages:**
  1. Which sensors?
  2. Siren and light?
  3. Who gets notified?
  4. Arm automatically?
  5. PIN?

  Everything else is set later on the Safe Home page. *Configure* in the integrations shows the same five questions.

### Fixed
- If a sensor in several armed areas becomes unavailable, there is now only one message.
- Release notes: the headings of 1.23.0, 1.24.0 and 1.25.0 were missing.

## 1.26.0 – Silence siren everywhere

### Improved
- **Square card:** new **Silence siren** button (speaker with X) at the top right while a siren is sounding – it switches off the audible alarm, the alarm itself stays active until disarmed.
- **All cards:** *Silence siren* now also appears for an alarm in a **partition only** (previously only for the main alarm).

## 1.25.0 – Display names for the Android app

### New
- The alarm panel now provides the **display names of all its sensors and persons** as attribute `entity_names` – exactly as Safe Home shows them (custom name, otherwise the name from Home Assistant). The Safe Home Android app uses it, so it no longer shows entity IDs instead of names.

## 1.24.0 – Siren time window for the Android app

### New
- The alarm panel now provides the **time window for the audible alarm** as attribute `siren_window` (`enabled`, `start`, `end`). The Safe Home Android app can use it to sound its full-screen alarm tone only within this window.

## 1.23.0 – Siren no longer sounds when switching to Home

### Fixed
- **Siren went off when disarming:** every switch to *Home* (from Away or Night) sent a "turn off" command to all sirens – even when they were already off. Some sirens (e.g. Tuya/Zigbee) react to that by sounding. As the siren's state didn't change, nothing showed up in the logbook.
- Safe Home now only turns off sirens it switched on itself or that are actually running. A running siren is still reliably turned off when disarming or silencing – also after a restart.

## 1.22.0 – Custom texts, custom sensor names, red alarm cards

### New
- **Texts & templates:** under *Alarm actions → Texts & templates* you set the wording of push, WhatsApp and announcements yourself. Turn it on with **Use custom templates** – without the tick everything stays as before.
  - **47 templates in six groups:** alarm, entry delay, armed & disarmed, notices, household and texts per sensor type (cause and announcement for door, window, motion, presence, water, camera).
  - Every field is **pre-filled with the previous default text**. Empty or unchanged texts keep using the default; **Default** resets one field, *Reset all texts to default* resets everything.
  - **Placeholders** such as `{sensor}`, `{cause}`, `{mode}`, `{zone}`, `{time}`, `{date}`, `{name}` to tap, with explanation and **live preview**. Unknown placeholders stay as they are, broken braces never cause an error.
  - The WhatsApp alarm text is now part of the templates. A previous custom text stays valid and appears there pre-filled.
- **Custom sensor names:** with *Use custom templates*, every sensor under *Areas & sensors* and *Household* has a **Custom name** field.
  - It is used in push, WhatsApp, announcements, the log and on all dashboard cards.
  - If none is set, the name from Home Assistant applies.
- **An alarm turns the whole card red:** during an alarm (main area or partition) the complete background of every card turns red and pulses gently. When disarmed, everything returns to normal. In the Home Assistant theme the red is derived from the theme's error colour.

### Changed
- **README fully reworked:** *"Safe Home – your autonomous alarm system"*, with overview, gallery, quick start and reorganised chapters. Outdated details (e.g. menu paths, number of cards) are corrected.
- **New images** in `docs/`: all cards, the alarm state, badge, square card, the settings page and the template editor.

### Fixed
- Cards: long German words like *"Anwesenheit"* now hyphenate properly on narrow cards instead of breaking mid-word.
- Settings page on smartphones: the title *"Safe Home"* was cut off since 1.21.0. The header is now more compact.

## 1.21.0 – Tidier settings page

### New
- **Summary in collapsed sections:** instead of the fixed description, each collapsed section shows what is set, e.g. *"1 siren · Away + Night · Alarm 3 min"*, *"1 smartphone · critical"* or *"WhatsApp – Off"*. The summary updates when you collapse the section.
- **Hide sub-options of disabled features:** new option under *Info → Display* (default: on). When a feature is switched off, its settings are hidden until you switch it on. This applies to, among others:
  - WhatsApp (recipients, options, message text)
  - Household (*Notify via* and sensors)
  - Announcements, Alexa and announcement repeat
  - Battery monitoring
  - Siren time window
  - Notification options while no smartphone is selected
  - Presence detection, weekly schedule and night mode when they are off or paused
  - PIN function (PIN areas, settings and *Manage PINs*)
- **"Advanced":** rarely used settings sit behind an *Advanced* link in their section:
  - *Siren & lights:* time window, per-sensor siren, re-arm afterwards
  - *Notifications:* disarm button, camera snapshot
  - *WhatsApp:* custom message text
  - *PIN entry:* lock after wrong PINs

  If one of them has an error, *Advanced* opens automatically.

### Changed
- **6 instead of 8 tabs:**
  - **Log** is now on the **Overview**: the latest 5 events, all 30 with *Show all*, still filterable.
  - **Testing** is now the **Function test** on the **Overview**, including *Trigger an alarm from a sensor*.
  - **Info** opens via the **ⓘ** at the top right. Tapping it again returns to the previous tab.
- **Delays as a compact table:** leaving and coming home for Away and Night in four small fields instead of four full-width input rows.
- **Alarm and siren duration** sit side by side.
- **Explanations collapsed:**
  - *How Safe Home acts on its own* is now the expandable *How does the automation work?*.
  - The TextMeBot instructions are in the *Important notes on WhatsApp*.
  - The permanent note under *Manage PINs* is gone.
- **Info:**
  - The Android widget is collapsed.
  - When the dashboard resource is fine, there is only a green line. The detailed box only appears when there is a problem.

### Fixed
- Delay timeline: with 0 seconds the labels overlapped. At 0 s the segment is now left out and it says *"monitored at once"*. On smartphones long labels are shortened.
- The title at the top no longer wraps on narrow screens.

## 1.20.0 – Tab bar stays in place

### Fixed
- **Settings page on smartphones:** after tapping a tab, the horizontal tab bar jumped back to the start. It now keeps its position. A tab that is only half visible is moved fully into view when tapped, so the next tab is right there.

## 1.19.0 – Home Assistant theme (Beta) & "Safe Home" theme

### New
- **Home Assistant theme (Beta):** *Info → Display* has the new option **Use Home Assistant theme**, marked in yellow with **(Beta)**.
  - It switches the Safe Home page and **all cards** (standard, compact, tablet, square, custom, badge) between the Safe Home look and the colours of your active Home Assistant theme, light or dark.
  - Meant to avoid display problems, e.g. with custom themes. The state colours are kept.
  - The page switches as soon as you tick the box; for the cards the setting applies after saving, on all devices.
  - On a light background the red logo is used automatically.
- **"Safe Home" theme:** At startup Safe Home automatically adds its own Home Assistant theme, based on the app's colours, with a light and a dark mode. Select it under *Profile → Theme → Safe Home*. After "Reload themes" it is added again automatically.

### Changed
- *Info → Display:* each option now has its note directly below it.

## 1.18.0 – PINs per area

### New
- **PIN function on/off:** *Security → PIN entry* has a new master switch. When it is off, no PIN is needed anywhere, and all PIN settings are greyed out.
- **PIN per area:** under *Require PIN for* you tick the main area and each partition separately.
  - An area without a tick needs no PIN.
  - An area that has no active PIN assigned needs no PIN either. The page points this out.
- **Areas per PIN:** each user and guest PIN has a new row, **May operate**, with a checkbox for the main area and for each partition. For example, the tradesperson PIN can be valid only for *Garage*.
  - The default is all areas, so existing PINs keep working.
  - A PIN used in another area is rejected, and the log records *“PIN of … is not valid for …”*.
- The cards ask for the PIN separately for each partition, according to these settings.

## 1.17.0 – Clearer settings page

No functional changes. The settings page has been reorganised and the texts shortened.

### Changed
- **The *Core times* tab has been removed:**
  - **Delays** (with the live timeline) are now in *Areas & sensors*.
  - The **weekly schedule** is now in *Automation*, next to presence detection and night mode. Its mutual priority over night mode is therefore visible at a glance.
  - **Alarm duration, siren duration and re-arm afterwards** are now in *Alarm actions → Siren & lights*.
- **Alarm actions**, in a new order:
  1. **Siren & lights**: sirens, alarm lights, siren rules, per-sensor siren, durations.
  2. **Notifications**.
  3. **Announcements**.
  4. **WhatsApp**.
  5. **Testing**.
- **Household:** the switches for push, WhatsApp and announcement on household alerts are now in the *Household* tab under **Notify via**, together with the all-clear.
- **Name of the alarm system:** it is edited in the main area tile under *Areas*, no longer under *Security*.
- **Security:** the first section is now called **PIN entry**.
- **Areas & sensors:** *Behaviour* and *Batteries* are combined into **Monitoring**.
- **Shorter texts:** labels and descriptions are shorter throughout. Examples: *“Arm automatically when everyone has left”* and *“Critical – rings even when silent”*. Section descriptions are at most one sentence.

## 1.16.0 – Battery monitoring & weekly schedule before night mode

### New
- **Battery monitoring of the sensors:** Safe Home checks the batteries of all monitored sensors, in the main area and in partitions.
  - It uses the battery entity on the same device (in % or *battery low*) or the sensor's `battery_level` attribute.
  - A low battery shows up as an amber chip in the cards and under *Areas & sensors → Batteries*. It is also written to the log, and you get a push notification.
  - **Settings:** *Monitor sensor batteries* (on/off), *Warn at charge level* (5–90 %, default 20 %) and *Push notification on low battery* (on/off).
  - Each battery is reported only once, also across restarts, until it has been replaced. It counts as replaced 5 % above the threshold.

### Changed
- **The weekly schedule takes precedence over the night mode schedule:** while the weekly schedule is active, the night mode schedule is paused.
  - The *Night mode* section under *Automation* is greyed out, with a note and a link to *Core hours*.
  - The card switch shows *Paused (weekly schedule)*.
  - This prevents overlapping switching times.

## 1.15.0 – Square card: status, people & swiping

### New
- **Square card – choose what goes in the middle:** up to three elements, each switchable in the card editor:
  - **Status**: the current mode as a large icon, with a countdown ring during a delay.
  - **People**: avatars, coloured when the person is at home, plus *“2 of 3 home”*.
  - **Panic button**: the round SOS button, which can now be switched off.
- **Arrangement:** *Everything in one view* (side by side, scaled to fit) or *Swipe (left/right)*.
  - When swiping, one element is shown at a time, with page dots underneath that you can tap. Swiping works with touch and with the mouse.
  - The current page stays put when the status changes.
- By default the card looks the same as in 1.14.0: only the panic button is shown.

## 1.14.0 – Square card

### New
- **Safe Home – Square** (`custom:safe-home-square-card`): a 1:1 card for small control displays.
  - It shows only the status (with countdown ring during a delay) and the modes **Home**, **Away** and **Night**. The PIN keypad fills the card.
  - A large **round panic button** (SOS): hold it for 2 seconds, and a ring around the button fills up while you hold. Releasing earlier does nothing.
  - During an alarm, the button is replaced by the cause of the alarm.
  - Everything scales with the size of the card, from about 200 px.
  - Option `show_panic: false` hides the panic button. The card can also be chosen in the card editor as the *Square* layout.

## 1.13.0 – PIN protection

### New
- **The PIN is also needed to silence the siren:** *Silence siren* on the cards now opens the keypad.
  - Option *Security → Also require the PIN to silence the siren*, on by default.
  - Automations and scripts that call `safe_home.silence` don't need a PIN. The service has a new optional `code` field.
- **Lock after wrong PINs:**
  - After 5 wrong entries in a row, PIN entry is locked for 5 minutes. Both values can be set under *Security*, and 0 means never lock.
  - During the lock even the correct PIN is rejected, for disarming, arming, partitions and silencing.
  - When the lock starts, you immediately get a **critical push notification** *“🔐 Several wrong PINs”*, even if *Notify on wrong PIN* is switched off.
  - The keypad shows *“Too many wrong PINs – locked for X more min”*, and the log records every rejected attempt.
  - A correct PIN resets the counter, and the lock survives a restart of Home Assistant.

### Fixed
- The *Silence siren* button on the cards skipped the PIN check entirely.

## 1.12.0 – Partition sirens & collapsible settings

### New
- **Sirens per partition:** each partition has a new *Siren* setting under *Areas & sensors*:
  - **Like main area**: the sirens under *Alarm actions*. This is the default and matches the previous behaviour.
  - **Own sirens**: only the sirens selected here sound, e.g. only the outdoor siren at the garage. Any siren, switch or script can be added.
  - **No siren**: a silent alarm. Notifications, alarm lights and the announcement still run.
  - A siren only switches off once no area needs it any more. If the main area and the garage are in alarm at the same time and you disarm the garage, the shared siren keeps sounding.
- **Collapsible settings:** the sections in the tabs (e.g. *Alarm actions*) are collapsed by default and open with a tap on the heading. Each section remembers whether it is open or closed. If the settings contain errors, all sections open automatically.
- **Info → Display → “Expand settings by default”:** shows all sections expanded again. The setting applies per browser or device.

## 1.11.0 – Stricter entry delay & looping reminder

### Changed
- **Immediate alarm during the entry delay:** if a sensor **without** delay reports while the entry delay is running (e.g. motion in the living room after the front door), the alarm now starts **immediately**. Previously it waited until the countdown ended. This applies to the main area and all partitions. Closing the door still does not stop the countdown, only disarming does.

### New
- **Looping entry-delay reminder:** the announcement *“Please disarm the alarm system within 30 seconds.”* now repeats with the remaining time (*“… 20 seconds left.”*) until you disarm or the alarm starts.
  - The interval can be set under *Alarm actions → Announcements → Repeat the reminder every … seconds*. The default is 10 s, and 0 means only once.
  - This works for TTS speakers and Alexa, in the main area and in partitions.
  - There is no reminder in the last 3 seconds before the alarm starts, so it doesn't overlap the alarm announcement.

## 1.10.0 – White logo on badges

### Changed
- The **Safe Home badge** now shows the **white** Safe Home logo by default. For light dashboards there is the option *Red logo (for light backgrounds)* (`red_logo: true`). It replaces `white_logo` from 1.9.0.

## 1.9.0 – Badge card & hiding partitions

### New
- **Safe Home – Badge** (`custom:safe-home-badge-card`): a small card with a **transparent background**.
  - It shows the Safe Home logo and the current status in its colour: green *Home*, orange *Away*, purple *Night*. *Alarm* and the entry delay blink.
  - Optional: partitions as coloured dots (with names if you like) and the name of the alarm system.
  - A tap opens the details of the alarm system.
  - It can also be used as a real Home Assistant **badge** in the badge bar: `custom:safe-home-badge`. Visual editor included.
- **Hide partitions completely:** the *Custom* and *Tablet* cards have a third option, *Hide* (`zones_display: hidden`). The list, the dots and the partitions widget disappear. Only the red banner remains during an alarm in a partition, so an alarm is not missed.

## 1.8.0 – Manage PINs & animated covers

### New
- **Manage PINs** under *Security*:
  - Each **Home Assistant user** can get their own PIN.
  - **Guest PINs** have a name and optional *valid from* and *valid until* times, so access can be planned ahead. Each guest PIN can be switched off with a checkbox, and a status shows *Active*, *Scheduled*, *Expired*, *Deactivated* or *Unlimited*.
  - 🎲 creates a random 6-digit PIN that isn't already in use, and 👁 shows the PIN.
  - These PINs **replace the general PIN**. An existing general PIN is carried over as *Previous PIN*.
  - The log and notifications show whose PIN was used. A scheduled, expired or deactivated guest PIN is rejected, and the log gives the reason.
  - PINs work for the main area and for all partitions.
- **Animated covers:** in the card editor under *Covers* you can choose **Classic (bar)** or **Animated shutter**.
  - The animated style shows each cover as a small window. Its shutter covers exactly the closed share, and the open percentage is shown in the window.
  - While the cover is moving, the slats roll.
  - The window is the same size as the buttons, so the card does not get bigger.

### Changed
- The single *PIN code* field in the *Security* form has been removed. *Manage PINs* replaces it.

### Upgrade notes
- No breaking changes. An existing general PIN keeps working until you save, and after saving it becomes the entry *Previous PIN*.

## 1.7.0 – Weekly schedule, WhatsApp recipients on/off

### New
- **Weekly schedule** in the *Core times* tab:
  - A weekly calendar from Monday to Sunday. Drag bars for *Away* (orange) or *Night* (purple) into it. Outside the bars the system is disarmed.
  - Drag the edges to change the time and drag a bar to move it. Draw with *Disarmed* to erase. Times snap to a 15-minute grid.
  - Shortcuts: *Copy Monday to Tue–Fri* and *Clear all*.
  - **Only active when “Presence detection” is switched off.** Otherwise the section is greyed out, with a short note and a link to the automation tab.
  - At the start of a bar the system is armed (with exit delay). At the end it is disarmed, but only if the schedule armed it. Bars that meet across midnight count as one period.
- **WhatsApp recipients can be switched on and off:** each recipient has an *Active* checkbox, e.g. to notify only one person for a while. A counter shows how many recipients are active.
- **Important notes on WhatsApp notifications:** an expandable box with notes on TextMeBot:
  - TextMeBot is a **paid service from a third party**. Prices and terms are on [textmebot.com](https://textmebot.com).
  - Messages are sent from the WhatsApp account linked to your API key.
  - There is no delivery guarantee.
  - Phone numbers and message texts are passed on to TextMeBot.

### Changed
- The switch on the cards is now simply called **“Anwesenheit”** in German. In English it stays **“Presence detection”**.

### Upgrade notes
- No breaking changes. Existing WhatsApp recipients are active. The weekly schedule is off until you tick *Use weekly schedule*.

## 1.6.0 – New names & colour for Away

### Changed
- **“Away” is now shown in orange (`#FFBA5E`) instead of blue:**
  - On all cards: the active mode button, the status ring and glow, the background tone and the badge.
  - On the settings page and in the Android widget.
- **Partitions use the same colour:** an armed partition shows an orange dot and an orange-framed row, and the *Arm* button is orange too.
- On the cards, the **“Home zone”** switch in the automation box is now called **“Presence detection”**. The settings page refers to it by the new name.
- The **“Delays”** tab on the settings page is now called **“Core times”**. In German, *Zeiten* became *Kernzeiten*.

## 1.5.0 – Announcements during every alarm

### Fixed
- **Alexa (and all other speakers) stayed silent during alarms**, even though the *Test announcement* button worked. Cause: as soon as a siren rule applied, the alarm counted as a *silent alarm*, and the announcement was skipped as well. Siren rules are e.g. the time window outside 22:00–06:00, a sensor without siren, or a mode without siren. This also affected alarms triggered from a sensor in the *Testing* area.
- The announcement now runs on **every alarm**, including during a silent alarm: only the siren stays off.

### New
- Option **Announcement during a silent alarm too** (on by default). Switch it off if you want a silent alarm to stay completely silent.
- **Reasons in the log:** if no announcement is made (silent alarm with the option off, or no speakers or Alexa devices selected), or if Alexa Media Player reports an error, the log says so. Example: *“Alexa announcement failed: …”*.

## 1.4.0 – Trigger an alarm from a sensor & smartphone selection

### New
- **Trigger a real alarm from a sensor:** *Alarm actions → Testing* has a new area where you can trigger an alarm from any configured sensor.
  - Choose between **Alarm system** (main area and partitions, grouped by area) and **Household**.
  - Triggering takes two clicks: *Trigger alarm*, then *Really trigger now?*.
  - Everything runs exactly as in an emergency: sirens, alarm lights, announcement, push with camera snapshot, WhatsApp, log and the alarm banner on the cards. The texts match the sensor type, e.g. *“Window opened: Kitchen”*. The word “test” appears nowhere.
  - **Reset** ends the alarm and restores the previous state: disarmed stays disarmed, *Night* or *Away* is armed again, and a partition returns to the state it was in before. WhatsApp recipients get the usual all-clear. For household sensors, the usual all-clear message is sent.
  - Disarming via a card also ends the alarm. When the alarm duration has elapsed, Safe Home resets automatically instead of arming the system.
- **Smartphone selection for notifications:** the old field for notification services has been replaced by a drop-down menu in the Safe Home style.
  - It **only lists smartphones with the Companion App**, with device name, model and operating system (e.g. *“Pixel 8 by Max · Google Pixel 8 · Android 15”*).
  - Selected phones appear as chips that you can remove with ×.
  - Other services you entered earlier, such as `telegram`, are still shown and can be removed.

### Upgrade notes
- No breaking changes. Your selected notification services are kept unchanged.

## 1.3.0 – Alexa devices

### New
- **Alexa devices are kept separate from speakers:** *Alarm actions → Announcements* has a new checkbox, **Use Alexa devices (Alexa Media Player)**. It is **off by default**. Only when it is ticked can you select Echo devices. The device list only shows players of the `alexa_media` integration.
- **Normal Alexa voice:** Echo devices get the announcement via `notify.alexa_media` (`type: tts`). No TTS service is passed, so Alexa speaks with its own voice. If you only use Alexa devices, you don't need a TTS service at all.
  - You can combine speakers (e.g. Sonos or Google via TTS) and Alexa devices. Every announcement goes to both.
  - This covers all announcements: alarm, entry delay, household alerts, partitions and the test button.
- **Echo selected as a speaker by mistake?** The settings page shows a hint. Safe Home still sends the announcement with the Alexa voice. The Alexa checkbox is not ticked automatically.

### Improved
- **Readable drop-down menus:** all drop-down menus on the settings page now have the dark blue page background instead of white, with an arrow in the Safe Home style. This includes Type, Area, Household state, the WhatsApp wait time and the Home Assistant selection fields. The same applies to your own YAML widgets in the Custom card. Previously, the light text on the white background was only readable while hovering.

### Upgrade notes
- No breaking changes. Echo devices that were previously selected as speakers will automatically use the Alexa voice from now on. They are not moved – select them via the Alexa checkbox if you like.

## 1.2.0 – Sensor types & announcements

### New
- **Sensor type for every sensor:** door contact, window contact, motion sensor, presence sensor, water sensor or camera.
  - Choose it in the new **Type** column of the *Areas & sensors* tab. Binary sensors in the *Household* tab have it too.
  - Safe Home suggests the type from the device class and the entity name.
  - The type also sets the icon shown in the settings page.
- **Messages that match the sensor:** push notifications, WhatsApp messages and the log now say what happened, e.g. *“Window opened: Kitchen”*, *“Motion detected: Hallway”*, *“Water detected: Basement”*. Previously they said *“Kitchen triggered”*.
- **Announcements with their own on/off switch** (*Alarm actions → Announcements*):
  - On an alarm, the announcement depends on the sensor type, e.g. *“Attention, possible break-in! Open window detected: Kitchen. The residents are being notified.”* A water sensor gives *“Attention, water alarm! …”*.
  - Partitions name the area: *“Attention, possible break-in in area Garage! …”*.
  - Optional **announcement during the entry delay**, which reminds you to disarm the alarm system.
  - Optional **announcement on household alerts**, e.g. a water sensor.
  - A **preview** shows all announcements with your own sensor names.
  - The text-to-speech service and speakers are only shown when announcements are switched on. When they are on, a service and at least one speaker are required.
  - During a silent alarm there is no announcement.

### Upgrade notes
- No breaking changes.
  - If you had a TTS service and speakers set up, announcements stay switched on.
  - Sensor types are suggested automatically. Check them in *Areas & sensors*.
- Automations that look for the old *“… triggered”* text in `cause` should use the new wording or `safe_home_triggered` instead.

## 1.1.0 – Partitions

### New
- **Partitions:** up to 3 partitions next to the main alarm system, e.g. *Garage*, *Outbuilding* or *Workshop*. The main alarm system with Home, Away and Night stays the **main area** and does not count as a partition.
  - Each partition has its own **name**, its own **sensors** and its own **exit and entry delay**. You can also set the entry delay for each sensor.
  - A partition only knows **Armed** and **Disarmed**.
  - **Core hours:** armed at the start time and disarmed at the end time, on the weekdays you choose (Mon–Sun).
  - **Own presence:** armed when all selected people have left, disarmed as soon as one of them returns. This works independently of the main area.
  - Each partition gets its own entity `alarm_control_panel.<partition name>` (`alarm_arm_away` / `alarm_disarm`) and uses the same PIN as the main area.
  - The armed state is restored after a Home Assistant restart.
  - The rules for open sensors when arming, for unavailable sensors and for re-arming after an alarm also apply to partitions.
- **Partition alarms** use the same outputs as the main area: sirens, alarm lights, push notifications with a disarm button, voice announcement, WhatsApp, a persistent notification and the log. Every alarm names the partition, e.g. *“🚨 ALARM – Garage”*.
  - The settings under *Audible alarm* also apply to partitions (time window, sensors that don't trigger the siren). The mode selection does not, because partitions have no modes.
  - Sirens only turn off once no area needs them any more.
- **Dashboard cards:**
  - **Compact:** up to 3 dots in the top-right corner, one per partition, coloured by state (green disarmed, blue armed, amber delay, red alarm). Tap them to unfold the partition controls.
  - **Standard:** partitions are listed directly below the mode buttons.
  - **Tablet & Custom:** choose in the card editor whether partitions appear as a list or only as dots (`zones_display: inline | dots`). In the Custom card the list is a separate widget, *Partitions*, that you can move and resize.
  - In every card variant, a partition alarm shows a red banner with a disarm button.
  - Every card can arm and disarm partitions, skip a running exit delay with *Arm now* and cancel arming. If a PIN is set, it is asked for.
- **Settings page:** the *Sensors* tab is now called **Areas & sensors**.
  - Add, rename and delete partitions there, and set their delays, core hours and presence.
  - The sensor table has a new **Area** column, so you can assign each sensor to exactly one area.
  - If you delete a partition, its sensors go back to the main area.
- **Services & events:**
  - `safe_home.skip_exit_delay` also works for partition entities.
  - `safe_home_triggered` now also includes `zone` and `zone_id` (with `mode: zone`).
  - The main entity has a new `zones` attribute with the state of every partition.

### Upgrade notes
- No breaking changes. Your existing configuration is kept unchanged. Partitions are optional.
- Restart Home Assistant after updating. The dashboard resource gets a new version number automatically, so browsers and the Companion App load the new cards.

## 1.0.0 – First release

- Alarm system with the modes **Home**, **Away** and **Night**, exit and entry delay, panic alarm and PIN.
- **Home-zone automation:**
  - Arms automatically when everyone has left (with a delay) and disarms when someone returns.
  - Night mode on a schedule that depends on who is home, with re-arming after a late arrival home.
  - One switch per automation.
- **Alarm actions:**
  - Sirens, with fine-grained rules: mode, time window, per sensor, silent alarm.
  - Alarm duration and siren duration can be set separately.
  - Red alarm lights, push notifications (also critical ones), cameras and voice announcements.
- **WhatsApp via TextMeBot:**
  - Several recipients, with escalation through wait times.
  - All-clear and status messages.
- **Household:** monitoring of water sensors and similar, with a selectable alert state.
- **Four dashboard cards:**
  - Standard, Compact, Tablet and Custom.
  - The Custom card has modules for people, weather, climate, covers, lights, scenes, cameras, clock, fuel prices and your own YAML widgets.
  - Drag & drop, adjustable widget sizes and your own background colour.
- **Settings page in the sidebar:**
  - Overview, sensors, delays with a timeline, alarm actions with test buttons, automation, household, security and log.
  - Generator for an Android Companion App widget.
- Fully bilingual: German and English.
