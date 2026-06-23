# PRITECH Tasks — React Native Technical Task

A simple React Native mobile app for managing a personal task list. Built with **Expo**, **TypeScript**, functional components, and React hooks.

## Requirements covered

### Core features
- **Task list screen** — browse all tasks in a scrollable list
- **Add new task** — dedicated screen with validated form
- **Mark completed / not completed** — toggle from list or detail screen
- **Delete task** — with confirmation dialog
- **Task details view** — shows title, description, status, and created date
- **Basic input validation** — required title (min 3 chars), max lengths
- **Clean and simple UI** — card-based layout with clear status badges
- **Public API integration** — [DummyJSON](https://dummyjson.com/) for daily motivation quotes and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for example task import

### Task data fields
| Field | Description |
|-------|-------------|
| Title | User-entered task title |
| Description | Short optional description |
| Status | `pending` or `completed` |
| Created date | ISO timestamp, formatted for display |

### Technical expectations
- React Native + TypeScript
- Functional components and hooks
- Organized folder structure (`components`, `screens`, `services`, `context`, `utils`)
- Reusable components (`TaskItem`, `TaskForm`, `SearchBar`, `EmptyState`, etc.)
- Empty states handled (no tasks, no search results)
- No unnecessary complexity

### Bonus features (all implemented)
- **Search** tasks by title
- **Filter** tasks by status (All / Pending / Done)
- **Local storage** with AsyncStorage (tasks persist between sessions)
- **Navigation** between list, add, and detail screens via React Navigation

## What was implemented

The app uses a `TasksProvider` context to manage CRUD operations and persist data locally. On the home screen, a card loads a motivational quote from the DummyJSON API (with fallbacks if the network fails). Users can also import 5 example tasks using completion status from JSONPlaceholder. Search and status filters run client-side with `useMemo` for performance.

## Project structure

```
src/
  components/     Reusable UI (TaskItem, TaskForm, SearchBar, ...)
  constants/      Theme colors and spacing
  context/        TasksProvider + useTasks hook
  navigation/     Stack navigator and route types
  screens/        TaskList, AddTask, TaskDetail
  services/       AsyncStorage + JSONPlaceholder API
  types/          Task TypeScript interfaces
  utils/          Validation and date formatting
```

## Setup instructions

### Prerequisites
- Node.js 20+ (recommended)
- npm or yarn
- [Expo Go](https://expo.dev/go) on your phone, or iOS Simulator / Android Emulator

### Install and run

```bash
cd pritech-tasks
npm install
npm start
```

Then:
- Press `a` for Android Emulator, or scan the QR code with **Expo Go** on your phone
- Press `i` for iOS Simulator
- Make sure phone and computer are on the same Wi‑Fi network

If you still see an incompatibility message, open Expo Go → Settings and check the supported SDK version. This project targets **SDK 54**.

Other scripts:

```bash
npm run ios
npm run android
npm run web
```

## Screenshots

Add screenshots or a short screen recording here before submission:
- Task list with search/filter
- Add task form with validation
- Task detail screen

## Deliverables checklist

- [ ] Public Git repository link
- [x] README with setup instructions
- [x] Short explanation of implementation (see above)
- [ ] Screenshots or screen recording

## Tech stack

- Expo SDK 54 (compatible with Expo Go from Google Play)
- React Native 0.81
- TypeScript
- React Navigation (native stack)
- AsyncStorage

> **Note:** This project uses **Expo SDK 54**, which matches the version supported by Expo Go on Google Play.

## API used

- `GET https://dummyjson.com/quotes/random` — daily motivation quote
- `GET https://jsonplaceholder.typicode.com/todos?_limit=5` — import example tasks (status from API)
