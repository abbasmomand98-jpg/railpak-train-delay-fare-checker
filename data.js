// RailPak — Train Delay & Fare Checker (UX Concept).
// IMPORTANT: every person, value and date below is SAMPLE
// data invented for this UX concept demo, EXCEPT the fares
// and times (checked Nov 2026) and the fog facts (Jan 2026 /
// Dec 2026), which are stated as real facts. Always check the
// live delay and fare on the Rabta app before you travel.

// PERSONA: Usman Tariq, 31, Rawalpindi — sales rep who
// travels to Karachi every month for work. Illustrative
// proto-persona — a design hypothesis, not an interviewed
// participant.
var PERSONA = { name: "Usman Tariq", age: 31, city: "Rawalpindi",
  story: "Sales rep who travels to Karachi every month for work — in December fog season he never knows whether the train is on time or hours late until he is already at the station.",
  caption: "Illustrative proto-persona — a design hypothesis, not an interviewed participant." };

// FOG — December fog season (Dec-Feb) in Punjab. Trains slow
// down and delays build up: average delays 3-8 hours in fog
// season (trackmytrain.com.pk guide). In Jan 2026 Pakistan
// Railways issued a revised fog schedule: Karakoram Express
// left 3h late, Karachi Express 6h 45m late, Millat Express
// 6h+ late. On 4 Dec 2026 motorway police closed M-2 (Kot
// Momin-Thokar Niaz Baig), M-3 (Darkhana-Faizpur), M-4 (Pindi
// Bhattian-Multan), M-5 (Multan-Zahir Pir) and M-11
// (Lahore-Sambrial) for a fifth day running; 1 Dec 2026: 58
// flights cancelled, 96 delayed across Pakistan, Lahore alone
// 33 delays. Fog usually lifts by late morning — travel
// between 10am and 6pm is advised. Pakistan Railways helpline
// 117; official e-ticketing is the Rabta app; children aged
// 3-10 travel at half fare. Karachi-Lahore corridor is
// 1,228 km, ~8 million passengers a year. Fares last revised
// 9 Mar 2026; fare figures checked Nov 2026.
var FOG = { season: "Dec-Feb", avgDelayMin: "3-8 hours",
  source: "trackmytrain.com.pk guide",
  jan2026: "Jan 2026 revised fog schedule: Karakoram Express 3h late, Karachi Express 6h 45m late, Millat Express 6h+ late",
  motorwaysClosed: "4 Dec 2026: M-2, M-3, M-4, M-5 and M-11 closed for a fifth day running",
  flights: "1 Dec 2026: 58 flights cancelled, 96 delayed across Pakistan; Lahore alone 33 delays",
  advice: "Fog usually lifts by late morning — travel between 10am and 6pm",
  helpline: "117",
  ticketing: "Rabta app",
  childRule: "Children aged 3-10 travel at half fare",
  corridorKm: 1228, corridorPassengers: "8 million a year",
  faresRevised: "9 Mar 2026", faresChecked: "Nov 2026",
  faresNote: "fares checked Nov 2026 — confirm on Rabta before booking" };

// TRAINS — Karachi Cantt -> Lahore Jn (one adult, one way).
// Fares checked Nov 2026; last revised 9 Mar 2026.
//   Khyber Mail 1UP dep 22:15 arr 20:30 +1d, 22h15m —
//   Economy Rs 3,750, AC Standard Rs 7,600, AC Business
//   Rs 10,950, AC Sleeper Rs 14,050.
//   Green Line 5UP dep 22:00 arr 14:35 +1d, 16h35m —
//   Economy Rs 5,600, AC Standard Rs 11,650, AC Parlour
//   Rs 13,200, AC Business Rs 14,600.
//   Tezgam 7UP dep 17:30 arr 14:00 +1d, 20h30m — Economy
//   Rs 4,900, AC Standard Rs 8,700, AC Business Rs 11,550,
//   AC Sleeper Rs 14,850.
//   Allama Iqbal 9UP dep 15:30 arr 11:45 +1d, 20h15m —
//   Economy Rs 3,750, AC Standard Rs 7,600.
//   Awam 13UP dep 07:20 arr 06:50 +1d, 23h30m — Economy
//   Rs 3,750, AC Standard Rs 7,600, AC Business Rs 10,950.
//   Karakoram 41UP dep 15:00 arr 10:20 +1d, 19h20m —
//   Economy Rs 5,400, AC Standard Rs 10,050, AC Business
//   Rs 10,500, AC Sleeper Rs 16,800 (route changed 18 Nov
//   2026, now via Faisalabad).
var TRAINS = [
  { id: "khyber", name: "Khyber Mail", number: "1UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "22:15", arr: "20:30", arrNextDay: true,
    durationMin: 1335, duration: "22h 15m",
    classes: [
      { id: "economy", name: "Economy", price: 3750 },
      { id: "ac-standard", name: "AC Standard", price: 7600 },
      { id: "ac-business", name: "AC Business", price: 10950 },
      { id: "ac-sleeper", name: "AC Sleeper", price: 14050 } ] },
  { id: "greenline", name: "Green Line", number: "5UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "22:00", arr: "14:35", arrNextDay: true,
    durationMin: 995, duration: "16h 35m",
    classes: [
      { id: "economy", name: "Economy", price: 5600 },
      { id: "ac-standard", name: "AC Standard", price: 11650 },
      { id: "ac-parlour", name: "AC Parlour", price: 13200 },
      { id: "ac-business", name: "AC Business", price: 14600 } ] },
  { id: "tezgam", name: "Tezgam", number: "7UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "17:30", arr: "14:00", arrNextDay: true,
    durationMin: 1230, duration: "20h 30m",
    classes: [
      { id: "economy", name: "Economy", price: 4900 },
      { id: "ac-standard", name: "AC Standard", price: 8700 },
      { id: "ac-business", name: "AC Business", price: 11550 },
      { id: "ac-sleeper", name: "AC Sleeper", price: 14850 } ] },
  { id: "allama", name: "Allama Iqbal", number: "9UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "15:30", arr: "11:45", arrNextDay: true,
    durationMin: 1215, duration: "20h 15m",
    classes: [
      { id: "economy", name: "Economy", price: 3750 },
      { id: "ac-standard", name: "AC Standard", price: 7600 } ] },
  { id: "awam", name: "Awam Express", number: "13UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "07:20", arr: "06:50", arrNextDay: true,
    durationMin: 1410, duration: "23h 30m",
    classes: [
      { id: "economy", name: "Economy", price: 3750 },
      { id: "ac-standard", name: "AC Standard", price: 7600 },
      { id: "ac-business", name: "AC Business", price: 10950 } ] },
  { id: "karakoram", name: "Karakoram", number: "41UP",
    from: "Karachi Cantt", to: "Lahore Jn",
    dep: "15:00", arr: "10:20", arrNextDay: true,
    durationMin: 1160, duration: "19h 20m",
    note: "Route changed 18 Nov 2026 — now via Faisalabad",
    classes: [
      { id: "economy", name: "Economy", price: 5400 },
      { id: "ac-standard", name: "AC Standard", price: 10050 },
      { id: "ac-business", name: "AC Business", price: 10500 },
      { id: "ac-sleeper", name: "AC Sleeper", price: 16800 } ] }
];

// ROUTES — the two corridors the demo compares fares on.
//   Karachi-Lahore: 1,228 km, ~8 million passengers a year.
//   Lahore-Rawalpindi: 375 km, 4-5h — Economy Rs 1,250, AC
//   Standard Rs 2,300, AC Business Rs 2,800 (Awam / Khyber
//   Mail). The Lahore-Rawalpindi fares are a separate table
//   because the same trains charge different fares per route.
var ROUTES = [
  { id: "khi-lhr", name: "Karachi Cantt \u2192 Lahore Jn",
    distanceKm: 1228, distance: "1,228 km",
    note: "~8 million passengers a year",
    trainIds: ["khyber", "greenline", "tezgam", "allama", "awam", "karakoram"] },
  { id: "lhr-rwp", name: "Lahore Jn \u2192 Rawalpindi",
    distanceKm: 375, distance: "375 km \u00b7 4\u20135h",
    note: "Awam Express and Khyber Mail",
    trainIds: ["awam", "khyber"] }
];
var LHR_RWP_FARES = {
  awam: { "economy": 1250, "ac-standard": 2300, "ac-business": 2800 },
  khyber: { "economy": 1250, "ac-standard": 2300, "ac-business": 2800 }
};
var CLASSES = [
  { id: "economy", name: "Economy" },
  { id: "ac-standard", name: "AC Standard" },
  { id: "ac-business", name: "AC Business" },
  { id: "ac-sleeper", name: "AC Sleeper" },
  { id: "ac-parlour", name: "AC Parlour" }
];

// DELAY_STORY — the canonical delay story, used identically
// in the demo, mockups, slides and copy.
//   Green Line 5UP, Karachi 22:00 -> Lahore 14:35 next day
//   (16h35m). Sample fog delay 4h 30m -> new arrival 19:05.
//   Usman would have left home at 20:30 for a 22:00
//   departure; the checker tells him at 19:00 to leave at
//   01:00 instead — 4h 30m saved at the station, not on the
//   platform. Leave-home is 90 minutes before departure.
//   Jan 2026 fog: Karachi Express 6h45m late — a 17:30
//   departure effectively left at 00:15.
var DELAY_STORY = { trainId: "greenline", delayMin: 270,
  scheduledArr: "14:35", expectedArr: "19:05",
  leaveHomeUsual: "20:30", leaveHomeNew: "01:00",
  toldAt: "19:00", savedMin: 270,
  jan2026: { train: "Karachi Express", delayMin: 405,
    dep: "17:30", effectiveDep: "00:15" } };

// FAMILY_FARE — the canonical family-fare maths, Karachi to
// Lahore, 2 adults + 2 children (ages 5 and 8, half fare).
//   Khyber Mail economy 2x3,750 + 2x1,875 = Rs 11,250.
//   Green Line economy 2x5,600 + 2x2,800 = Rs 16,800 —
//   Rs 5,550 more but 5h 40m faster (22h15m vs 16h35m).
//   4 adults: Khyber Mail Rs 15,000 vs Green Line
//   Rs 22,400 (Rs 7,400 more). Tezgam AC Sleeper 4 adults
//   4x14,850 = Rs 59,400.
//   Lahore-Rawalpindi: economy Rs 1,250 vs AC Standard
//   Rs 2,300 — Rs 1,050 more for AC on a 4-5h trip.
var FAMILY_FARE = {
  adults: 2, children: 2, childAges: [5, 8], classId: "economy",
  khyber: 11250, greenline: 16800, diff: 5550,
  timeSavedMin: 340, timeSaved: "5h 40m",
  adults4: { khyber: 15000, greenline: 22400, diff: 7400 },
  tezgamSleeper4: 59400,
  lhrRwp: { economy: 1250, acStandard: 2300, diff: 1050 }
};

// MY_TRIPS — three SAMPLE saved trips with live status.
//   Green Line 5UP, 8 Dec 2026, Karachi -> Lahore — on time;
//   check again at 19:00. Khyber Mail 1UP, 20 Dec 2026,
//   family trip, booked on Rabta, Rs 11,250 (2 adults + 2
//   children, economy). Awam 13UP, 12 Dec 2026, Lahore ->
//   Rawalpindi — delayed 2h 15m; departs 07:20, now 09:35;
//   leave home at 08:05, not 05:50.
var MY_TRIPS = [
  { id: "t1", trainId: "greenline", routeId: "khi-lhr",
    date: "2026-12-08", dateLabel: "8 Dec 2026",
    label: "Usman's monthly work trip",
    status: "on-time", statusLabel: "On time", delayMin: 0,
    note: "Departs 22:00 \u00b7 arrives 14:35 tomorrow. Check again at 19:00 \u2014 fog can build after dark." },
  { id: "t2", trainId: "khyber", routeId: "khi-lhr",
    date: "2026-12-20", dateLabel: "20 Dec 2026",
    label: "Family trip \u2014 2 adults + 2 children (ages 5 and 8)",
    status: "booked", statusLabel: "Booked \u00b7 Rs 11,250", delayMin: 0,
    adults: 2, children: 2, total: 11250,
    note: "Departs 22:15 \u00b7 arrives 20:30 tomorrow. Booked on Rabta \u00b7 PNR kept." },
  { id: "t3", trainId: "awam", routeId: "lhr-rwp",
    date: "2026-12-12", dateLabel: "12 Dec 2026",
    label: "Lahore \u2192 Rawalpindi \u2014 375 km, 4\u20135h",
    status: "delayed", statusLabel: "Delayed 2h 15m", delayMin: 135,
    note: "Departs 07:20, now 09:35 \u00b7 leave home at 08:05, not 05:50. Morning trains are hit hardest in fog." }
];

// BEFORE-YOU-TRAVEL CHECKLIST — the 6 checks before you
// travel, saved in localStorage.
var CHECKLIST = [
  { id: "check-delay", text: "Checked the live delay 1\u20132h before leaving", note: "Green Line 5UP is 4h 30m late in the sample \u2014 morning trains are hit hardest in fog" },
  { id: "travel-daytime", text: "Travelling between 10am and 6pm in fog season", note: "fog usually lifts by late morning \u2014 travel 10am\u20136pm" },
  { id: "book-rabta", text: "Booked on Rabta and kept the PNR", note: "no PNR, no booking \u2014 a tout charging extra is trap 1" },
  { id: "half-fare", text: "Half fare claimed for children aged 3\u201310", note: "children 3\u201310 travel at half fare \u2014 a family of 4 saves Rs 3,750 on Khyber Mail economy" },
  { id: "pack-delay", text: "Packed food, water and a charger for the delay", note: "average fog delays are 3\u20138 hours \u2014 pack for the wait, not just the ride" },
  { id: "confirm-platform", text: "Confirmed the platform at the station", note: "platforms change \u2014 confirm at the station, not from a screenshot" }
];

// SPOTTER QUIZ — eight statements. The user calls each one
// true or false. Seven are traps that are false; one is a
// real fact that is true.
var QUIZ = [
  { id: "tout-extra", text: "A tout at the station can sell you a ticket for the official fare.",
    answer: "false", why: "FALSE \u2014 a tout charging extra is trap 1. Book on the Rabta app or the official counter, and keep your PNR." },
  { id: "economy-ac", text: "An economy ticket and an AC Standard ticket cost the same on Khyber Mail.",
    answer: "false", why: "FALSE \u2014 Khyber Mail economy is Rs 3,750 and AC Standard is Rs 7,600. Check the class printed on the ticket." },
  { id: "berth-no-pnr", text: "A \u201cconfirmed berth\u201d promised without a PNR is a real booking.",
    answer: "false", why: "FALSE \u2014 no PNR, no booking. A berth promised without a PNR is trap 3." },
  { id: "child-full-fare", text: "A 5-year-old pays the full adult fare on Pakistan Railways.",
    answer: "false", why: "FALSE \u2014 children aged 3\u201310 travel at half fare. A 5-year-old on Khyber Mail economy pays Rs 1,875, not Rs 3,750." },
  { id: "morning-fog", text: "Morning trains are the safest bet in fog season \u2014 fog lifts early.",
    answer: "false", why: "FALSE \u2014 morning trains are hit hardest in fog. Fog lifts by late morning \u2014 travel 10am\u20136pm, and check 1\u20132h before leaving." },
  { id: "screenshot-time", text: "A screenshot timetable is always right \u2014 timings never change.",
    answer: "false", why: "FALSE \u2014 timings change. Karakoram 41UP changed route on 18 Nov 2026 and now runs via Faisalabad." },
  { id: "delay-free", text: "In December fog season, trains on the Karachi\u2013Lahore corridor run on time.",
    answer: "false", why: "FALSE \u2014 average fog delays are 3\u20138 hours. In Jan 2026 the Karachi Express left 6h 45m late." },
  { id: "greenline-time", text: "Green Line 5UP leaves Karachi at 22:00 and arrives in Lahore at 14:35 the next day \u2014 16h 35m, 1,228 km.",
    answer: "true", why: "TRUE \u2014 22:00 to 14:35 next day, 16h 35m. Fares checked Nov 2026: economy Rs 5,600." }
];

// SPOTTER TRAPS — the eight traps every train traveller should know.
var RED_FLAGS = [
  { title: "A tout / agent charging extra for a ticket", detail: "book on Rabta or the official counter \u2014 keep the PNR" },
  { title: "An economy ticket sold as AC Standard", detail: "check the class printed on the ticket" },
  { title: "A \u201cconfirmed berth\u201d promised without a PNR", detail: "no PNR, no booking" },
  { title: "Paying full fare for a child aged 3\u201310", detail: "half fare is the rule for children 3\u201310" },
  { title: "Leaving for a morning train in fog without checking", detail: "morning trains are hit hardest \u2014 check 1\u20132h before leaving" },
  { title: "Trusting a screenshot timetable", detail: "timings change \u2014 Karakoram changed 18 Nov 2026" },
  { title: "Not knowing the cancellation / refund window before booking", detail: "ask the window before you book, not after" },
  { title: "Waiting 6 hours at the station with no food, water or charger", detail: "pack food, water and a charger for the delay" }
];

// FACTS — the strip every train traveller should know.
var FACTS = [
  "December fog season: average delays 3\u20138 hours (trackmytrain.com.pk)",
  "Green Line 5UP: Karachi 22:00 \u2192 Lahore 14:35 next day \u2014 16h 35m, 1,228 km",
  "Jan 2026: Karachi Express 6h 45m late \u2014 a 17:30 departure effectively left at 00:15",
  "Children aged 3\u201310 travel at half fare \u2014 a family of 4 pays Rs 11,250 on Khyber Mail economy",
  "Pakistan Railways helpline 117 \u00b7 e-ticketing is the Rabta app \u00b7 fares checked Nov 2026"
];

var TODAY = "2026-12-08";
var TODAY_LABEL = "8 Dec 2026";

if (typeof module !== "undefined") {
  module.exports = { PERSONA: PERSONA, FOG: FOG, TRAINS: TRAINS,
    ROUTES: ROUTES, LHR_RWP_FARES: LHR_RWP_FARES, CLASSES: CLASSES,
    DELAY_STORY: DELAY_STORY, FAMILY_FARE: FAMILY_FARE,
    MY_TRIPS: MY_TRIPS, CHECKLIST: CHECKLIST,
    QUIZ: QUIZ, RED_FLAGS: RED_FLAGS, FACTS: FACTS,
    TODAY: TODAY, TODAY_LABEL: TODAY_LABEL };
}
