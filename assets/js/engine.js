/* VNU Tests Practice – engine (pure logic, no DOM).
   Works in the browser (window.VNU) and in Node (module.exports) so the
   same scoring code is used by the app and by the automated tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VNU = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var exams = [];

  var PASS = { overall: 6.0, minSkill: 2.0 };
  var SECTIONS = ["reading", "listening", "writing", "speaking"];
  var OBJECTIVE = ["reading", "listening"];
  var LABELS = {
    reading: "Đọc",
    listening: "Nghe",
    writing: "Viết",
    speaking: "Nói"
  };

  function define(exam) {
    exams.push(exam);
    return exam;
  }

  function getExam(id) {
    for (var i = 0; i < exams.length; i++) {
      if (exams[i].id === id) return exams[i];
    }
    return null;
  }

  /* ---------- formatting ---------- */

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function fmtClock(totalSeconds) {
    var s = Math.max(0, Math.floor(totalSeconds));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    return h > 0 ? h + ":" + pad2(m) + ":" + pad2(sec) : pad2(m) + ":" + pad2(sec);
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  /* raw correct answers -> score on the 0-10 scale used by VNU Tests */
  function skillScore(correct, total) {
    if (!total) return 0;
    return round1((correct / total) * 10);
  }

  /* ---------- item access ---------- */

  function flatten(section) {
    var out = [];
    if (!section || !section.parts) return out;
    section.parts.forEach(function (part) {
      (part.items || []).forEach(function (item) {
        out.push({ part: part, item: item, n: item.n });
      });
    });
    return out;
  }

  function answerKey(sectionName, n) {
    return sectionName + ":" + n;
  }

  function countItems(exam) {
    return {
      reading: exam.sections.reading ? flatten(exam.sections.reading).length : 0,
      listening: exam.sections.listening ? flatten(exam.sections.listening).length : 0
    };
  }

  /* ---------- scoring ---------- */

  function scoreObjective(section, answers, sectionName) {
    var rows = [];
    var correct = 0;
    flatten(section).forEach(function (entry) {
      var chosen = answers[answerKey(sectionName, entry.n)];
      var ok = chosen === entry.item.key;
      if (ok) correct++;
      rows.push({
        n: entry.n,
        partId: entry.part.id,
        key: entry.item.key,
        chosen: typeof chosen === "number" ? chosen : null,
        correct: ok
      });
    });
    var byPart = (section.parts || []).map(function (part) {
      var items = part.items || [];
      var hit = items.filter(function (it) {
        return answers[answerKey(sectionName, it.n)] === it.key;
      }).length;
      return { id: part.id, title: part.title, correct: hit, total: items.length };
    });
    return {
      total: rows.length,
      correct: correct,
      score: skillScore(correct, rows.length),
      rows: rows,
      byPart: byPart
    };
  }

  function meanScore(values) {
    var list = values.filter(function (v) {
      return typeof v === "number" && !isNaN(v);
    });
    if (!list.length) return null;
    var sum = list.reduce(function (a, b) { return a + b; }, 0);
    return round1(sum / list.length);
  }

  /**
   * Compute the full result of an attempt.
   * attempt = { answers: {"reading:1": 0, ...}, self: { writing: {taskId: 7}, speaking: {criterion: 6} } }
   */
  function computeResult(exam, attempt) {
    attempt = attempt || {};
    var answers = attempt.answers || {};
    var self = attempt.self || {};

    var reading = exam.sections.reading ? scoreObjective(exam.sections.reading, answers, "reading") : null;
    var listening = exam.sections.listening ? scoreObjective(exam.sections.listening, answers, "listening") : null;

    var writing = null;
    var writingTasks = (exam.sections.writing && exam.sections.writing.tasks) || [];
    if (writingTasks.length && self.writing) {
      writing = meanScore(writingTasks.map(function (t) { return self.writing[t.id]; }));
    }

    var speaking = null;
    var criteria = (exam.sections.speaking && exam.sections.speaking.criteria) || [];
    if (criteria.length && self.speaking) {
      speaking = meanScore(criteria.map(function (c) { return self.speaking[c]; }));
    }

    var skills = {
      reading: reading,
      listening: listening,
      writing: { score: writing, total: writingTasks.length, correct: null, rows: [], byPart: [] },
      speaking: { score: speaking, total: criteria.length, correct: null, rows: [], byPart: [] }
    };

    var values = [];
    SECTIONS.forEach(function (name) {
      var s = skills[name];
      if (s && typeof s.score === "number" && !isNaN(s.score)) values.push(s.score);
    });
    var overall = values.length ? round1(values.reduce(function (a, b) { return a + b; }, 0) / values.length) : 0;

    var missing = [];
    if (reading && typeof reading.score !== "number") missing.push("reading");
    if (listening && typeof listening.score !== "number") missing.push("listening");
    if (writingTasks.length && typeof writing !== "number") missing.push("writing");
    if (criteria.length && typeof speaking !== "number") missing.push("speaking");

    var lowest = values.length ? Math.min.apply(null, values) : 0;
    var complete = missing.length === 0;
    var passed = complete && overall >= PASS.overall && lowest >= PASS.minSkill;

    return {
      skills: skills,
      overall: overall,
      complete: complete,
      missing: missing,
      lowest: lowest,
      passed: passed,
      answered: countAnswered(exam, answers)
    };
  }

  function countAnswered(exam, answers) {
    var total = 0;
    var answered = 0;
    OBJECTIVE.forEach(function (name) {
      if (!exam.sections[name]) return;
      flatten(exam.sections[name]).forEach(function (entry) {
        total++;
        if (typeof answers[answerKey(name, entry.n)] === "number") answered++;
      });
    });
    return { answered: answered, total: total };
  }

  /* ---------- validation (used by tools/validate and tests) ---------- */

  function validateExam(exam) {
    var errors = [];
    function err(msg) { errors.push(exam && exam.id ? exam.id + ": " + msg : msg); }

    if (!exam || typeof exam !== "object") return ["exam is not an object"];
    if (!exam.id) err("missing id");
    if (!exam.title) err("missing title");
    if (!exam.level) err("missing level");
    if (!exam.sections) return errors.concat([(exam.id || "?") + ": missing sections"]);

    if (!exam.sections.reading && !exam.sections.listening) err("missing reading/listening section");
    SECTIONS.forEach(function (name) {
      var sec = exam.sections[name];
      if (!sec) return;
      if (!(sec.minutes > 0)) err(name + ": minutes must be > 0");
    });

    OBJECTIVE.forEach(function (name) {
      var sec = exam.sections[name];
      if (!sec) return;
      var flat = flatten(sec);
      if (!flat.length) err(name + ": no items");
      var seen = {};
      flat.forEach(function (entry) {
        var it = entry.item;
        var tag = name + " q" + it.n;
        if (typeof it.n !== "number") err(tag + ": item has no numeric n");
        if (seen[it.n]) err(tag + ": duplicate item number");
        seen[it.n] = true;
        if (!Array.isArray(it.options) || it.options.length < 2) err(tag + ": needs >= 2 options");
        if (typeof it.key !== "number" || it.key < 0 || it.key >= (it.options || []).length) err(tag + ": key out of range");
        if (!it.explain) err(tag + ": missing explanation");
        if ((it.options || []).some(function (o) { return typeof o !== "string" || !o.trim(); })) err(tag + ": empty option");
      });
      var numbers = flat.map(function (e) { return e.n; }).sort(function (a, b) { return a - b; });
      for (var i = 0; i < numbers.length; i++) {
        if (numbers[i] !== i + 1) { err(name + ": question numbers must run 1..N (found " + numbers.join(",") + ")"); break; }
      }
      (sec.parts || []).forEach(function (part) {
        if (!part.id) err(name + ": part without id");
        if (!part.title) err(name + ": part " + part.id + " without title");
        if (name === "listening") {
          var hasPartAudio = typeof part.audio === "string" && part.audio;
          if (!hasPartAudio && !(part.items || []).some(function (it) { return it.audio; })) {
            err("listening part " + part.id + ": missing audio path");
          }
          var hasPartScript = Array.isArray(part.script) && part.script.length;
          var hasItemScripts = (part.items || []).every(function (it) {
            return Array.isArray(it.script) && it.script.length;
          });
          if (!hasPartScript && !hasItemScripts) err("listening part " + part.id + ": missing script");
        }
        if (part.kind === "cloze") {
          (part.items || []).forEach(function (it) {
            if ((part.passage || "").indexOf("[[" + it.n + "]]") === -1) {
              err("cloze passage missing placeholder [[" + it.n + "]]");
            }
          });
        }
      });
    });

    var w = exam.sections.writing;
    if (w) {
      if (!Array.isArray(w.tasks) || !w.tasks.length) err("writing: no tasks");
      (w.tasks || []).forEach(function (t) {
        if (!t.id) err("writing task without id");
        if (!t.prompt) err("writing task " + t.id + " without prompt");
        if (!(t.minWords > 0)) err("writing task " + t.id + " without minWords");
        if (!t.sample) err("writing task " + t.id + " without sample answer");
      });
    }

    var s = exam.sections.speaking;
    if (s) {
      if (!Array.isArray(s.criteria) || s.criteria.length < 2) err("speaking: needs criteria");
      if (!Array.isArray(s.parts) || !s.parts.length) err("speaking: no parts");
    }

    return errors;
  }

  function validateAll() {
    var errors = [];
    var ids = {};
    exams.forEach(function (exam) {
      if (ids[exam.id]) errors.push("duplicate exam id: " + exam.id);
      ids[exam.id] = true;
      errors = errors.concat(validateExam(exam));
    });
    return errors;
  }

  return {
    exams: exams,
    define: define,
    getExam: getExam,
    PASS: PASS,
    SECTIONS: SECTIONS,
    OBJECTIVE: OBJECTIVE,
    LABELS: LABELS,
    fmtClock: fmtClock,
    round1: round1,
    clamp: clamp,
    skillScore: skillScore,
    flatten: flatten,
    answerKey: answerKey,
    countItems: countItems,
    scoreObjective: scoreObjective,
    computeResult: computeResult,
    countAnswered: countAnswered,
    validateExam: validateExam,
    validateAll: validateAll
  };
});
