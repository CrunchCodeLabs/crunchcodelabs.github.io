---
app: dronelog
kind: privacy
title: Privacy Policy
updated: 2026-12-05
---
Last updated 5 December 2026

DroneLog is a logbook for drone pilots, made by CrunchCode Labs. It tracks your aircraft, battery cycles and health, flight hours, propellers and maintenance. This policy explains what information the app handles and why.

## Your logbook stays on your phone

Everything you enter in DroneLog is stored only on your device: your aircraft and their serial numbers, batteries and their charging and storage history, flights with their times, durations, notes and locations, propeller and maintenance records, your pre-flight checklist, and your settings. DroneLog has no accounts, and we have no server that receives your logbook.

It leaves your phone only in the ways described below, all of which you start yourself.

## DJI flight-log import

When you import a DJI flight log (a `FlightRecord` file shared from DJI Fly or picked from your files), DroneLog copies the file into its own storage on your phone and reads the flight, battery and telemetry details from it there.

Newer DJI logs (format version 13 and later) are encrypted. To open one, DroneLog sends the small encrypted key block stored inside the log to DJI's Open API (`dev.dji.com`) together with DroneLog's DJI developer key, and DJI returns the key needed to decrypt it. Your flight track, location, photos and the rest of the log are not sent. DJI's handling of that request is covered by the [DJI Privacy Policy](https://www.dji.com/policy). Older, unencrypted logs are read entirely on your phone. If you're offline, the import waits and finishes the next time you're connected.

## Google Drive backup (optional)

If you turn on Google Drive backup in Settings, DroneLog asks Google for permission to use its own hidden app folder in your Google Drive (the `drive.appdata` permission). It cannot see, open or change any of your other Drive files. Backups are zip files containing your logbook database and, if you choose, your imported log files. They are stored in your own Drive account. DroneLog only creates, lists, restores from and deletes its own backups there, keeping the five most recent. We never receive them.

Google's handling of Drive data is described in the [Google Privacy Policy](https://policies.google.com/privacy). You can disconnect DroneLog at any time in Settings, or remove its access from your Google Account under Security → Third-party apps. To delete the backups themselves, use Google Drive's Manage apps settings ("Delete hidden app data").

DroneLog's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Files you export or share

*   **CSV export.** Your flights, batteries and maintenance as spreadsheets go only where you save or send them.
*   **Backup file.** A backup saved to a file goes only where you put it. Anyone who has the file can open it, so keep it somewhere private.

## Location

DroneLog asks for your approximate location only when you tap "Use my current location" on a flight, to fill in where you flew. The location is saved with that flight on your phone and is not sent anywhere. Locations read from DJI logs are also stored only on your phone. You can refuse or remove the permission in your Android settings, and type a location in yourself instead.

## Notifications

Storage-charge reminders, maintenance reminders and battery-retirement warnings are worked out and scheduled on your phone. No reminder information is sent anywhere. You can turn them off in Settings, or turn notifications off in your Android settings.

## What we don't do

*   DroneLog contains no ads, analytics or crash-reporting services.
*   We don't collect, sell or share your information.
*   We don't ask for your name, email or any account.
*   The app is not directed at children under 13.

Google Play handles installs and app updates under Google's own terms.

## Deleting your information

Uninstalling DroneLog, or clearing its data in Android settings, deletes everything stored in the app on your phone. Backups in Google Drive stay until you delete them as described above. Exported files stay wherever you saved them.

## Changes and contact

If this policy changes, the new version will be posted here with a new date. Questions: [crunchcodelabs@gmail.com](mailto:crunchcodelabs@gmail.com)
