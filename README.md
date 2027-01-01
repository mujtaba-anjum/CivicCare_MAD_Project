# CivicCare

**A community issue-reporting app for neighbourhoods and housing societies.**

CivicCare lets residents of an area report local problems — garbage, potholes, broken streetlights, water and sewerage issues, fallen trees — attach a photo and location, and track each complaint until it is resolved. The area's office (admin) sees every complaint from their own area and updates its status.

---

## What it does

There are two kinds of users:

- **Resident** — reports problems in their area and tracks them.
- **Area Admin** (area office) — receives and manages all complaints for their own area.

A resident and their area admin are linked by the **same area**. A resident's complaints are only visible to the admin of that same area — one area's data is never shown to another area.

---

## Features

**For residents**
- Sign up and choose your area from the list (with search when the list is long)
- Report a problem: pick a category, describe it, attach a **real photo**, and add a **location** (auto-filled from GPS or typed manually)
- See your own reports with live status: Pending → In Progress → Resolved / Rejected
- Search and filter your reports by status

**For area admins**
- Register your area office and create your area
- See **all reports** from your own area only
- Update a report's **status**, assign it to a **department**, and add an **admin note**
- View the list of **residents** registered in your area

**General**
- Real email/password accounts with session persistence (stay logged in)
- Role-based access (resident vs area admin)
- Form validation with clear popups (works on web and phone)

---

## How it works (the model)

"Area" here means **any residential community** — a formal housing society (e.g. *Model Town*) or an ordinary neighbourhood / mohallah (e.g. *7 Durand Road*).

1. One representative of an area (a committee member or volunteer) registers as an **Area Admin** and creates the area.
2. Residents of that area then sign up and pick that area from the list.
3. Every report a resident files is tagged with their area and is visible only to that area's admin.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Expo (SDK 58), React Native |
| Navigation | Expo Router (file-based routing) |
| Language | JavaScript |
| State | React Context API |
| Backend | Supabase (Postgres + Auth + Storage) |
| Auth | Supabase Auth (email / password) |
| Photos | Supabase Storage (public bucket) |
| Storage (session) | AsyncStorage |
| Location | expo-location (GPS + reverse geocoding) |
| Images | expo-image-picker |

---

## Authentication & authorization

- **Authentication** — handled by Supabase Auth. Users sign up / log in with email and password; the session is saved on the device with AsyncStorage so the user stays logged in.
- **Authorization** — enforced by Postgres **Row Level Security (RLS)** in the database, not just in the app. The key rules:
  - A resident can read and create **only their own** reports.
  - An admin can read and update **only reports in their own area**.
  - An admin can read the profiles of **residents in their own area** only.
  - Anyone can read the list of areas (needed on the sign-up screen).

Because these rules live in the database, even a direct API call cannot bypass them — the data stays isolated per area.

---

## Database schema

Three main tables (see [`supabase/schema.sql`](supabase/schema.sql) for the full script):

- **`societies`** — the list of areas. `id`, `name` (unique), `created_at`.
- **`profiles`** — one row per user. `id` (links to the auth user), `name`, `role` (`resident` / `admin`), `society` (area name).
- **`reports`** — every complaint. `user_id`, `user_name`, `society`, `category`, `description`, `location`, `status`, `department`, `admin_note`, `photo_url`, `created_at`.

Row Level Security is enabled on all three tables, plus a public storage bucket (`report-photos`) for photos.

---

## Getting started

### Prerequisites
- Node.js (LTS) and npm
- Expo Go app on your phone (for testing), or an emulator
- A Supabase project (free tier)

### 1. Install dependencies
```bash
npm install
```

### 2. Set up the backend (Supabase)
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the tables, security rules, and the photo storage bucket.
3. In `src/lib/supabase.js`, set your project **URL** and **publishable (anon) key** from the Supabase dashboard (Project Settings → API).

> The publishable/anon key is meant for client apps and is safe to keep in the code — the database is protected by Row Level Security, not by hiding the key.

### 3. Start the app
```bash
npx expo start
```

---

## Running the app

Scan the QR code with the **Expo Go** app on Android, or with the built-in **Camera** app on iPhone. Your phone and laptop must be on the same Wi-Fi. Leave the command running — it is a development server.

| Command | What it does |
|---|---|
| `npm install` | Install project dependencies |
| `npx expo start` | Start the development server |
| `npx expo start --android` | Open on an Android emulator |
| `npx expo start --ios` | Open on an iOS simulator (macOS required) |
| `npx expo start --web` | Run in a web browser |
| `npx expo install <package>` | Install a compatible Expo package |

---

## Building an APK

An installable Android APK can be produced with **EAS Build** (Expo's cloud build service, free tier):

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

When the build finishes, EAS gives a download link for the `.apk`.

---

## Screens

| Screen | Who sees it |
|---|---|
| Login / Register | Everyone |
| My Reports | Resident |
| New Report | Resident |
| Report Details | Resident & Area Admin |
| All Reports | Area Admin |
| Residents | Area Admin |

---

## Future improvements

- **Admin verification** — right now anyone can register as an Area Admin. A future version would keep a new admin's account *pending* until a **super admin** (the app team) approves it — verified through an OTP on the phone number or a committee letter — and allow only **one approved admin per area**. This needs an extra `status` (pending / approved) column for admins.
- **Change area** — let a resident who moves switch to a different area.
- **Push notifications** — alert residents when their report's status changes.
