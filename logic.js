// RailPak — pure logic, no DOM here, so it can be unit-tested in Node.
(function (root) {
  // ---- Formatting ----
  function formatRs(n) {
    // Pakistani grouping: Rs 2,262, Rs 18,411, Rs 45,00,000.
    return "Rs " + Number(n).toLocaleString("en-IN");
  }
  function formatRsDec(n, dp) {
    // For per-class fares with decimals (none in this project,
    // but kept for parity): Rs 138.85, Rs 3,271.33.
    var d = dp === undefined ? 2 : dp;
    return "Rs " + Number(n).toLocaleString("en-IN",
      { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  // ---- Clock helpers ----
  // Times are "HH:MM" on a 24-hour clock. addMin can cross
  // midnight and reports whether the result is the next day.
  function timeToMin(t) {
    if (typeof t !== "string") return NaN;
    var parts = t.split(":");
    if (parts.length !== 2) return NaN;
    var h = Number(parts[0]), m = Number(parts[1]);
    if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return NaN;
    return h * 60 + m;
  }
  function minToTime(total) {
    var m = ((total % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60;
    return (h < 10 ? "0" + h : "" + h) + ":" + (mm < 10 ? "0" + mm : "" + mm);
  }
  function addMin(t, mins) {
    var base = timeToMin(t);
    if (isNaN(base) || isNaN(Number(mins))) return null;
    var total = base + Number(mins);
    return { time: minToTime(total),
             nextDay: total >= 1440,
             dayOffset: Math.floor(total / 1440) };
  }
  function formatDelay(mins) {
    var m = Math.round(Number(mins));
    if (isNaN(m) || m < 0) return null;
    var h = Math.floor(m / 60), r = m % 60;
    if (h === 0) return m + "m";
    return r === 0 ? h + "h" : h + "h " + r + "m";
  }

  // ---- Delay checker ----
  // A train delayed by `delayMin` minutes arrives later by
  // the same amount, and the traveller leaves home later by
  // the same amount — leave-home is 90 minutes before
  // departure, so the new leave-home is dep + delay - 90.
  //   Canonical: Green Line 5UP, dep 22:00, arr 14:35 next
  //   day (16h35m). A 4h 30m fog delay (270 min) makes the
  //   arrival 19:05 and the leave-home 01:00 instead of
  //   20:30 — 4h 30m saved at home, not on the platform.
  //   Jan 2026: Karachi Express 6h 45m late (405 min) — a
  //   17:30 departure effectively left at 00:15.
  var LEAVE_EARLY_MIN = 90;
  function delayCheck(train, delayMin) {
    if (!train || isNaN(Number(delayMin)) || Number(delayMin) < 0) return null;
    var d = Math.round(Number(delayMin));
    var arr = addMin(train.arr, d);
    var dep = addMin(train.dep, d);
    var leave = addMin(train.dep, d - LEAVE_EARLY_MIN);
    var leaveUsual = addMin(train.dep, -LEAVE_EARLY_MIN);
    if (!arr || !dep || !leave || !leaveUsual) return null;
    var onTime = d === 0;
    return { train: train, delayMin: d,
             scheduledDep: train.dep, scheduledArr: train.arr,
             expectedDep: dep.time, expectedDepNextDay: dep.nextDay,
             expectedArr: arr.time,
             // The arrival was already the next day (arrNextDay);
             // the delay can only push it a day further.
             expectedArrNextDay: train.arrNextDay || arr.nextDay,
             leaveHomeUsual: leaveUsual.time,
             leaveHome: leave.time, leaveHomeNextDay: leave.nextDay,
             savedMin: d,
             verdict: onTime ? "ON TIME" : "DELAYED " + formatDelay(d).toUpperCase(),
             text: onTime
               ? train.name + " " + train.number + " is on time — departs " +
                 train.dep + ", arrives " + train.arr + " next day. Leave home at " +
                 leaveUsual.time + "."
               : train.name + " " + train.number + " is " + formatDelay(d) +
                 " late — departs " + dep.time + (dep.nextDay ? " next day" : "") +
                 ", arrives " + arr.time + " (was " + train.arr + "). Leave home at " +
                 leave.time + (leave.nextDay ? " (next day)" : "") + " instead of " +
                 leaveUsual.time + " — " + formatDelay(d) + " saved at home." };
  }

  // ---- Fare compare ----
  // Children aged 3-10 travel at half fare: a child pays
  // exactly half the adult fare for the same class.
  //   Canonical: Khyber Mail economy, 2 adults + 2 children
  //   (ages 5 and 8): 2x3,750 + 2x1,875 = Rs 11,250.
  //   Green Line economy, same party: 2x5,600 + 2x2,800 =
  //   Rs 16,800 — Rs 5,550 more but 5h 40m faster.
  //   4 adults: Khyber Mail Rs 15,000 vs Green Line
  //   Rs 22,400 (Rs 7,400 more). Tezgam AC Sleeper, 4
  //   adults: 4x14,850 = Rs 59,400.
  function childFare(price) {
    var p = Number(price);
    if (isNaN(p) || p < 0) return null;
    return Math.round(p / 2);
  }
  function fareTotal(price, adults, children) {
    var p = Number(price), a = Number(adults), c = Number(children);
    if (isNaN(p) || isNaN(a) || isNaN(c) || p < 0 || a < 0 || c < 0) return null;
    return Math.round(a * p + c * p / 2);
  }
  function classPrice(train, classId, routeFares) {
    if (!train) return null;
    if (routeFares && routeFares[train.id] &&
        routeFares[train.id][classId] !== undefined) {
      return routeFares[train.id][classId];
    }
    for (var i = 0; i < (train.classes || []).length; i++) {
      if (train.classes[i].id === classId) return train.classes[i].price;
    }
    return null;
  }
  function compareFares(trains, classId, adults, children, routeFares) {
    var a = Number(adults), c = Number(children);
    if (!trains || isNaN(a) || isNaN(c) || a < 0 || c < 0) return null;
    var rows = [];
    trains.forEach(function (t) {
      var price = classPrice(t, classId, routeFares);
      if (price === null) return;
      var total = fareTotal(price, a, c);
      rows.push({ train: t, classId: classId, price: price,
                  adults: a, children: c, total: total,
                  durationMin: t.durationMin, duration: t.duration });
    });
    if (!rows.length) return null;
    var cheapest = rows[0], fastest = rows[0];
    rows.forEach(function (r) {
      if (r.total < cheapest.total) cheapest = r;
      if (r.durationMin < fastest.durationMin) fastest = r;
    });
    var slowest = rows[0];
    rows.forEach(function (r) {
      if (r.durationMin > slowest.durationMin) slowest = r;
    });
    rows.forEach(function (r) {
      r.moreThanCheapest = r.total - cheapest.total;
      r.fasterThanSlowestMin = slowest.durationMin - r.durationMin;
      r.isCheapest = r === cheapest;
      r.isFastest = r === fastest;
    });
    return { rows: rows, cheapest: cheapest, fastest: fastest,
             slowest: slowest,
             text: cheapest.train.name + " " + cheapest.train.number +
               " is the cheapest at " + formatRs(cheapest.total) +
               " for " + a + " adult" + (a === 1 ? "" : "s") +
               " and " + c + " child" + (c === 1 ? "" : "ren") +
               " in " + classId + ". " + fastest.train.name +
               " is the fastest at " + fastest.duration + "." };
  }

  // ---- My trips ----
  // A saved trip's display status: on time, booked, or
  // delayed with its new leave-home time (dep + delay - 90).
  function tripStatus(trip, train) {
    if (!trip || !train) return null;
    if (trip.status === "on-time") {
      return { label: "On time", delayMin: 0,
               text: train.name + " " + train.number + " is on time — departs " +
                 train.dep + ", arrives " + train.arr + " next day." };
    }
    if (trip.status === "booked") {
      return { label: "Booked", delayMin: 0,
               text: train.name + " " + train.number + " is booked — " +
                 formatRs(trip.total || 0) + " for " + (trip.adults || 0) +
                 " adults and " + (trip.children || 0) + " children. Departs " +
                 train.dep + ", arrives " + train.arr + " next day." };
    }
    if (trip.status === "delayed") {
      var d = trip.delayMin || 0;
      var dep = addMin(train.dep, d);
      var leave = addMin(train.dep, d - LEAVE_EARLY_MIN);
      var leaveUsual = addMin(train.dep, -LEAVE_EARLY_MIN);
      return { label: "Delayed " + formatDelay(d), delayMin: d,
               expectedDep: dep ? dep.time : null,
               leaveHome: leave ? leave.time : null,
               leaveHomeUsual: leaveUsual ? leaveUsual.time : null,
               text: train.name + " " + train.number + " is delayed " +
                 formatDelay(d) + " — departs " + (dep ? dep.time : "?") +
                 " (was " + train.dep + "). Leave home at " +
                 (leave ? leave.time : "?") + ", not " +
                 (leaveUsual ? leaveUsual.time : "?") + "." };
    }
    return null;
  }

  // ---- Spotter quiz ----
  function quizScore(quiz, answers) {
    var correct = 0, answered = 0;
    quiz.forEach(function (q) {
      var a = answers[q.id];
      if (a === "true" || a === "false") {
        answered++;
        if (a === q.answer) correct++;
      }
    });
    return { correct: correct, answered: answered, total: quiz.length,
             text: correct + " of " + quiz.length + " right",
             allRight: correct === quiz.length && answered === quiz.length };
  }

  // ---- Before-you-travel checklist ----
  function checklistProgress(steps, checked) {
    var done = 0;
    (steps || []).forEach(function (s) { if (checked && checked[s.id]) done++; });
    return { done: done, total: (steps || []).length,
             text: done + " of " + (steps || []).length + " checked",
             allDone: done === (steps || []).length && (steps || []).length > 0 };
  }

  var api = { formatRs: formatRs,
              formatRsDec: formatRsDec,
              timeToMin: timeToMin,
              minToTime: minToTime,
              addMin: addMin,
              formatDelay: formatDelay,
              delayCheck: delayCheck,
              childFare: childFare,
              fareTotal: fareTotal,
              classPrice: classPrice,
              compareFares: compareFares,
              tripStatus: tripStatus,
              quizScore: quizScore,
              checklistProgress: checklistProgress };
  if (typeof module !== "undefined") { module.exports = api; }
  else { root.RailPakLogic = api; }
})(typeof window !== "undefined" ? window : globalThis);
