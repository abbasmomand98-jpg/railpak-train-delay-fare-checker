// RailPak tests — run with: node test.js
// Every canonical figure used in the demo is asserted here.
var assert = require("assert");
var fs = require("fs");
var data = require("./data.js");
var L = require("./logic.js");

var n = 0;

function eq(a, b, msg) { assert.strictEqual(a, b, msg); n++; }
function ok(v, msg) { assert.ok(v, msg); n++; }

// 1. Data shape: persona, fog facts, 6 trains, 2 routes,
//    5 classes, delay story, family fare, 3 trips, 6
//    checklist steps, 8 quiz statements, 8 traps, 5 facts.
eq(data.PERSONA.name, "Usman Tariq", "the persona is Usman Tariq");
eq(data.PERSONA.age, 31, "Usman is 31");
eq(data.PERSONA.city, "Rawalpindi", "Usman is from Rawalpindi");
eq(data.PERSONA.caption, "Illustrative proto-persona — a design hypothesis, not an interviewed participant.", "the honesty caption is exact");
eq(data.FOG.season, "Dec-Feb", "fog season is Dec-Feb");
eq(data.FOG.avgDelayMin, "3-8 hours", "average fog delays are 3-8 hours");
eq(data.FOG.helpline, "117", "the helpline is 117");
eq(data.FOG.ticketing, "Rabta app", "e-ticketing is the Rabta app");
eq(data.FOG.childRule, "Children aged 3-10 travel at half fare", "the child half-fare rule is exact");
eq(data.FOG.corridorKm, 1228, "the Karachi-Lahore corridor is 1,228 km");
eq(data.FOG.faresRevised, "9 Mar 2026", "fares were last revised 9 Mar 2026");
eq(data.FOG.faresChecked, "Nov 2026", "fares were checked Nov 2026");
eq(data.TRAINS.length, 6, "there are 6 Karachi-Lahore trains");
function train(id) {
  for (var i = 0; i < data.TRAINS.length; i++) {
    if (data.TRAINS[i].id === id) return data.TRAINS[i];
  }
  return null;
}
function cls(tr, id) {
  for (var i = 0; i < tr.classes.length; i++) {
    if (tr.classes[i].id === id) return tr.classes[i];
  }
  return null;
}
eq(train("khyber").name, "Khyber Mail", "train 1 is Khyber Mail");
eq(train("khyber").number, "1UP", "Khyber Mail is 1UP");
eq(train("khyber").dep, "22:15", "Khyber Mail departs 22:15");
eq(train("khyber").arr, "20:30", "Khyber Mail arrives 20:30 next day");
eq(train("khyber").durationMin, 1335, "Khyber Mail takes 22h 15m (1335 min)");
eq(train("khyber").duration, "22h 15m", "Khyber Mail duration label is 22h 15m");
eq(cls(train("khyber"), "economy").price, 3750, "Khyber Mail economy is Rs 3,750");
eq(cls(train("khyber"), "ac-standard").price, 7600, "Khyber Mail AC Standard is Rs 7,600");
eq(cls(train("khyber"), "ac-business").price, 10950, "Khyber Mail AC Business is Rs 10,950");
eq(cls(train("khyber"), "ac-sleeper").price, 14050, "Khyber Mail AC Sleeper is Rs 14,050");
eq(train("greenline").name, "Green Line", "train 2 is Green Line");
eq(train("greenline").number, "5UP", "Green Line is 5UP");
eq(train("greenline").dep, "22:00", "Green Line departs 22:00");
eq(train("greenline").arr, "14:35", "Green Line arrives 14:35 next day");
eq(train("greenline").durationMin, 995, "Green Line takes 16h 35m (995 min)");
eq(train("greenline").duration, "16h 35m", "Green Line duration label is 16h 35m");
eq(cls(train("greenline"), "economy").price, 5600, "Green Line economy is Rs 5,600");
eq(cls(train("greenline"), "ac-standard").price, 11650, "Green Line AC Standard is Rs 11,650");
eq(cls(train("greenline"), "ac-parlour").price, 13200, "Green Line AC Parlour is Rs 13,200");
eq(cls(train("greenline"), "ac-business").price, 14600, "Green Line AC Business is Rs 14,600");
eq(train("tezgam").name, "Tezgam", "train 3 is Tezgam");
eq(train("tezgam").number, "7UP", "Tezgam is 7UP");
eq(train("tezgam").dep, "17:30", "Tezgam departs 17:30");
eq(train("tezgam").arr, "14:00", "Tezgam arrives 14:00 next day");
eq(train("tezgam").durationMin, 1230, "Tezgam takes 20h 30m (1230 min)");
eq(cls(train("tezgam"), "economy").price, 4900, "Tezgam economy is Rs 4,900");
eq(cls(train("tezgam"), "ac-standard").price, 8700, "Tezgam AC Standard is Rs 8,700");
eq(cls(train("tezgam"), "ac-business").price, 11550, "Tezgam AC Business is Rs 11,550");
eq(cls(train("tezgam"), "ac-sleeper").price, 14850, "Tezgam AC Sleeper is Rs 14,850");
eq(train("allama").name, "Allama Iqbal", "train 4 is Allama Iqbal");
eq(train("allama").number, "9UP", "Allama Iqbal is 9UP");
eq(train("allama").dep, "15:30", "Allama Iqbal departs 15:30");
eq(train("allama").arr, "11:45", "Allama Iqbal arrives 11:45 next day");
eq(train("allama").durationMin, 1215, "Allama Iqbal takes 20h 15m (1215 min)");
eq(cls(train("allama"), "economy").price, 3750, "Allama Iqbal economy is Rs 3,750");
eq(cls(train("allama"), "ac-standard").price, 7600, "Allama Iqbal AC Standard is Rs 7,600");
eq(train("allama").classes.length, 2, "Allama Iqbal has only 2 classes");
eq(train("awam").name, "Awam Express", "train 5 is Awam Express");
eq(train("awam").number, "13UP", "Awam Express is 13UP");
eq(train("awam").dep, "07:20", "Awam Express departs 07:20");
eq(train("awam").arr, "06:50", "Awam Express arrives 06:50 next day");
eq(train("awam").durationMin, 1410, "Awam Express takes 23h 30m (1410 min)");
eq(cls(train("awam"), "economy").price, 3750, "Awam Express economy is Rs 3,750");
eq(cls(train("awam"), "ac-standard").price, 7600, "Awam Express AC Standard is Rs 7,600");
eq(cls(train("awam"), "ac-business").price, 10950, "Awam Express AC Business is Rs 10,950");
eq(train("karakoram").name, "Karakoram", "train 6 is Karakoram");
eq(train("karakoram").number, "41UP", "Karakoram is 41UP");
eq(train("karakoram").dep, "15:00", "Karakoram departs 15:00");
eq(train("karakoram").arr, "10:20", "Karakoram arrives 10:20 next day");
eq(train("karakoram").durationMin, 1160, "Karakoram takes 19h 20m (1160 min)");
eq(cls(train("karakoram"), "economy").price, 5400, "Karakoram economy is Rs 5,400");
eq(cls(train("karakoram"), "ac-standard").price, 10050, "Karakoram AC Standard is Rs 10,050");
eq(cls(train("karakoram"), "ac-business").price, 10500, "Karakoram AC Business is Rs 10,500");
eq(cls(train("karakoram"), "ac-sleeper").price, 16800, "Karakoram AC Sleeper is Rs 16,800");
ok(train("karakoram").note.indexOf("18 Nov 2026") !== -1, "Karakoram's route changed 18 Nov 2026");
ok(train("karakoram").note.indexOf("Faisalabad") !== -1, "Karakoram now runs via Faisalabad");
eq(data.ROUTES.length, 2, "there are 2 routes");
eq(data.ROUTES[0].id, "khi-lhr", "route 1 is Karachi-Lahore");
eq(data.ROUTES[0].distanceKm, 1228, "Karachi-Lahore is 1,228 km");
eq(data.ROUTES[0].trainIds.length, 6, "Karachi-Lahore has 6 trains");
eq(data.ROUTES[1].id, "lhr-rwp", "route 2 is Lahore-Rawalpindi");
eq(data.ROUTES[1].distanceKm, 375, "Lahore-Rawalpindi is 375 km");
eq(data.ROUTES[1].trainIds.length, 2, "Lahore-Rawalpindi has 2 trains");
eq(data.LHR_RWP_FARES.awam.economy, 1250, "Lahore-Rawalpindi economy is Rs 1,250");
eq(data.LHR_RWP_FARES.awam["ac-standard"], 2300, "Lahore-Rawalpindi AC Standard is Rs 2,300");
eq(data.LHR_RWP_FARES.awam["ac-business"], 2800, "Lahore-Rawalpindi AC Business is Rs 2,800");
eq(data.LHR_RWP_FARES.khyber.economy, 1250, "Khyber Mail Lahore-Rawalpindi economy is Rs 1,250");
eq(data.CLASSES.length, 5, "there are 5 classes");
eq(data.DELAY_STORY.trainId, "greenline", "the delay story is Green Line 5UP");
eq(data.DELAY_STORY.delayMin, 270, "the sample fog delay is 4h 30m (270 min)");
eq(data.DELAY_STORY.scheduledArr, "14:35", "the scheduled arrival is 14:35");
eq(data.DELAY_STORY.expectedArr, "19:05", "the expected arrival is 19:05");
eq(data.DELAY_STORY.leaveHomeUsual, "20:30", "Usman would have left home at 20:30");
eq(data.DELAY_STORY.leaveHomeNew, "01:00", "the checker says leave home at 01:00");
eq(data.DELAY_STORY.toldAt, "19:00", "the checker tells him at 19:00");
eq(data.DELAY_STORY.savedMin, 270, "4h 30m is saved at home");
eq(data.DELAY_STORY.jan2026.delayMin, 405, "Karachi Express was 6h 45m late in Jan 2026");
eq(data.DELAY_STORY.jan2026.dep, "17:30", "Karachi Express departs 17:30");
eq(data.DELAY_STORY.jan2026.effectiveDep, "00:15", "Karachi Express effectively left at 00:15");
eq(data.FAMILY_FARE.adults, 2, "the family is 2 adults");
eq(data.FAMILY_FARE.children, 2, "the family is 2 children");
eq(data.FAMILY_FARE.khyber, 11250, "Khyber Mail family fare is Rs 11,250");
eq(data.FAMILY_FARE.greenline, 16800, "Green Line family fare is Rs 16,800");
eq(data.FAMILY_FARE.diff, 5550, "Green Line is Rs 5,550 more for the family");
eq(data.FAMILY_FARE.timeSavedMin, 340, "Green Line is 5h 40m faster (340 min)");
eq(data.FAMILY_FARE.adults4.khyber, 15000, "4 adults on Khyber Mail is Rs 15,000");
eq(data.FAMILY_FARE.adults4.greenline, 22400, "4 adults on Green Line is Rs 22,400");
eq(data.FAMILY_FARE.adults4.diff, 7400, "4 adults on Green Line is Rs 7,400 more");
eq(data.FAMILY_FARE.tezgamSleeper4, 59400, "Tezgam AC Sleeper for 4 adults is Rs 59,400");
eq(data.FAMILY_FARE.lhrRwp.economy, 1250, "Lahore-Rawalpindi economy is Rs 1,250");
eq(data.FAMILY_FARE.lhrRwp.acStandard, 2300, "Lahore-Rawalpindi AC Standard is Rs 2,300");
eq(data.FAMILY_FARE.lhrRwp.diff, 1050, "AC Standard is Rs 1,050 more on Lahore-Rawalpindi");
eq(data.MY_TRIPS.length, 3, "there are 3 saved trips");
eq(data.MY_TRIPS[0].trainId, "greenline", "trip 1 is Green Line");
eq(data.MY_TRIPS[0].status, "on-time", "trip 1 is on time");
eq(data.MY_TRIPS[1].trainId, "khyber", "trip 2 is Khyber Mail");
eq(data.MY_TRIPS[1].status, "booked", "trip 2 is booked");
eq(data.MY_TRIPS[1].total, 11250, "trip 2 is booked at Rs 11,250");
eq(data.MY_TRIPS[2].trainId, "awam", "trip 3 is Awam Express");
eq(data.MY_TRIPS[2].status, "delayed", "trip 3 is delayed");
eq(data.MY_TRIPS[2].delayMin, 135, "trip 3 is delayed 2h 15m (135 min)");
eq(data.CHECKLIST.length, 6, "there are 6 before-you-travel checks");
eq(data.QUIZ.length, 8, "there are 8 quiz statements");
eq(data.RED_FLAGS.length, 8, "there are 8 traps");
eq(data.FACTS.length, 5, "there are 5 facts");
eq(data.TODAY, "2026-12-08", "today is pinned to 2026-12-08");
eq(data.TODAY_LABEL, "8 Dec 2026", "today's label is 8 Dec 2026");

// 2. The canonical family-fare maths, line by line.
eq(2 * 3750 + 2 * 1875, 11250, "Khyber Mail family: 2x3,750 + 2x1,875 is Rs 11,250");
eq(2 * 5600 + 2 * 2800, 16800, "Green Line family: 2x5,600 + 2x2,800 is Rs 16,800");
eq(16800 - 11250, 5550, "Green Line is Rs 5,550 more for the family");
eq(1335 - 995, 340, "Green Line is 340 minutes faster than Khyber Mail");
eq(4 * 3750, 15000, "4 adults on Khyber Mail economy is Rs 15,000");
eq(4 * 5600, 22400, "4 adults on Green Line economy is Rs 22,400");
eq(22400 - 15000, 7400, "4 adults on Green Line is Rs 7,400 more");
eq(4 * 14850, 59400, "Tezgam AC Sleeper for 4 adults is Rs 59,400");
eq(2300 - 1250, 1050, "Lahore-Rawalpindi AC Standard is Rs 1,050 more than economy");
eq(2 * 1250 + 2 * 625, 3750, "Lahore-Rawalpindi family of 4, economy, is Rs 3,750");
eq(2 * 4900 + 2 * 2450, 14700, "Tezgam family: 2x4,900 + 2x2,450 is Rs 14,700");
eq(2 * 5400 + 2 * 2700, 16200, "Karakoram family: 2x5,400 + 2x2,700 is Rs 16,200");
eq(2 * 3750 + 2 * 1875, 11250, "Allama Iqbal family: 2x3,750 + 2x1,875 is Rs 11,250");
eq(2 * 3750 + 2 * 1875, 11250, "Awam family: 2x3,750 + 2x1,875 is Rs 11,250");
eq(Math.round(3750 / 2), 1875, "half fare of Rs 3,750 is Rs 1,875");
eq(Math.round(5600 / 2), 2800, "half fare of Rs 5,600 is Rs 2,800");
eq(Math.round(4900 / 2), 2450, "half fare of Rs 4,900 is Rs 2,450");
eq(Math.round(5400 / 2), 2700, "half fare of Rs 5,400 is Rs 2,700");
eq(2 * 3750 - 2 * 1875, 3750, "the half-fare rule saves a family Rs 3,750 on Khyber Mail");

// 3. Clock helpers — the delay maths.
eq(L.timeToMin("22:00"), 1320, "22:00 is 1320 minutes");
eq(L.timeToMin("14:35"), 875, "14:35 is 875 minutes");
eq(L.timeToMin("00:15"), 15, "00:15 is 15 minutes");
eq(L.minToTime(1145), "19:05", "1145 minutes is 19:05");
eq(L.minToTime(60), "01:00", "60 minutes is 01:00");
eq(L.minToTime(1440), "00:00", "1440 minutes wraps to 00:00");
eq(L.addMin("14:35", 270).time, "19:05", "14:35 + 270 min is 19:05");
eq(L.addMin("14:35", 270).nextDay, false, "14:35 + 270 min stays the same day");
eq(L.addMin("22:00", 270).time, "02:30", "22:00 + 270 min is 02:30");
eq(L.addMin("22:00", 270).nextDay, true, "22:00 + 270 min is the next day");
eq(L.addMin("17:30", 405).time, "00:15", "17:30 + 405 min is 00:15");
eq(L.addMin("17:30", 405).nextDay, true, "17:30 + 405 min is the next day");
eq(L.addMin("22:00", -90).time, "20:30", "22:00 minus 90 min is 20:30");
eq(L.addMin("22:00", 180).time, "01:00", "22:00 + 180 min is 01:00");
eq(L.addMin("07:20", 135).time, "09:35", "07:20 + 135 min is 09:35");
eq(L.addMin("07:20", 45).time, "08:05", "07:20 + 45 min is 08:05");
eq(L.addMin("07:20", -90).time, "05:50", "07:20 minus 90 min is 05:50");
eq(L.formatDelay(270), "4h 30m", "270 minutes formats as 4h 30m");
eq(L.formatDelay(405), "6h 45m", "405 minutes formats as 6h 45m");
eq(L.formatDelay(135), "2h 15m", "135 minutes formats as 2h 15m");
eq(L.formatDelay(340), "5h 40m", "340 minutes formats as 5h 40m");
eq(L.formatDelay(0), "0m", "0 minutes formats as 0m");
eq(L.formatDelay(60), "1h", "60 minutes formats as 1h");
eq(L.timeToMin("25:00"), NaN, "25:00 is not a valid time");
eq(L.formatDelay(-5), null, "a negative delay has no format");

// 4. The delay checker — Green Line 4h 30m late.
var dG = L.delayCheck(train("greenline"), 270);
eq(dG.expectedArr, "19:05", "Green Line 4h 30m late arrives 19:05");
eq(dG.expectedArrNextDay, true, "the 19:05 arrival is still the next day");
eq(dG.leaveHome, "01:00", "Green Line 4h 30m late: leave home at 01:00");
eq(dG.leaveHomeUsual, "20:30", "Green Line on time: leave home at 20:30");
eq(dG.leaveHomeNextDay, true, "the 01:00 leave-home is the next day");
eq(dG.savedMin, 270, "4h 30m is saved at home");
eq(dG.verdict, "DELAYED 4H 30M", "the verdict is DELAYED 4H 30M");
ok(dG.text.indexOf("19:05") !== -1, "the delay text names 19:05");
ok(dG.text.indexOf("01:00") !== -1, "the delay text names 01:00");
var dG0 = L.delayCheck(train("greenline"), 0);
eq(dG0.expectedArr, "14:35", "Green Line on time arrives 14:35");
eq(dG0.leaveHome, "20:30", "Green Line on time: leave home at 20:30");
eq(dG0.verdict, "ON TIME", "the verdict is ON TIME");
var dK = L.delayCheck(train("khyber"), 405);
eq(dK.expectedArr, "03:15", "Khyber Mail 6h 45m late arrives 03:15");
eq(dK.leaveHome, "03:30", "Khyber Mail 6h 45m late: leave home at 03:30");
var dA = L.delayCheck(train("awam"), 135);
eq(dA.expectedDep, "09:35", "Awam 2h 15m late departs 09:35");
eq(dA.leaveHome, "08:05", "Awam 2h 15m late: leave home at 08:05");
eq(dA.leaveHomeUsual, "05:50", "Awam on time: leave home at 05:50");
eq(L.delayCheck(train("greenline"), -30), null, "a negative delay gives no check");
eq(L.delayCheck(null, 270), null, "no train gives no check");

// 5. Fare totals and the compare.
eq(L.childFare(3750), 1875, "childFare of Rs 3,750 is Rs 1,875");
eq(L.childFare(5600), 2800, "childFare of Rs 5,600 is Rs 2,800");
eq(L.childFare(1250), 625, "childFare of Rs 1,250 is Rs 625");
eq(L.fareTotal(3750, 2, 2), 11250, "fareTotal Khyber Mail family is Rs 11,250");
eq(L.fareTotal(5600, 2, 2), 16800, "fareTotal Green Line family is Rs 16,800");
eq(L.fareTotal(3750, 4, 0), 15000, "fareTotal Khyber Mail 4 adults is Rs 15,000");
eq(L.fareTotal(5600, 4, 0), 22400, "fareTotal Green Line 4 adults is Rs 22,400");
eq(L.fareTotal(14850, 4, 0), 59400, "fareTotal Tezgam AC Sleeper 4 adults is Rs 59,400");
eq(L.fareTotal(1250, 2, 2), 3750, "fareTotal Lahore-Rawalpindi family is Rs 3,750");
eq(L.fareTotal(3750, 1, 0), 3750, "fareTotal 1 adult is the single fare");
eq(L.fareTotal(3750, 0, 1), 1875, "fareTotal 1 child is the half fare");
eq(L.fareTotal(3750, 0, 0), 0, "fareTotal nobody is Rs 0");
eq(L.fareTotal(3750, -1, 0), null, "a negative adult count gives no fare");
eq(L.classPrice(train("khyber"), "economy", null), 3750, "classPrice Khyber Mail economy is Rs 3,750");
eq(L.classPrice(train("greenline"), "ac-parlour", null), 13200, "classPrice Green Line AC Parlour is Rs 13,200");
eq(L.classPrice(train("allama"), "ac-sleeper", null), null, "Allama Iqbal has no AC Sleeper");
eq(L.classPrice(train("awam"), "economy", data.LHR_RWP_FARES), 1250, "classPrice Awam Lahore-Rawalpindi economy is Rs 1,250");
eq(L.classPrice(train("awam"), "ac-standard", data.LHR_RWP_FARES), 2300, "classPrice Awam Lahore-Rawalpindi AC Standard is Rs 2,300");
var cmp = L.compareFares(data.TRAINS, "economy", 2, 2, null);
eq(cmp.rows.length, 6, "the economy compare has 6 rows");
eq(cmp.cheapest.train.id, "khyber", "the cheapest economy family fare is Khyber Mail");
eq(cmp.cheapest.total, 11250, "the cheapest economy family fare is Rs 11,250");
eq(cmp.fastest.train.id, "greenline", "the fastest train is Green Line");
eq(cmp.fastest.durationMin, 995, "the fastest train takes 995 minutes");
eq(cmp.rows[1].total, 16800, "Green Line family fare is Rs 16,800");
eq(cmp.rows[1].moreThanCheapest, 5550, "Green Line is Rs 5,550 more than the cheapest");
eq(cmp.rows[1].fasterThanSlowestMin, 415, "Green Line is 415 minutes faster than the slowest");
ok(cmp.rows[0].isCheapest, "Khyber Mail is flagged cheapest");
ok(cmp.rows[1].isFastest, "Green Line is flagged fastest");
var cmp4 = L.compareFares(data.TRAINS, "economy", 4, 0, null);
eq(cmp4.cheapest.total, 15000, "4 adults cheapest is Rs 15,000");
eq(cmp4.rows[1].total, 22400, "4 adults Green Line is Rs 22,400");
eq(cmp4.rows[1].moreThanCheapest, 7400, "4 adults Green Line is Rs 7,400 more");
var cmpS = L.compareFares(data.TRAINS, "ac-sleeper", 4, 0, null);
eq(cmpS.rows.length, 3, "only 3 trains have AC Sleeper");
eq(cmpS.cheapest.train.id, "khyber", "the cheapest AC Sleeper for 4 adults is Khyber Mail");
eq(cmpS.cheapest.total, 56200, "Khyber Mail AC Sleeper for 4 adults is Rs 56,200");
eq(cmpS.rows[1].total, 59400, "Tezgam AC Sleeper for 4 adults is Rs 59,400");
var cmpR = L.compareFares([train("awam"), train("khyber")], "economy", 2, 2, data.LHR_RWP_FARES);
eq(cmpR.rows.length, 2, "Lahore-Rawalpindi compare has 2 rows");
eq(cmpR.cheapest.total, 3750, "Lahore-Rawalpindi family economy is Rs 3,750");
var cmpR2 = L.compareFares([train("awam"), train("khyber")], "ac-standard", 2, 2, data.LHR_RWP_FARES);
eq(cmpR2.cheapest.total, 6900, "Lahore-Rawalpindi family AC Standard is Rs 6,900");
eq(L.compareFares(data.TRAINS, "ac-parlour", 2, 2, null).rows.length, 1, "only Green Line has AC Parlour");
eq(L.compareFares([], "economy", 2, 2, null), null, "no trains give no comparison");
eq(L.compareFares(data.TRAINS, "economy", -1, 2, null), null, "a negative adult count gives no comparison");

// 6. My trips status.
var s1 = L.tripStatus(data.MY_TRIPS[0], train("greenline"));
eq(s1.label, "On time", "trip 1 status is On time");
ok(s1.text.indexOf("22:00") !== -1, "trip 1 text names 22:00");
var s2 = L.tripStatus(data.MY_TRIPS[1], train("khyber"));
eq(s2.label, "Booked", "trip 2 status is Booked");
ok(s2.text.indexOf("Rs 11,250") !== -1, "trip 2 text names Rs 11,250");
var s3 = L.tripStatus(data.MY_TRIPS[2], train("awam"));
eq(s3.label, "Delayed 2h 15m", "trip 3 status is Delayed 2h 15m");
eq(s3.expectedDep, "09:35", "trip 3 departs 09:35");
eq(s3.leaveHome, "08:05", "trip 3 leave-home is 08:05");
eq(s3.leaveHomeUsual, "05:50", "trip 3 usual leave-home is 05:50");
eq(L.tripStatus(null, train("awam")), null, "no trip gives no status");

// 7. Pakistani rupee grouping — never the Western grouping.
eq(L.formatRs(5550), "Rs 5,550", "Rs 5,550 formats with commas");
eq(L.formatRs(11250), "Rs 11,250", "Rs 11,250 formats with commas");
eq(L.formatRs(16800), "Rs 16,800", "Rs 16,800 formats with commas");
eq(L.formatRs(59400), "Rs 59,400", "Rs 59,400 formats with commas");
eq(L.formatRs(0), "Rs 0", "Rs 0 formats as Rs 0");
eq(L.formatRsDec(3750), "Rs 3,750.00", "Rs 3,750.00 formats with two decimals");

// 8. Spotter quiz scoring — 7 false traps, 1 true fact.
var allRight = { "tout-extra": "false", "economy-ac": "false",
  "berth-no-pnr": "false", "child-full-fare": "false", "morning-fog": "false",
  "screenshot-time": "false", "delay-free": "false", "greenline-time": "true" };
var s1q = L.quizScore(data.QUIZ, allRight);
eq(s1q.correct, 8, "all eight answers right scores 8");
eq(s1q.text, "8 of 8 right", "the score text is '8 of 8 right'");
ok(s1q.allRight, "all right is true when all eight are right");
var s2q = L.quizScore(data.QUIZ, { "tout-extra": "false", "greenline-time": "false" });
eq(s2q.correct, 1, "one right answer scores 1");
eq(s2q.answered, 2, "two answers were given");
ok(!s2q.allRight, "all right is false with answers missing");
var s3q = L.quizScore(data.QUIZ, {});
eq(s3q.correct, 0, "no answers scores 0");
eq(s3q.answered, 0, "no answers were given");
var falses = data.QUIZ.filter(function (q) { return q.answer === "false"; });
eq(falses.length, 7, "7 quiz statements are false traps");
var trues = data.QUIZ.filter(function (q) { return q.answer === "true"; });
eq(trues.length, 1, "1 quiz statement is a true fact");
eq(data.QUIZ[7].answer, "true", "the Green Line fact is the true one");
ok(data.QUIZ[7].text.indexOf("14:35") !== -1, "quiz statement 8 names 14:35");
ok(data.QUIZ[7].why.indexOf("TRUE") !== -1, "quiz reason 8 says TRUE");
ok(data.QUIZ[0].why.indexOf("FALSE") !== -1, "quiz reason 1 says FALSE");
ok(data.QUIZ[3].why.indexOf("1,875") !== -1, "quiz reason 4 names Rs 1,875");

// 9. The eight traps, word for word.
ok(data.RED_FLAGS[0].title.indexOf("tout") !== -1, "trap 1 names the tout");
ok(data.RED_FLAGS[0].detail.indexOf("PNR") !== -1, "trap 1 names the PNR");
ok(data.RED_FLAGS[1].title.indexOf("AC Standard") !== -1, "trap 2 names AC Standard");
ok(data.RED_FLAGS[2].title.indexOf("confirmed berth") !== -1, "trap 3 names the confirmed berth");
ok(data.RED_FLAGS[2].detail.indexOf("no PNR, no booking") !== -1, "trap 3 says no PNR, no booking");
ok(data.RED_FLAGS[3].title.indexOf("3\u201310") !== -1, "trap 4 names children 3-10");
ok(data.RED_FLAGS[3].detail.indexOf("half fare is the rule") !== -1, "trap 4 names half fare");
ok(data.RED_FLAGS[4].title.indexOf("morning train") !== -1, "trap 5 names the morning train");
ok(data.RED_FLAGS[4].detail.indexOf("1\u20132h") !== -1, "trap 5 names checking 1-2h before");
ok(data.RED_FLAGS[5].title.indexOf("screenshot") !== -1, "trap 6 names the screenshot timetable");
ok(data.RED_FLAGS[5].detail.indexOf("18 Nov 2026") !== -1, "trap 6 names 18 Nov 2026");
ok(data.RED_FLAGS[6].title.indexOf("cancellation") !== -1, "trap 7 names the cancellation window");
ok(data.RED_FLAGS[7].title.indexOf("6 hours") !== -1, "trap 8 names waiting 6 hours");
ok(data.RED_FLAGS[7].detail.indexOf("charger") !== -1, "trap 8 names the charger");
ok(data.FACTS[0].indexOf("3\u20138 hours") !== -1, "fact 1 names 3-8 hour delays");
ok(data.FACTS[1].indexOf("16h 35m") !== -1, "fact 2 names 16h 35m");
ok(data.FACTS[2].indexOf("6h 45m") !== -1, "fact 3 names 6h 45m");
ok(data.FACTS[3].indexOf("11,250") !== -1, "fact 4 names Rs 11,250");
ok(data.FACTS[4].indexOf("117") !== -1, "fact 5 names helpline 117");

// 10. The before-you-travel checklist, word for word.
eq(data.CHECKLIST[0].text, "Checked the live delay 1\u20132h before leaving", "check 1 is the live delay");
eq(data.CHECKLIST[1].text, "Travelling between 10am and 6pm in fog season", "check 2 is travelling 10am-6pm");
eq(data.CHECKLIST[2].text, "Booked on Rabta and kept the PNR", "check 3 is booking on Rabta");
eq(data.CHECKLIST[3].text, "Half fare claimed for children aged 3\u201310", "check 4 is the half fare");
eq(data.CHECKLIST[4].text, "Packed food, water and a charger for the delay", "check 5 is packing for the delay");
eq(data.CHECKLIST[5].text, "Confirmed the platform at the station", "check 6 is confirming the platform");
ok(data.CHECKLIST[0].note.indexOf("4h 30m") !== -1, "check 1 names 4h 30m");
ok(data.CHECKLIST[3].note.indexOf("Rs 3,750") !== -1, "check 4 names Rs 3,750 saved");
var k0 = L.checklistProgress(data.CHECKLIST, {});
eq(k0.done, 0, "no checks ticked is 0 of 6");
eq(k0.text, "0 of 6 checked", "the checklist text is '0 of 6 checked'");
ok(!k0.allDone, "0 of 6 is not all done");
var k2 = L.checklistProgress(data.CHECKLIST, { "check-delay": true, "travel-daytime": true });
eq(k2.done, 2, "two checks ticked is 2 of 6");
var k6 = L.checklistProgress(data.CHECKLIST, { "check-delay": true, "travel-daytime": true, "book-rabta": true, "half-fare": true, "pack-delay": true, "confirm-platform": true });
eq(k6.done, 6, "six checks ticked is 6 of 6");
ok(k6.allDone, "6 of 6 is all done");

// 11. The demo's source files all exist.
["index.html", "style.css", "data.js", "logic.js", "app.js"].forEach(function (f) {
  ok(fs.existsSync(f), f + " exists");
});

console.log("\n" + n + " unit assertions passed.");
