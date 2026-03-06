# IP News Challenge — Session Handoff

## Project Overview
A Wordle/Connections-style weekly book-guessing game with NBC Universal branding. Built as a fully static site (HTML/CSS/JS, no build tools). Players guess book titles from progressive clues, compete on a cross-device multiplayer leaderboard powered by Firebase Firestore.

**Project folder:** `/Users/brookstaylor/Documents/Pub News/`

---

## File Structure

| File | Purpose |
|---|---|
| `index.html` | Full game UI — header, clue cards, guess form, modals, footer |
| `style.css` | NBCU-branded stylesheet |
| `books.js` | Book data — three arrays: `CLASSICS`, `RECENT_BESTSELLERS`, `NYT_DECADE_ONES` |
| `game.js` | Complete game engine — state, Firebase, rendering, events |
| `firebase-config.js` | Firebase credentials (already filled in and working) |
| `.claude/launch.json` | Dev server config — Ruby WEBrick on port 3000 from `/tmp/pub-news` |

---

## Dev Server (macOS Sandbox Workaround)

The preview tool cannot access `~/Documents` due to macOS TCC sandboxing. The workaround is to copy files to `/tmp/pub-news` and serve from there.

**After every file edit, sync and restart:**
```bash
cp "/Users/brookstaylor/Documents/Pub News/"*.{html,css,js} /tmp/pub-news/
```
Then use `preview_start` with server name `pub-news` (defined in `.claude/launch.json`).

The launch.json runs:
```
ruby -run -e httpd /tmp/pub-news -p 3000
```

---

## Game Mechanics

- **3 books per week:** 1 classic (`CLASSICS`), 1 recent NYT top 3 (`RECENT_BESTSELLERS`), 1 NYT #1 from last 10 years (`NYT_DECADE_ONES`)
- **6 clues per book:** Genre → Published → Setting → Plot Hint → Character → Giveaway
- **6 guesses max** per book; wrong guesses auto-reveal the next clue
- **Scoring:** `(7 - cluesRevealed) × 10` points per book → max 60 pts/book, 180 pts/week
- **Weekly reset:** Every Tuesday at midnight. Week key format: `YYYY-MM-DD` of the most recent Tuesday
- **Book order:** Deterministically shuffled each week using a seeded LCG (`Math.imul`) so all players get the same 3 books in the same random order
- **Sequential flow:** Books are presented one at a time (no tabs). Progress shown via 3 dots (active = purple, won = green, lost = red)

---

## State & Storage

### localStorage keys
| Key | Contents |
|---|---|
| `pubNewsChallenge_v2` | Weekly game state (weekKey, activeBook, games array, leaderboardUpdated, stats) |
| `pubNewsInitials_v1` | Player's 1–3 uppercase initials |
| `pubNewsLeaderboard_v1` | Local leaderboard fallback (only used if Firebase is not configured) |

### State shape (`pubNewsChallenge_v2`)
```json
{
  "weekKey": "2026-02-24",
  "activeBook": 0,
  "games": [
    { "gameState": "playing|won|lost", "cluesRevealed": 1, "guesses": [], "score": null },
    { "gameState": "playing|won|lost", "cluesRevealed": 1, "guesses": [], "score": null },
    { "gameState": "playing|won|lost", "cluesRevealed": 1, "guesses": [], "score": null }
  ],
  "leaderboardUpdated": false,
  "stats": {
    "gamesPlayed": 0, "gamesWon": 0, "currentStreak": 0, "maxStreak": 0,
    "dist": { "0":0, "1":0, "2":0, "3":0, "4":0, "5":0, "6":0 }
  }
}
```

---

## Firebase / Multiplayer Leaderboard

**Status: Fully working ✅**

- **SDK:** Firebase v9 compat loaded via CDN in `index.html`
- **Project:** `test01-fb835` (credentials in `firebase-config.js`)
- **Firestore collection:** `leaderboard`
- **Document ID:** player's initials (e.g. `PNC`)

### Firestore document shape
```json
{
  "initials": "PNC",
  "totalPoints": 120,
  "streak": 2,
  "maxStreak": 3,
  "lastWeekKey": "2026-02-24",
  "lastWeekAllWon": false,
  "updatedAt": "<server timestamp>"
}
```

### Security rules (already published in Firebase Console)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /leaderboard/{initials} {
      allow read: if true;
      allow write: if request.resource.data.initials == initials
                   && initials.matches('[A-Z]{1,3}');
    }
  }
}
```
> **Note:** `allow write` covers create/update but NOT delete (delete has no `request.resource.data`). Players cannot delete documents from the client. Use the Firebase Console to manually remove any entries.

### How the leaderboard update is triggered
- Fires **fire-and-forget** from `renderGameOver()` when `allGamesFinished()` is true
- `leaderboardUpdated` flag (saved to localStorage) prevents double-writes within the same week
- Uses a Firestore **transaction** to safely handle concurrent writes from multiple players
- Falls back to `pubNewsLeaderboard_v1` in localStorage if Firebase is not initialised

### Known Firestore item
There is a `TST` test document in the `leaderboard` collection with 0 points. It can be **deleted manually** from the Firebase Console → Firestore → leaderboard → TST.

---

## Branding & Design

### NBCU Color Palette
```css
--nbc-red:          #EF1541
--nbc-orange:       #FF7112
--nbc-yellow:       #FCCC12
--nbc-green:        #05AC3F
--nbc-blue:         #069DE0
--nbc-purple:       #6E55DC
--nbcu-deep-purple: #400095   ← primary action color
```

### Color usage
- **`--peacock-gradient`** → `linear-gradient(135deg, #6E55DC, #400095)` — used on `.primary-btn`, `.peacock-bar`, `.dist-bar.highlight`
- **Header dots** — alternate between `--nbcu-deep-purple` and `--nbc-purple` (previously rainbow, changed to purple)
- **`--nbcu-deep-purple`** — buttons, active states, scores, accent text
- **`--nbc-green`** — won progress dot, result rating
- **`--nbc-red`** — lost progress dot, lost rating
- Clue card left-border colors still use the full NBC rainbow (index 0–5)

### UI Components
- **Header:** Dark background (`#0D0D1A`), 6 purple dots, `IP NEWS CHALLENGE` title, purple gradient bar
- **Game info bar:** Deep purple background, week label left, podium icon (leaderboard) + person icon (stats) right
- **Progress dots:** 3 circles — inactive grey, active purple (scaled up with glow), won green, lost red
- **Guess button (`#guess-btn`):** Solid deep purple, not gradient (separate from `.primary-btn`)
- **`.primary-btn`:** Purple gradient — used on "SHARE RESULTS" and "Let's Play!" (initials modal)
- **`.secondary-btn`:** Outlined deep purple — "Reveal Next Clue", "Next Book →", "View Leaderboard →"
- **Weekly timer:** Fixed bottom-right, dark pill badge
- **Toast notifications:** Fixed bottom-center, dark pill, auto-dismisses after 2.2s

### Modals
1. **Initials modal** — shown on first visit, no dismiss without entering initials (1–3 letters)
2. **Stats modal** — personal stats (played, win %, streaks, score distribution); opened via person icon
3. **Leaderboard modal** — multiplayer scores; Points/Streak tabs; 🥇🥈🥉 medals for top 3; 🌐 Multiplayer badge; "you" row highlighted; opened via podium icon

---

## Key Functions in `game.js`

| Function | Description |
|---|---|
| `getTuesdayWeekKey(date)` | Returns `YYYY-MM-DD` of the most recent Tuesday |
| `getTuesdaySeed(date)` | Returns days-since-epoch of last Tuesday (used as shuffle seed) |
| `getWeeklyBooks(date)` | Picks 1 from each pool using seed, then shuffles the 3 |
| `seededShuffle(arr, seed)` | Deterministic LCG Fisher-Yates shuffle |
| `initFirebase()` | Initialises Firestore; sets `db = null` on failure (triggers localStorage fallback) |
| `isFirebaseReady()` | Returns `db !== null` |
| `updateLeaderboardAsync(initials, weekKey, games)` | Firestore transaction write (or localStorage fallback) |
| `loadLeaderboard()` | Async read from Firestore (or localStorage) |
| `renderLeaderboard(tab)` | Renders Points or Streak tab in leaderboard modal |
| `openLeaderboard()` | Shows modal + sets 🌐/💻 mode badge + calls renderLeaderboard |
| `renderGameOver()` | Shows result; triggers leaderboard update if all 3 books done |
| `handleGuess(raw)` | Normalises input, checks against title + alternates, updates state |
| `normalizeTitle(str)` | Strips articles (the/a/an), lowercases, removes non-alphanumeric |
| `buildShareText()` | Emoji grid share string for clipboard/native share |
| `startTimer()` / `updateTimer()` | Countdown to next Tuesday midnight; resets game when week rolls over |

---

## Potential Next Steps / Known Gaps

- **Delete the `TST` Firestore test doc** — go to Firebase Console → Firestore → leaderboard → TST → Delete
- **Deploy to a real domain** — the share text references `ipnewschallenge.com` (not yet live)
- **Book content** — clues in `books.js` were written manually; periodic updates needed to keep `RECENT_BESTSELLERS` current (last updated ~Feb 2026)
- **No authentication** — leaderboard is open; anyone can write to any 1–3 letter initials entry they know the key for. Consider Firebase Auth (anonymous) if abuse becomes a concern
- **Firestore delete rule** — currently `allow write` denies deletes from the client. To allow players to reset their own entry, a `allow delete: if resource.data.initials == initials` rule could be added
- **`STORAGE_KEY` is still `pubNewsChallenge_v2`** — the internal storage key was not renamed when the game was rebranded from "Pub News" to "IP News". This is harmless but could be cleaned up
