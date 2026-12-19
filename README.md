# Sufian All-in-One

All of Abu Sufian's projects merged into **one single project** — except
[LinkShield BD](https://abusufian777.github.io/linkshield-bd/), which stays
a separate flagship.

## Modules (all working in one page)
- **GameLoot BD** — free-game links + fake game/prize link checker
- **ShikhaPath BD** — GPA calculator + study routine
- **ElakaReport BD** — civic reports saved on-device (not submitted to any authority)
- **KrishiSathi BD** — crop/poultry guidance with not-a-diagnosis safeguard
- **Hope Projects Atlas** — 29 verified project names, searchable/filterable
- **ShieldFlow Agent** — automation workflow list
- **Games** — Memory Card, Typing Speed Test, Flappy Chicken
- **Tools** — Gift Card Maker, StudyMate tasks, Weather (Open-Meteo),
  Password Generator (crypto), Expense Tracker
- **Code repos** — C Programming, Python Mini, Student Management,
  AI & Cybersecurity Learning

## Run
Open `index.html`, or serve the folder with any static server. No build step.
Works on GitHub Pages. Installable PWA, works offline after first load.

## Privacy & safety
No tracking, no account. Tasks/reports/expenses stay in your browser
(localStorage). All user text is escaped before display. Passwords are
generated locally with `crypto.getRandomValues` and never sent anywhere.

## Tests
```sh
node tests/test.js
```

## License
MIT © 2026 Abu Sufian
