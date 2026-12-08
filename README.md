# RailPak — Train Delay & Fare Checker (UX Concept)

A working demo of the RailPak concept: check a train's live delay
and get the time to leave home, compare fares across all six
Karachi–Lahore trains with half fare for children, keep saved trips
with live status, and spot the 8 traps before you travel.

## How it works

Open `index.html` in a browser. Four tabs:

1. **Delay Checker** — pick a train and a date, set the fog delay,
   and see the scheduled arrival against the expected one, the
   delay in hours, and the time to leave home. Green Line 5UP,
   4h 30m late in fog: arrival 19:05, not 14:35. Leave home at
   01:00, not 20:30 — 4h 30m saved at home, not on the platform.
   All 6 Karachi–Lahore trains are listed with times and fares.
   December fog season: average delays 3–8 hours
   (trackmytrain.com.pk). Jan 2026: Karachi Express 6h 45m late.
2. **Fare Compare** — pick a route, a class, and your party, and
   compare every train on the route. Two adults and two children
   (ages 5 and 8), Karachi to Lahore, economy: Khyber Mail
   Rs 11,250 — the cheapest. Green Line is Rs 16,800, Rs 5,550
   more but 5h 40m faster. Children aged 3–10 travel at half fare,
   applied automatically. Four adults: Khyber Mail Rs 15,000 vs
   Green Line Rs 22,400. Tezgam AC Sleeper for 4 adults is
   Rs 59,400. Lahore to Rawalpindi (375 km, 4–5h): economy
   Rs 1,250 vs AC Standard Rs 2,300 — Rs 1,050 more for AC.
3. **My Trips** — three sample saved trips with live status:
   tonight's Green Line on time, the family Khyber Mail booked on
   Rabta at Rs 11,250, and the Awam to Rawalpindi delayed 2h 15m
   with a new leave-home time of 08:05. Tap "Check this train" on
   any trip to load it into the delay checker.
4. **Spotter** — an 8-statement true-or-false quiz, the 8 traps,
   5 facts to know, and a 6-check before-you-travel checklist
   (saved in localStorage).

The sample story: Usman Tariq, 31, Rawalpindi — a sales rep who
travels to Karachi every month for work. In December fog season
the Green Line runs 4h 30m late, and the checker tells him at
19:00 to leave home at 01:00 instead of 20:30.

## What you can learn from this project

- **A delay is a time shift, not a lookup.** The checker adds the
  delay in minutes to the departure and the arrival, and subtracts
  90 minutes for the leave-home time — one `addMin` helper does
  all three, including crossing midnight (22:00 + 4h 30m − 90 min
  is 01:00 the next day). The same helper powers the Jan 2026
  example: 17:30 + 6h 45m is 00:15.
- **Half fare is a rule, not a discount.** A child pays exactly
  half the adult fare for the same class — `fareTotal` is
  `adults × price + children × price / 2`, so the canonical
  Rs 11,250 / Rs 16,800 / Rs 5,550 come out exact in the demo,
  the mockups, the slides and the copy.
- **One compare function, two routes.** `compareFares` takes any
  list of trains, a class and a party, and returns every row plus
  the cheapest and the fastest. Karachi–Lahore uses each train's
  own fares; Lahore–Rawalpindi passes a small per-route fare
  table — the same code compares both.
- **Pure logic, tested logic.** Every rule in `logic.js` is a plain
  function with no DOM in it, so `test.js` can assert the canonical
  figures in Node (Rs 11,250, Rs 16,800, Rs 5,550, 19:05, 01:00,
  03:15...) without a browser. `dom-smoke.js` then runs the real
  `app.js` in a tiny fake DOM and checks the page renders those
  same figures — including dragging the delay slider and watching
  the arrival move.
- **localStorage as a tiny database.** Quiz answers and checklist
  ticks are saved under `railpak-*` keys, so a refresh keeps your
  progress. The reset button clears both stores at once.
- **Sample data, stated honestly.** Every person, trip and date
  here is invented for the concept; the fares and times (checked
  Nov 2026) and the fog facts (Jan 2026 / Dec 2026) are real facts.
  The demo says so on the page — a habit worth copying in any
  project that mixes real rules with made-up examples.

## Fork it and make it yours

Fork this repo and adapt the pattern to your own local problem: a
different route's trains, a bus schedule checker, a flight delay
checker — swap the tables in `data.js`, keep the delay checker,
fare compare, trips and spotter, and the demo still works. The
fares are real (checked Nov 2026); check the live delay and fare
on the Rabta app before you rely on them.

## Run the tests

```bash
node --check data.js && node --check logic.js && node --check app.js && node --check test.js && node --check dom-smoke.js
node test.js       # unit assertions
node dom-smoke.js  # DOM smoke test (fake DOM, no browser needed)
```

## Honesty note

All people, trips and dates are sample data invented for this UX
concept demo — not real bookings. The fares and times (checked
Nov 2026; last revised 9 Mar 2026: Khyber Mail 1UP 22:15–20:30
+1d, 22h 15m — economy Rs 3,750, AC Standard Rs 7,600, AC
Business Rs 10,950, AC Sleeper Rs 14,050; Green Line 5UP
22:00–14:35 +1d, 16h 35m — economy Rs 5,600, AC Standard
Rs 11,650, AC Parlour Rs 13,200, AC Business Rs 14,600; Tezgam
7UP 17:30–14:00 +1d, 20h 30m — economy Rs 4,900, AC Standard
Rs 8,700, AC Business Rs 11,550, AC Sleeper Rs 14,850; Allama
Iqbal 9UP 15:30–11:45 +1d, 20h 15m — economy Rs 3,750, AC
Standard Rs 7,600; Awam 13UP 07:20–06:50 +1d, 23h 30m — economy
Rs 3,750, AC Standard Rs 7,600, AC Business Rs 10,950; Karakoram
41UP 15:00–10:20 +1d, 19h 20m — economy Rs 5,400, AC Standard
Rs 10,050, AC Business Rs 10,500, AC Sleeper Rs 16,800; Lahore
to Rawalpindi 375 km, 4–5h — economy Rs 1,250, AC Standard
Rs 2,300, AC Business Rs 2,800) and the fog facts (December fog
season, average delays 3–8 hours, trackmytrain.com.pk; Jan 2026
revised fog schedule — Karakoram Express 3h late, Karachi
Express 6h 45m late, Millat Express 6h+ late; 4 Dec 2026 motorway
closures M-2, M-3, M-4, M-5, M-11; 1 Dec 2026: 58 flights
cancelled, 96 delayed, Lahore alone 33 delays; fog lifts by late
morning, travel 10am–6pm; helpline 117; Rabta app; children 3–10
half fare; Karachi–Lahore 1,228 km, ~8 million passengers a year)
are real facts. RailPak is an unofficial UX concept by Muhammad
Abbas Khan — not Pakistan Railways, and not affiliated with any
body named here.
