// RailPak — page wiring. All rules live in logic.js; this file only renders.
// "Today" is pinned to 2026-12-08 so the sample figures (Green Line
// 4h 30m late, arrival 19:05, leave home 01:00, family fare
// Rs 11,250) stay stable no matter when you open it. Fares are
// checked Nov 2026; fog facts are Jan / Dec 2026.
(function () {
  var L = window.RailPakLogic;
  var TODAY = "2026-12-08";
  var TODAY_LABEL = "8 Dec 2026";
  var STORE_QUIZ = "railpak-quiz";
  var STORE_CHECKLIST = "railpak-checklist";

  function el(id) { return document.getElementById(id); }

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  var quizAnswers = loadJSON(STORE_QUIZ, {});
  var checklistChecked = loadJSON(STORE_CHECKLIST, {});
  var currentRoute = "khi-lhr";
  var currentClass = "economy";

  function trainById(id) {
    for (var i = 0; i < TRAINS.length; i++) {
      if (TRAINS[i].id === id) return TRAINS[i];
    }
    return null;
  }
  function routeById(id) {
    for (var i = 0; i < ROUTES.length; i++) {
      if (ROUTES[i].id === id) return ROUTES[i];
    }
    return null;
  }
  function className(id) {
    for (var i = 0; i < CLASSES.length; i++) {
      if (CLASSES[i].id === id) return CLASSES[i].name;
    }
    return id;
  }

  // ---- Tabs ----
  var TABS = ["delay", "fare", "trips", "spotter"];
  function showTab(name) {
    TABS.forEach(function (t) {
      el("section-" + t).style.display = (t === name) ? "block" : "none";
      el("tab-" + t).className = "tab-btn" + (t === name ? " active" : "");
    });
  }
  TABS.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () { showTab(t); });
  });
  showTab("delay");

  // ---- Delay checker ----
  function renderTrainOptions() {
    var sel = el("delay-train");
    sel.innerHTML = "";
    TRAINS.forEach(function (tr) {
      var opt = document.createElement("option");
      opt.value = tr.id;
      opt.textContent = tr.name + " " + tr.number + " — " + tr.dep + " to " +
        tr.arr + (tr.arrNextDay ? " next day" : "") + " (" + tr.duration + ")";
      sel.appendChild(opt);
    });
    sel.value = "greenline";
  }
  renderTrainOptions();
  function renderDelay() {
    var train = trainById(el("delay-train").value) || TRAINS[1];
    var hours = Number(el("delay-hours").value);
    var delayMin = Math.round(hours * 60);
    el("delay-hours-label").textContent = L.formatDelay(delayMin) + " late";
    var res = L.delayCheck(train, delayMin);
    var box = el("delay-result");
    if (!res) {
      box.innerHTML = '<div class="alert warn"><strong>CHECK THE DELAY</strong>' +
        "<p>The delay needs to be 0 hours or more.</p></div>";
      el("delay-summary").textContent = "";
      return;
    }
    var alertClass = res.delayMin === 0 ? "ok" : (res.delayMin <= 120 ? "warn" : "risk");
    box.innerHTML = '<div class="alert ' + alertClass + '"><strong>' + res.verdict +
      " \u2014 " + (res.delayMin === 0 ? "ARRIVES " + res.expectedArr + " NEXT DAY"
        : "NEW ARRIVAL " + res.expectedArr) + "</strong><p>" +
      res.text + "</p></div>";
    el("delay-summary").textContent = "December fog season: average delays " +
      "3\u20138 hours (trackmytrain.com.pk). Jan 2026: Karachi Express 6h 45m late, " +
      "Karakoram 3h late. Fog lifts by late morning \u2014 travel 10am\u20136pm. " +
      "Helpline 117 \u00b7 e-ticketing: Rabta app.";
  }
  function renderTrains() {
    var box = el("trains-list");
    box.innerHTML = "";
    TRAINS.forEach(function (tr) {
      var div = document.createElement("div");
      div.className = "bundle";
      var fareBits = tr.classes.map(function (c) {
        return c.name + " " + L.formatRs(c.price);
      }).join(" \u00b7 ");
      div.innerHTML = "<div><h3>" + tr.name + " " + tr.number + " \u2014 " +
        tr.dep + " to " + tr.arr + (tr.arrNextDay ? " next day" : "") + "</h3><p>" +
        tr.duration + " \u00b7 " + fareBits + ".</p>" +
        (tr.note ? "<p>" + tr.note + ".</p>" : "") + "</div>" +
        '<div class="recv">' + tr.dep +
        "<span>departs \u00b7 " + tr.duration + "</span></div>";
      box.appendChild(div);
    });
  }
  renderTrains();
  renderDelay();
  el("delay-btn").addEventListener("click", renderDelay);
  el("delay-hours").addEventListener("input", renderDelay);
  el("delay-train").addEventListener("change", renderDelay);
  el("delay-date").addEventListener("change", renderDelay);

  // ---- Fare compare ----
  function renderFareOptions() {
    var rs = el("fare-route");
    rs.innerHTML = "";
    ROUTES.forEach(function (r) {
      var opt = document.createElement("option");
      opt.value = r.id;
      opt.textContent = r.name + " \u2014 " + r.distance;
      rs.appendChild(opt);
    });
    rs.value = currentRoute;
    var cs = el("fare-class");
    cs.innerHTML = "";
    CLASSES.forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      cs.appendChild(opt);
    });
    cs.value = currentClass;
  }
  renderFareOptions();
  function renderFare() {
    var route = routeById(el("fare-route").value) || ROUTES[0];
    var classId = el("fare-class").value;
    var adults = Number(el("fare-adults").value);
    var children = Number(el("fare-children").value);
    if (isNaN(adults) || adults < 0) adults = 0;
    if (isNaN(children) || children < 0) children = 0;
    var trains = route.trainIds.map(function (id) { return trainById(id); });
    var routeFares = route.id === "lhr-rwp" ? LHR_RWP_FARES : null;
    var cmp = L.compareFares(trains, classId, adults, children, routeFares);
    var box = el("fare-result");
    if (!cmp) {
      box.innerHTML = '<div class="alert warn"><strong>NO FARE FOR THIS CLASS</strong>' +
        "<p>Not every train runs this class on this route — try Economy or AC Standard.</p></div>";
      el("fare-summary").textContent = "";
      return;
    }
    box.innerHTML = "";
    cmp.rows.forEach(function (r) {
      var div = document.createElement("div");
      div.className = "bundle" + (r.isCheapest ? " best" : "");
      var note = (r.isCheapest ? "cheapest" : L.formatRs(r.moreThanCheapest) + " more") +
        " \u00b7 " + r.duration +
        (r.isFastest ? " \u00b7 fastest" : "") +
        (r.fasterThanSlowestMin > 0 ? " \u00b7 " + L.formatDelay(r.fasterThanSlowestMin) + " faster than the slowest" : "");
      div.innerHTML = "<div><h3>" + r.train.name + " " + r.train.number + "</h3><p>" +
        className(classId) + " " + L.formatRs(r.price) + " per adult \u00b7 " +
        L.formatRs(L.childFare(r.price)) + " per child (half fare).</p><p>" +
        note + ".</p></div>" +
        '<div class="recv">' + L.formatRs(r.total) +
        "<span>" + (r.isCheapest ? "cheapest" : "for the party") + "</span></div>";
      box.appendChild(div);
    });
    el("fare-summary").textContent = cmp.text + " Children aged 3\u201310 travel at " +
      "half fare. Fares checked Nov 2026 \u2014 confirm on Rabta before booking.";
  }
  renderFare();
  el("fare-btn").addEventListener("click", renderFare);
  el("fare-route").addEventListener("change", renderFare);
  el("fare-class").addEventListener("change", renderFare);
  el("fare-adults").addEventListener("input", renderFare);
  el("fare-children").addEventListener("input", renderFare);

  // ---- My trips ----
  function renderTrips() {
    var box = el("trips-list");
    box.innerHTML = "";
    MY_TRIPS.forEach(function (trip) {
      var train = trainById(trip.trainId);
      var st = L.tripStatus(trip, train);
      var div = document.createElement("div");
      var cls = trip.status === "delayed" ? "bundle" :
        (trip.status === "booked" ? "bundle best" : "bundle");
      div.className = cls;
      var h = document.createElement("h3");
      var inner = document.createElement("div");
      h.textContent = train.name + " " + train.number + " \u00b7 " + trip.dateLabel;
      var p1 = document.createElement("p");
      p1.textContent = trip.label + " \u2014 " + st.text;
      var p2 = document.createElement("p");
      p2.textContent = trip.note;
      inner.appendChild(h);
      inner.appendChild(p1);
      inner.appendChild(p2);
      var btn = document.createElement("button");
      btn.className = "save-btn";
      btn.textContent = "Check this train";
      btn.addEventListener("click", function () {
        el("delay-train").value = trip.trainId;
        el("delay-hours").value = String((trip.delayMin || 0) / 60);
        el("delay-date").value = trip.date;
        showTab("delay");
        renderDelay();
      });
      inner.appendChild(btn);
      var recv = document.createElement("div");
      recv.className = "recv";
      recv.textContent = st.label;
      var span = document.createElement("span");
      span.textContent = train.from + " \u2192 " + train.to;
      recv.appendChild(span);
      div.appendChild(inner);
      div.appendChild(recv);
      box.appendChild(div);
    });
    el("trips-note").textContent = "Karachi\u2013Lahore is 1,228 km with about " +
      "8 million passengers a year. Lahore\u2013Rawalpindi is 375 km, 4\u20135h. " +
      "Sample trips only \u2014 check the live delay on Rabta before you travel.";
  }
  renderTrips();

  // ---- Before-you-travel checklist (localStorage) ----
  function renderChecklist() {
    var box = el("checklist-list");
    box.innerHTML = "";
    CHECKLIST.forEach(function (s) {
      var div = document.createElement("div");
      div.className = "checklist-item" + (checklistChecked[s.id] ? " done" : "");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!checklistChecked[s.id];
      input.addEventListener("change", function () {
        checklistChecked[s.id] = input.checked;
        saveJSON(STORE_CHECKLIST, checklistChecked);
        renderChecklist();
      });
      var label = document.createElement("label");
      label.textContent = s.text + " — " + s.note;
      div.appendChild(input);
      div.appendChild(label);
      box.appendChild(div);
    });
    var prog = L.checklistProgress(CHECKLIST, checklistChecked);
    el("checklist-progress").textContent = prog.text +
      (prog.allDone
        ? " — all six checks done. Check the delay, travel 10am\u20136pm, book on Rabta and keep your PNR, claim the half fare, pack for the delay, and confirm the platform."
        : " — tick each check off before you travel. Checking the live delay comes first.");
  }
  renderChecklist();

  // ---- Spotter quiz ----
  function renderQuiz() {
    var box = el("quiz-list");
    box.innerHTML = "";
    QUIZ.forEach(function (q) {
      var div = document.createElement("div");
      div.className = "spotter-q";
      var p = document.createElement("p");
      p.textContent = q.text;
      div.appendChild(p);
      ["true", "false"].forEach(function (choice) {
        var btn = document.createElement("button");
        btn.className = "flag-btn" + (quizAnswers[q.id] === choice ? " chosen" : "");
        btn.textContent = choice === "true" ? "True" : "False";
        btn.addEventListener("click", function () {
          quizAnswers[q.id] = choice;
          saveJSON(STORE_QUIZ, quizAnswers);
          renderQuiz();
        });
        div.appendChild(btn);
      });
      var why = document.createElement("p");
      why.className = "hint";
      why.textContent = quizAnswers[q.id]
        ? (quizAnswers[q.id] === q.answer ? "\u2713 Right. " : "\u2717 Not quite. ") + q.why
        : "Tap True or False to see why.";
      div.appendChild(why);
      box.appendChild(div);
    });
  }
  renderQuiz();
  el("quiz-btn").addEventListener("click", function () {
    var score = L.quizScore(QUIZ, quizAnswers);
    el("quiz-result").innerHTML = '<div class="alert ' + (score.allRight ? "ok" : "warn") +
      '"><strong>' + score.text.toUpperCase() + "</strong><p>" +
      (score.allRight
        ? "All eight right \u2014 you know the traps before you buy a ticket wrong. The traps are: the tout charging extra, the economy ticket sold as AC Standard, the \u201cconfirmed berth\u201d with no PNR, the full fare for a child, the morning train in fog, the screenshot timetable, the unknown refund window, and the 6-hour wait with no food or charger. The real fact is the Green Line: Karachi 22:00 to Lahore 14:35 next day, 16h 35m."
        : "You answered " + score.answered + " of " + score.total +
          ". Read the reason under each statement, then try again \u2014 one missed trap can cost you the whole fare on a ticket that was never booked.") +
      "</p></div>";
  });

  // ---- All 8 traps + facts strip ----
  function renderFlags() {
    var box = el("flags-list");
    box.innerHTML = "";
    RED_FLAGS.forEach(function (flag, i) {
      var div = document.createElement("div");
      div.className = "bundle";
      div.innerHTML = "<div><h3>" + (i + 1) + ". " + flag.title + "</h3><p>" +
        flag.detail + "</p></div>" +
        '<div class="recv"><span class="badge-risk">TRAP</span></div>';
      box.appendChild(div);
    });
    var facts = el("facts-strip");
    facts.innerHTML = "";
    FACTS.forEach(function (f) {
      var div = document.createElement("div");
      div.className = "bundle";
      div.innerHTML = "<div><h3>" + f + "</h3></div>" +
        '<div class="recv"><span class="badge-ok">\u2713 KNOW THIS</span></div>';
      facts.appendChild(div);
    });
  }
  renderFlags();

  el("reset-demo").addEventListener("click", function () {
    quizAnswers = {};
    checklistChecked = {};
    saveJSON(STORE_QUIZ, quizAnswers);
    saveJSON(STORE_CHECKLIST, checklistChecked);
    el("delay-train").value = "greenline";
    el("delay-hours").value = "4.5";
    el("delay-date").value = "2026-12-08";
    el("fare-route").value = "khi-lhr";
    el("fare-class").value = "economy";
    el("fare-adults").value = "2";
    el("fare-children").value = "2";
    el("quiz-result").innerHTML = "";
    showTab("delay");
    renderDelay();
    renderFare();
    renderQuiz();
    renderChecklist();
  });
})();
