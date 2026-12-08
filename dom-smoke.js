// RailPak DOM smoke test — run with: node dom-smoke.js
// Executes data.js + logic.js + app.js in a tiny fake DOM (vm sandbox)
// and asserts the page renders the canonical figures.
// The delay checker is seeded with Green Line 5UP at 4h 30m late —
// arrival 19:05, leave home at 01:00 instead of 20:30.
var fs = require("fs");
var vm = require("vm");
var assert = require("assert");

function FakeEl(tag) {
  this.tagName = (tag || "div").toUpperCase();
  this.children = [];
  this._html = "";
  this.textContent = "";
  this.value = "";
  this.checked = false;
  this.disabled = false;
  this.className = "";
  this.style = {};
  this.listeners = {};
  this.attributes = {};
  this.type = "";
}
FakeEl.prototype.addEventListener = function (ev, fn) {
  (this.listeners[ev] = this.listeners[ev] || []).push(fn);
};
FakeEl.prototype.appendChild = function (child) { this.children.push(child); return child; };
FakeEl.prototype.setAttribute = function (k, v) { this.attributes[k] = v; };
FakeEl.prototype.getAttribute = function (k) { return this.attributes[k]; };
Object.defineProperty(FakeEl.prototype, "innerHTML", {
  get: function () { return this._html; },
  set: function (v) { this._html = String(v); this.children = []; }
});

var byId = {};
function el(id) {
  if (!byId[id]) byId[id] = new FakeEl("div");
  return byId[id];
}
var documentStub = {
  getElementById: el,
  createElement: function (tag) { return new FakeEl(tag); }
};
var store = {};
var localStorageStub = {
  getItem: function (k) { return store[k] || null; },
  setItem: function (k, v) { store[k] = String(v); }
};
function fire(id, ev, arg) {
  (byId[id].listeners[ev] || []).forEach(function (fn) { fn(arg || {}); });
}
function fireEl(node, ev, arg) {
  (node.listeners[ev] || []).forEach(function (fn) { fn(arg || {}); });
}

var sandbox = { document: documentStub, localStorage: localStorageStub, console: console,
  Date: Date, Math: Math, setInterval: function () { return 0; }, clearInterval: function () {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
// Pre-seed the fake DOM with the defaults index.html declares in markup
// (the fake DOM does not parse value/selected/checked attributes).
el("delay-train").value = "greenline";
el("delay-hours").value = "4.5";
el("delay-date").value = "2026-12-08";
el("fare-route").value = "khi-lhr";
el("fare-class").value = "economy";
el("fare-adults").value = "2";
el("fare-children").value = "2";
["data.js", "logic.js", "app.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f });
});

var n = 0;
function eq(a, b, msg) { assert.strictEqual(a, b, msg); n++; }
function ok(v, msg) { assert.ok(v, msg); n++; }

// 1. Delay checker is active on load; Green Line 4h 30m late
//    arrives 19:05, leave home at 01:00 instead of 20:30.
eq(el("section-delay").style.display, "block", "delay section shows on load");
eq(el("delay-train").children.length, 6, "the train select renders 6 trains");
ok(el("delay-result").innerHTML.indexOf("DELAYED 4H 30M") !== -1, "Green Line 4h 30m late is DELAYED 4H 30M");
ok(el("delay-result").innerHTML.indexOf("19:05") !== -1, "the new arrival is 19:05");
ok(el("delay-result").innerHTML.indexOf("01:00") !== -1, "leave home at 01:00");
ok(el("delay-result").innerHTML.indexOf("20:30") !== -1, "usual leave-home is 20:30");
ok(el("delay-summary").textContent.indexOf("6h 45m") !== -1, "the summary names Karachi Express 6h 45m late");
eq(el("delay-hours-label").textContent, "4h 30m late", "the delay label is 4h 30m late");
eq(el("trains-list").children.length, 6, "the trains list renders 6 trains");
ok(el("trains-list").children[0].innerHTML.indexOf("Khyber Mail") !== -1, "train 1 is Khyber Mail");
ok(el("trains-list").children[0].innerHTML.indexOf("Rs 3,750") !== -1, "Khyber Mail economy is Rs 3,750");
ok(el("trains-list").children[1].innerHTML.indexOf("Green Line") !== -1, "train 2 is Green Line");
ok(el("trains-list").children[1].innerHTML.indexOf("Rs 5,600") !== -1, "Green Line economy is Rs 5,600");
ok(el("trains-list").children[5].innerHTML.indexOf("Karakoram") !== -1, "train 6 is Karakoram");
ok(el("trains-list").children[5].innerHTML.indexOf("Faisalabad") !== -1, "Karakoram runs via Faisalabad");
// No delay: on time, leave home at 20:30.
el("delay-hours").value = "0";
fire("delay-hours", "input");
ok(el("delay-result").innerHTML.indexOf("ON TIME") !== -1, "0h delay is ON TIME");
ok(el("delay-result").innerHTML.indexOf("14:35") !== -1, "on time arrival is 14:35");
ok(el("delay-result").innerHTML.indexOf("20:30") !== -1, "on time leave-home is 20:30");
// Khyber Mail 6h 45m late: arrives 03:15, leave home 03:30.
el("delay-train").value = "khyber";
fire("delay-train", "change");
el("delay-hours").value = "6.75";
fire("delay-hours", "input");
ok(el("delay-result").innerHTML.indexOf("DELAYED 6H 45M") !== -1, "Khyber Mail 6h 45m late is DELAYED 6H 45M");
ok(el("delay-result").innerHTML.indexOf("03:15") !== -1, "Khyber Mail 6h 45m late arrives 03:15");
ok(el("delay-result").innerHTML.indexOf("03:30") !== -1, "Khyber Mail 6h 45m late: leave home at 03:30");
// Back to the canonical Green Line 4h 30m.
el("delay-train").value = "greenline";
fire("delay-train", "change");
el("delay-hours").value = "4.5";
fire("delay-hours", "input");
ok(el("delay-result").innerHTML.indexOf("19:05") !== -1, "back to Green Line 4h 30m late arrives 19:05");

// 2. Fare compare: family of 4, economy, Karachi-Lahore.
//    Khyber Mail Rs 11,250 cheapest; Green Line Rs 16,800,
//    Rs 5,550 more, 5h 40m faster.
fire("tab-fare", "click");
eq(el("section-fare").style.display, "block", "fare section shows on tab click");
eq(el("section-delay").style.display, "none", "delay section hides on tab click");
eq(el("fare-result").children.length, 6, "the fare compare renders 6 trains");
ok(el("fare-result").children[0].innerHTML.indexOf("Khyber Mail") !== -1, "fare row 1 is Khyber Mail");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 11,250") !== -1, "Khyber Mail family fare is Rs 11,250");
ok(el("fare-result").children[0].innerHTML.indexOf("cheapest") !== -1, "Khyber Mail is the cheapest");
ok(el("fare-result").children[1].innerHTML.indexOf("Green Line") !== -1, "fare row 2 is Green Line");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 16,800") !== -1, "Green Line family fare is Rs 16,800");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 5,550 more") !== -1, "Green Line is Rs 5,550 more");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 1,875") !== -1, "Khyber Mail child fare is Rs 1,875");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 2,800") !== -1, "Green Line child fare is Rs 2,800");
ok(el("fare-result").children[2].innerHTML.indexOf("Rs 14,700") !== -1, "Tezgam family fare is Rs 14,700");
ok(el("fare-result").children[5].innerHTML.indexOf("Rs 16,200") !== -1, "Karakoram family fare is Rs 16,200");
ok(el("fare-summary").textContent.indexOf("Rs 11,250") !== -1, "the fare summary names Rs 11,250");
ok(el("fare-summary").textContent.indexOf("Nov 2026") !== -1, "the fare summary names Nov 2026");
// 4 adults, no children: Khyber Rs 15,000, Green Line Rs 22,400.
el("fare-adults").value = "4";
el("fare-children").value = "0";
fire("fare-adults", "input");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 15,000") !== -1, "4 adults Khyber Mail is Rs 15,000");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 22,400") !== -1, "4 adults Green Line is Rs 22,400");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 7,400 more") !== -1, "4 adults Green Line is Rs 7,400 more");
// Tezgam AC Sleeper, 4 adults: Rs 59,400.
el("fare-class").value = "ac-sleeper";
fire("fare-class", "change");
eq(el("fare-result").children.length, 3, "only 3 trains have AC Sleeper");
ok(el("fare-result").children[1].innerHTML.indexOf("Rs 59,400") !== -1, "Tezgam AC Sleeper 4 adults is Rs 59,400");
// Lahore-Rawalpindi, economy, family of 4: Rs 3,750.
el("fare-route").value = "lhr-rwp";
fire("fare-route", "change");
el("fare-class").value = "economy";
fire("fare-class", "change");
el("fare-adults").value = "2";
el("fare-children").value = "2";
fire("fare-adults", "input");
eq(el("fare-result").children.length, 2, "Lahore-Rawalpindi compare has 2 trains");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 3,750") !== -1, "Lahore-Rawalpindi family economy is Rs 3,750");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 625") !== -1, "Lahore-Rawalpindi child fare is Rs 625");
// Back to the canonical Karachi-Lahore family compare.
el("fare-route").value = "khi-lhr";
fire("fare-route", "change");
ok(el("fare-result").children[0].innerHTML.indexOf("Rs 11,250") !== -1, "back to Khyber Mail Rs 11,250");

// 3. My trips: 3 trips; Green Line on time, Khyber booked,
//    Awam delayed 2h 15m with leave-home 08:05.
fire("tab-trips", "click");
eq(el("section-trips").style.display, "block", "trips section shows on tab click");
eq(el("trips-list").children.length, 3, "the trips list renders 3 trips");
ok(el("trips-list").children[0].children[1].textContent.indexOf("On time") !== -1, "trip 1 is On time");
ok(el("trips-list").children[0].children[0].children[0].textContent.indexOf("Green Line") !== -1, "trip 1 is Green Line");
ok(el("trips-list").children[1].children[1].textContent.indexOf("Booked") !== -1, "trip 2 is Booked");
ok(el("trips-list").children[1].children[0].children[1].textContent.indexOf("Rs 11,250") !== -1, "trip 2 is booked at Rs 11,250");
ok(el("trips-list").children[2].children[1].textContent.indexOf("Delayed 2h 15m") !== -1, "trip 3 is Delayed 2h 15m");
ok(el("trips-list").children[2].children[0].children[2].textContent.indexOf("08:05") !== -1, "trip 3 leave-home is 08:05");
// "Check this train" on trip 3 loads Awam at 2h 15m into the checker.
var checkBtn = el("trips-list").children[2].children[0].children[3];
fireEl(checkBtn, "click");
eq(el("section-delay").style.display, "block", "checking a trip returns to the delay tab");
eq(el("delay-train").value, "awam", "checking trip 3 selects Awam Express");
eq(el("delay-hours").value, "2.25", "checking trip 3 sets 2.25 hours of delay");
ok(el("delay-result").innerHTML.indexOf("09:35") !== -1, "Awam 2h 15m late departs 09:35");
ok(el("delay-result").innerHTML.indexOf("08:05") !== -1, "Awam 2h 15m late: leave home at 08:05");

// 4. Spotter: 8 quiz statements, 8 traps, 5 facts, quiz scoring.
fire("tab-spotter", "click");
eq(el("section-spotter").style.display, "block", "spotter section shows on tab click");
eq(el("quiz-list").children.length, 8, "quiz renders 8 statements");
eq(el("flags-list").children.length, 8, "flags list renders 8 traps");
eq(el("facts-strip").children.length, 5, "facts strip renders 5 facts");
ok(el("flags-list").children[0].innerHTML.indexOf("tout") !== -1, "trap 1 names the tout");
ok(el("flags-list").children[1].innerHTML.indexOf("AC Standard") !== -1, "trap 2 names AC Standard");
ok(el("flags-list").children[2].innerHTML.indexOf("confirmed berth") !== -1, "trap 3 names the confirmed berth");
ok(el("flags-list").children[3].innerHTML.indexOf("3\u201310") !== -1, "trap 4 names children 3-10");
ok(el("flags-list").children[4].innerHTML.indexOf("morning train") !== -1, "trap 5 names the morning train");
ok(el("flags-list").children[5].innerHTML.indexOf("screenshot") !== -1, "trap 6 names the screenshot timetable");
ok(el("flags-list").children[6].innerHTML.indexOf("cancellation") !== -1, "trap 7 names the cancellation window");
ok(el("flags-list").children[7].innerHTML.indexOf("6 hours") !== -1, "trap 8 names waiting 6 hours");
ok(el("facts-strip").children[0].innerHTML.indexOf("3\u20138 hours") !== -1, "fact 1 names 3-8 hour delays");
ok(el("facts-strip").children[1].innerHTML.indexOf("16h 35m") !== -1, "fact 2 names 16h 35m");
ok(el("facts-strip").children[2].innerHTML.indexOf("6h 45m") !== -1, "fact 3 names 6h 45m");
ok(el("facts-strip").children[3].innerHTML.indexOf("11,250") !== -1, "fact 4 names Rs 11,250");
ok(el("facts-strip").children[4].innerHTML.indexOf("117") !== -1, "fact 5 names helpline 117");
// children of each question: [text, True button, False button, reason]
function answerQuiz(i, choice) {
  var q = el("quiz-list").children[i];
  fireEl(q.children[choice === "true" ? 1 : 2], "click");
}
answerQuiz(0, "false"); answerQuiz(1, "false"); answerQuiz(2, "false");
answerQuiz(3, "false"); answerQuiz(4, "false"); answerQuiz(5, "false");
answerQuiz(6, "false"); answerQuiz(7, "true");
fire("quiz-btn", "click");
ok(el("quiz-result").innerHTML.indexOf("8 OF 8 RIGHT") !== -1, "all eight quiz answers right scores 8 of 8");
ok((store["railpak-quiz"] || "").indexOf("tout-extra") !== -1, "quiz answers persist in localStorage");

// 5. Before-you-travel checklist: 6 checks, localStorage ticks.
eq(el("checklist-list").children.length, 6, "checklist renders 6 checks");
ok(el("checklist-list").children[0].children[1].textContent.indexOf("live delay") !== -1, "check 1 is the live delay");
ok(el("checklist-list").children[1].children[1].textContent.indexOf("10am") !== -1, "check 2 is travelling 10am-6pm");
ok(el("checklist-list").children[2].children[1].textContent.indexOf("Rabta") !== -1, "check 3 is booking on Rabta");
ok(el("checklist-list").children[3].children[1].textContent.indexOf("Half fare") !== -1, "check 4 is the half fare");
ok(el("checklist-list").children[4].children[1].textContent.indexOf("charger") !== -1, "check 5 is packing a charger");
ok(el("checklist-list").children[5].children[1].textContent.indexOf("platform") !== -1, "check 6 is confirming the platform");
ok(el("checklist-progress").textContent.indexOf("0 of 6 checked") !== -1, "the checklist starts at 0 of 6 checked");
// Tick two, then all six.
function tickCheck(i) {
  var item = el("checklist-list").children[i];
  item.children[0].checked = true;
  fireEl(item.children[0], "change");
}
tickCheck(0); tickCheck(1);
ok(el("checklist-progress").textContent.indexOf("2 of 6 checked") !== -1, "two checks ticked is 2 of 6 checked");
ok((store["railpak-checklist"] || "").indexOf("check-delay") !== -1, "checklist ticks persist in localStorage");
tickCheck(2); tickCheck(3); tickCheck(4); tickCheck(5);
ok(el("checklist-progress").textContent.indexOf("6 of 6 checked") !== -1, "six checks ticked is 6 of 6 checked");
ok(el("checklist-progress").textContent.indexOf("all six checks done") !== -1, "all six checks done shows the travel line");

// 6. Reset restores the canonical defaults.
fire("reset-demo", "click");
eq(el("section-delay").style.display, "block", "reset returns to the delay tab");
ok(el("delay-result").innerHTML.indexOf("DELAYED 4H 30M") !== -1, "reset restores DELAYED 4H 30M");
eq(el("delay-train").value, "greenline", "reset restores Green Line");
eq(el("delay-hours").value, "4.5", "reset restores 4.5 hours of delay");
ok(el("delay-result").innerHTML.indexOf("19:05") !== -1, "reset restores arrival 19:05");
ok(el("checklist-progress").textContent.indexOf("0 of 6 checked") !== -1, "reset restores 0 of 6 checked");

console.log("\n" + n + " DOM assertions passed.");
