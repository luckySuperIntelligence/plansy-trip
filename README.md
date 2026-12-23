# Plansy Trip (test app)

A group trip planner for Android 10 and newer. This is an unfinished test version.

**Download:** [PlansyTrip.apk](../../releases/download/test/PlansyTrip.apk)

What works on the phone: planning, tickets read on the phone, memories and films, encryption and PIN, and reminders that ring when the app is closed.

What does not work yet: SMS and email codes, Google and Apple login, and sharing a trip between phones. These need a server.

- `www/` the pages of the app
- `src/` the bridge to the phone
- `android/` the Android project
- `android/app/test-key.jks` signs test builds only. The store version must use its own secret key.
- The test build uses exact alarms. The Play Store version should use inexact alarms.

Every push to `main` builds the app, tries it on an emulator and updates the download.
