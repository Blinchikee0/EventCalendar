# IT Events Calendar, Aktobe 2026-2027

An interactive calendar of olympiads, hackathons, Kaggle competitions and other IT events available to students and developers in Aktobe, Kazakhstan. Visitors can browse 44 collected events and add their own.

**Live:** https://blinchikee0.github.io/EventCalendar/

The interface is in Russian because it was made for local students. Русская версия описания: [README.ru.md](README.ru.md)

## Features

- Two views: a month grid and a chronological list
- Event cards with dates, format, location, prize fund, link to the source and a full description
- Add, edit and delete your own events, with a cover image
- Search and category filters (AI, competitive programming, hackathons, startups, grants and more)
- Cloud storage in Firebase Firestore with real-time sync between devices
- Works without any backend too: until Firebase is configured, data is kept in the browser's localStorage
- Ready to deploy on GitHub Pages or Render (`render.yaml` included)

## Stack

Plain HTML, CSS and JavaScript (no framework, no build step), Firebase Firestore, Render / GitHub Pages

## Run locally

Open `index.html` in a browser. That's it.

If you want to connect Firebase, serve the folder over http:

```bash
python -m http.server 8000
```

## Connect Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com/) and add a Firestore database.
2. Register a web app and copy its `firebaseConfig`.
3. Paste the values into `firebase-config.js` instead of the `PASTE_...` placeholders.
4. Reload the page. On the first start the 44 seed events are uploaded to the `events` collection.

The web config keys are not secret, access is controlled by `firestore.rules`. Before making the site public, switch the rules to `allow write: if request.auth != null;` and enable Firebase Authentication.

## Files

```
index.html          page layout
styles.css          styles
app.js              calendar, modals, storage logic
seed-events.js      the 44 collected events
firebase-config.js  Firebase settings
firestore.rules     Firestore security rules
render.yaml         Render deploy config
```
