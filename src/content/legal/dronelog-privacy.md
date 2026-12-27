---
app: dronelog
kind: privacy
title: Privacy Policy
updated: 2026-12-27
---
Last updated 27 December 2026

DroneLog is a logbook for drone pilots, made by CrunchCode Labs. It tracks your aircraft, battery cycles and health, flight hours, propellers and maintenance. This policy explains what information the app handles and why.

## Your logbook stays on your phone

Everything you enter in DroneLog is stored only on your device: your aircraft and their serial numbers, batteries and their charging and storage history, flights with their times, durations, notes and locations, propeller and maintenance records, your pre-flight checklist, and your settings. DroneLog has no accounts, and we have no server that receives your logbook.

It leaves your phone only in the ways described below. Apart from the ads in the free Android version, all of them are things you start yourself.

## The iPhone and iPad app

The iPhone and iPad app has no ads, no purchases, no analytics and no crash reporting. It goes online only to open an encrypted DJI log you import and for Google Drive backup if you turn it on, both described below. We receive no information from it. Ads and DroneLog Pro are only in the Android app. Everything else in this policy applies to both.

If you back up your iPhone or iPad with iCloud or a computer, Apple includes DroneLog's data in that backup like any other app's. That is between you and Apple.

## DJI flight-log import

When you import a DJI flight log (a `FlightRecord` file shared from DJI Fly or picked from your files), DroneLog copies the file into its own storage on your phone and reads the flight, battery and telemetry details from it there.

Newer DJI logs (format version 13 and later) are encrypted. To open one, DroneLog sends the small encrypted key block stored inside the log to DJI's Open API (`dev.dji.com`) together with DroneLog's DJI developer key, and DJI returns the key needed to decrypt it. Your flight track, location, photos and the rest of the log are not sent. DJI's handling of that request is covered by the [DJI Privacy Policy](https://www.dji.com/policy). Older, unencrypted logs are read entirely on your phone. If you're offline, the import waits and finishes the next time you're connected.

The flight path read from a log (the GPS positions and heights recorded during the flight) is saved with that flight on your phone, so DroneLog can draw it. It is never uploaded.

## Google Drive backup (optional)

If you turn on Google Drive backup in Settings, DroneLog asks Google for permission to use its own hidden app folder in your Google Drive (the `drive.appdata` permission). It cannot see, open or change any of your other Drive files. Backups are zip files containing your logbook database and, if you choose, your imported log files. They are stored in your own Drive account, and the Android and iPhone apps can restore each other's. On iPhone and iPad you sign in on Google's own page; DroneLog never sees your password, and keeps the resulting access in the device's Keychain until you disconnect. DroneLog only creates, lists, restores from and deletes its own backups there, keeping the five most recent. We never receive them.

Google's handling of Drive data is described in the [Google Privacy Policy](https://policies.google.com/privacy). You can disconnect DroneLog at any time in Settings, or remove its access from your Google Account under Security → Third-party apps. To delete the backups themselves, use Google Drive's Manage apps settings ("Delete hidden app data").

DroneLog's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Files you export or share

*   **CSV export.** Your flights, batteries and maintenance as spreadsheets go only where you save or send them.
*   **Backup file.** A backup saved to a file goes only where you put it. Anyone who has the file can open it, so keep it somewhere private.

## Location

DroneLog asks for your location only when you tap "Use my current location" on a flight, to fill in where you flew. The Android app asks only for an approximate location; on iPhone and iPad you can turn off Precise Location. The location is saved with that flight on your phone and is not sent anywhere. Locations read from DJI logs are also stored only on your phone. You can refuse or remove the permission in your device settings, and type a location in yourself instead.

## Home-screen widget

If you add the DroneLog widget to your home screen, it shows which batteries are charged and your most urgent alert. Your phone displays it from the app's data; nothing is sent anywhere. Anyone who can see your home screen can see it.

## Notifications

Storage-charge reminders, maintenance reminders and battery-retirement warnings are worked out and scheduled on your phone. No reminder information is sent anywhere. You can turn them off in Settings, or turn notifications off in your device settings.

## Ads in the free Android version

The free Android version of DroneLog shows a few ads, marked "Ad", in the Flights and Batteries lists and on the Fleet screen. They are provided by **Google AdMob**. To show and measure ads and to prevent fraud, AdMob may collect your device's advertising ID, device and app information, and an approximate location based on your IP address. Nothing from your logbook (aircraft, batteries, flights, locations or notes) is shared with it.

Where the law requires it, for example in the European Economic Area and the UK, DroneLog asks for your consent with Google's consent form before any ad is requested, and you can change your choice later under Settings → Ad privacy choices. You can also reset or delete your advertising ID in your Android settings. Google's use of this information is described in its [privacy policy](https://policies.google.com/privacy) and in [how Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites).

DroneLog Pro removes all ads, and the ads service is not started for Pro users.

## DroneLog Pro purchase (Android)

DroneLog Pro is a one-time purchase made through **Google Play**. Google processes the payment; we receive confirmation that Pro has been bought, not your payment details. DroneLog asks Google Play whether you own Pro when it starts, so your purchase carries over to other devices signed in to the same Google account.

## What we don't do

*   DroneLog contains no analytics or crash-reporting services, and no ads for Pro users.
*   We don't sell your information, and we don't share your logbook with anyone.
*   We don't ask for your name, email or any account.
*   The app is not directed at children under 13.

Google Play handles installs, app updates and the Pro purchase on Android under Google's own terms. The App Store handles installs and updates on iPhone and iPad under Apple's.

## Deleting your information

Deleting DroneLog, or on Android clearing its data in settings, deletes everything stored in the app on your phone. Backups in Google Drive stay until you delete them as described above. Exported files stay wherever you saved them.

## Changes and contact

If this policy changes, the new version will be posted here with a new date. Questions: [crunchcodelabs@gmail.com](mailto:crunchcodelabs@gmail.com)
