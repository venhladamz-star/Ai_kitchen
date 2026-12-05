/* VNU Tests English B1 – giao diện luyện thi.
   Không phụ thuộc thư viện ngoài; chạy trực tiếp từ file:// hoặc HTTP. */
(function () {
  "use strict";

  var VNU = window.VNU;
  var LABELS = VNU.LABELS;
  var OBJECTIVE = VNU.OBJECTIVE;
  var STORE_KEY = "vnutest.progress.v1";
  var LIB_KEY = "vnutest.library.v1";
  var PLAYS_LIMIT = 2;

  var viewEl = document.getElementById("view");
  var clockEl = document.getElementById("clock");
  var submitTop = document.getElementById("btn-submit-top");
  var toastEl = document.getElementById("toast");

  var PAPER_KEY = "vnutest.papers.v1";
  var papers = loadJSON(PAPER_KEY, {});
  var store = loadJSON(STORE_KEY, { attempts: {} });
  if (!store.attempts) store.attempts = {};
  var libStore = loadJSON(LIB_KEY, { t1: {}, t2: {} });
  if (!libStore.t1) libStore.t1 = {};
  if (!libStore.t2) libStore.t2 = {};

  var view = { name: "home", libTab: "t1", docId: null, docGroup: "all", docQuery: "", vocabQuery: "" };
  var current = null;
  var recordings = [];
  var rec = { mr: null, stream: null, chunks: [], timer: null, started: 0 };
  var saveTimer = null;
  var toastTimer = null;

  /* ---------------- storage ---------------- */

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (e) {
      toast("Không lưu được tiến độ (bộ nhớ trình duyệt đầy?).");
    }
  }

  function saveLib() {
    try {
      localStorage.setItem(LIB_KEY, JSON.stringify(libStore));
    } catch (e) { /* ignore */ }
  }

  function savePapers() {
    try {
      localStorage.setItem(PAPER_KEY, JSON.stringify(papers));
    } catch (e) { /* ignore */ }
  }

  /* ---------------- helpers ---------------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function paperHTML(text) {
    var lines = String(text || "").split(/\r?\n/);
    var out = [], buf = [];
    function flush() {
      if (buf.length) { out.push("<p>" + esc(buf.join(" ")) + "</p>"); buf = []; }
    }
    lines.forEach(function (line) {
      var s = line.trim();
      if (!s) { flush(); return; }
      if (/^(Question\s*)?\d{1,2}[.)]\s+/i.test(s)) {
        flush();
        out.push('<p class="paper-q">' + esc(s) + "</p>");
      } else if (/^(TEST|PART|PASSAGE|SECTION|TASK|WRITING PAPER|LISTENING PAPER|SPEAKING PAPER)\b/i.test(s) && s.length < 140) {
        flush();
        out.push('<h3 class="paper-h">' + esc(s) + "</h3>");
      } else if (/^[A-D][.)]\s+/i.test(s)) {
        flush();
        out.push('<p class="paper-opt">' + esc(s) + "</p>");
      } else {
        buf.push(s);
      }
    });
    flush();
    return out.join("");
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 3200);
  }

  function wordCount(text) {
    var matches = String(text || "").trim().match(/[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF’'\-]+/g);
    return matches ? matches.length : 0;
  }

  function firstSection(exam) {
    var order = ["reading", "listening", "writing", "speaking"];
    for (var i = 0; i < order.length; i++) {
      if (exam.sections[order[i]]) return order[i];
    }
    return "reading";
  }

  function sectionMinutes(exam, name) {
    var s = exam.sections[name];
    return s && s.minutes ? s.minutes : 0;
  }

  function newAttempt(exam) {
    var time = {};
    VNU.SECTIONS.forEach(function (name) {
      if (exam.sections[name]) time[name] = Math.round(sectionMinutes(exam, name) * 60);
    });
    var attempt = {
      answers: {},
      flags: {},
      writing: {},
      self: { writing: {}, speaking: {} },
      time: time,
      plays: {},
      locked: {},
      submitted: false,
      startedAt: Date.now()
    };
    var w = exam.sections.writing;
    if (w && w.tasks) {
      w.tasks.forEach(function (t) { attempt.self.writing[t.id] = 6; });
    }
    var s = exam.sections.speaking;
    if (s && s.criteria) {
      s.criteria.forEach(function (c) { attempt.self.speaking[c] = 6; });
    }
    return attempt;
  }

  function getAttempt(examId, create) {
    var exam = VNU.getExam(examId);
    if (!exam) return null;
    var a = store.attempts[examId];
    if (!a && create) {
      a = newAttempt(exam);
      store.attempts[examId] = a;
    }
    if (!a) return null;
    a.answers = a.answers || {};
    a.flags = a.flags || {};
    a.writing = a.writing || {};
    a.self = a.self || {};
    a.self.writing = a.self.writing || {};
    a.self.speaking = a.self.speaking || {};
    a.time = a.time || {};
    a.plays = a.plays || {};
    a.locked = a.locked || {};
    VNU.SECTIONS.forEach(function (name) {
      if (exam.sections[name] && typeof a.time[name] !== "number") {
        a.time[name] = Math.round(sectionMinutes(exam, name) * 60);
      }
    });
    var w = exam.sections.writing;
    if (w && w.tasks) {
      w.tasks.forEach(function (t) {
        if (typeof a.self.writing[t.id] !== "number") a.self.writing[t.id] = 6;
      });
    }
    var s = exam.sections.speaking;
    if (s && s.criteria) {
      s.criteria.forEach(function (c) {
        if (typeof a.self.speaking[c] !== "number") a.self.speaking[c] = 6;
      });
    }
    return a;
  }

  function attemptResult(exam, a) {
    try {
      return VNU.computeResult(exam, a);
    } catch (e) {
      return null;
    }
  }

  /* ---------------- routing ---------------- */

  function goHome() {
    stopRecording(true);
    view = { name: "home", libTab: view.libTab || "t1", docId: null, docGroup: "all", docQuery: "", vocabQuery: "" };
    current = null;
    render();
  }

  function goLibrary(tab) {
    stopRecording(true);
    view = { name: "library", libTab: tab || view.libTab || "t1", docId: null, docGroup: "all", docQuery: "", vocabQuery: "" };
    current = null;
    render();
  }

  function goGuide() {
    stopRecording(true);
    view = { name: "guide" };
    current = null;
    render();
  }

  function openExam(examId, section) {
    var exam = VNU.getExam(examId);
    if (!exam) return;
    var a = getAttempt(examId, true);
    if (a.submitted) {
      view = { name: "result", examId: examId };
      current = null;
      render();
      return;
    }
    current = { examId: examId, section: section || firstSection(exam) };
    view = { name: "exam" };
    render();
  }

  function openResult(examId) {
    view = { name: "result", examId: examId };
    current = null;
    render();
  }

  function resetAttempt(examId, silent) {
    var exam = VNU.getExam(examId);
    if (!exam) return;
    delete store.attempts[examId];
    saveStore();
    if (!silent) toast("Đã xoá bài làm. Bắt đầu lại từ đầu.");
    current = { examId: examId, section: firstSection(exam) };
    view = { name: "exam" };
    render();
  }

  /* ---------------- render root ---------------- */

  function render() {
    stopRecording(true);
    var html = "";
    if (view.name === "home") html = renderHome();
    else if (view.name === "exam") html = renderExam();
    else if (view.name === "result") html = renderResult();
    else if (view.name === "library") html = renderLibrary();
    else if (view.name === "practice") html = renderPractice();
    else if (view.name === "guide") html = renderGuide();

    viewEl.innerHTML = html;
    updateChrome();
    if (view.name === "exam") {
      bindAudio();
      bindWriting();
      updateClockUI();
    }
    if (view.name === "result") bindResult();
    if (view.name === "library") bindLibrary();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateChrome() {
    var active = view.name === "exam" || view.name === "result" || view.name === "practice" ? "home" : view.name;
    document.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === active);
    });
    var inExam = view.name === "exam";
    clockEl.classList.toggle("hidden", !inExam);
    submitTop.classList.toggle("hidden", !inExam);
    if (!inExam) clockEl.textContent = "";
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    var exams = VNU.exams;
    var completed = exams.filter(function (exam) {
      var a = store.attempts[exam.id];
      return a && a.submitted;
    }).length;
    var best = 0;
    exams.forEach(function (exam) {
      var a = store.attempts[exam.id];
      if (!a || !a.submitted) return;
      var res = attemptResult(exam, a);
      if (res && res.overall > best) best = res.overall;
    });
    var totalQuestions = exams.reduce(function (sum, exam) {
      var c = VNU.countItems(exam);
      return sum + c.reading + c.listening;
    }, 0);

    var errors = VNU.validateAll();

    var html =
      '<section class="hero">' +
        '<h1>Luyện thi VNU Tests – Tiếng Anh Bậc 3 (B1)</h1>' +
        '<p>13 đề B1 (1 đề chính thức của ULIS – ĐHQGHN, 5 đề luyện đúng form, 7 đề mua) đủ 4 kỹ năng, cộng 7 bài nghe VSTEP 35 câu có audio gốc. Nghe – Đọc chấm tự động; Viết – Nói có bài mẫu và rubric tự chấm.</p>' +
        '<div class="badges">' +
          '<span class="badge">' + exams.length + ' đề</span>' +
          '<span class="badge">' + totalQuestions + ' câu trắc nghiệm</span>' +
          '<span class="badge">Audio offline</span>' +
          '<span class="badge">Lưu tiến độ</span>' +
        '</div>' +
        '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap">' +
          '<button class="btn btn-primary" data-act="open" data-exam="bac3-official">Bắt đầu đề chính thức</button>' +
          '<button class="btn btn-ghost" data-act="open" data-exam="vstep-listen-1">Luyện nghe VSTEP</button>' +
          '<button class="btn btn-ghost" data-nav="library">Xem thư viện Viết – Nói</button>' +
        '</div>' +
      '</section>';

    if (errors.length) {
      html += '<div class="note-banner"><div><strong>Lỗi dữ liệu:</strong><br>' +
        errors.slice(0, 12).map(esc).join("<br>") + "</div></div>";
    }

    html +=
      '<div class="stats">' +
        statCard(exams.length, "đề đang có") +
        statCard(completed, "đề đã hoàn thành") +
        statCard(best ? best.toFixed(1) : "–", "điểm tổng cao nhất") +
        statCard(totalQuestions, "câu Đọc + Nghe") +
      '</div>';

    html +=
      '<div class="note-banner"><div><strong>Về nguồn đề:</strong> đề “chính thức” lấy nguyên câu hỏi và đáp án từ PDF minh họa của ULIS – ĐHQGHN. Năm đề luyện do app biên soạn đúng cấu trúc và độ khó B1, có ghi rõ. ULIS không công bố file nghe nên audio trong app được tổng hợp từ lời thoại do app viết, khớp với câu hỏi và đáp án.</div></div>';

    var level3 = exams.filter(function (e) { return e.level === 3; });
    var advanced = exams.filter(function (e) { return e.level !== 3; });

    var refs = [];
    html += '<div class="section-head"><h2>Đề Bậc 3 · B1</h2><span class="muted">' + (level3.length + refs.length) + " đề</span></div>";
    if (refs.length) {
      html += '<div class="note-banner"><div><strong>6 đề đầu:</strong> chấm tự động đủ 4 kỹ năng. <strong>7 đề bản mua:</strong> đủ 4 phần nhưng file gốc không có audio và không có key Nghe/Viết/Nói — dùng như đề giấy, có đáp án Reading; không tính vào điểm mô phỏng.</div></div>';
    }
    html += '<div class="exam-grid">' + level3.map(examCard).join("") + refs.map(referenceCard).join("") + "</div>";

    var practice = [];
    var readPractice = [];
    var listenPractice = [];
    if (readPractice.length) {
      html += '<div class="section-head"><h2>Luyện Đọc thêm · ' + readPractice.length + " đề có key</h2><span class=\"muted\">30 câu · 45–50 phút</span></div>";
      html += '<div class="exam-grid">' + readPractice.map(practiceCard).join("") + "</div>";
    }
    if (listenPractice.length) {
      html += '<div class="section-head"><h2>Luyện Nghe thêm · ' + listenPractice.length + " bộ có audio</h2><span class=\"muted\">đề + audio + key/script</span></div>";
      html += '<div class="exam-grid">' + listenPractice.map(practiceCard).join("") + "</div>";
    }

    if (advanced.length) {
      html += '<div class="section-head"><h2>Không bắt buộc · luyện Đọc vượt bậc</h2><span class="muted">' + advanced.length + " đề · chỉ nếu bạn muốn thử sức</span></div>";
      html += '<div class="note-banner" style="margin-top:-.2rem"><div>Bạn chỉ thi B1? Có thể bỏ qua phần này — 6 đề Bậc 3 ở trên đã đủ để luyện.</div></div>';
      html += '<div class="exam-grid">' + advanced.map(examCard).join("") + "</div>";
    }

    html +=
      '<div class="section-head"><h2>Dùng nhanh</h2></div>' +
      '<div class="guide-grid">' +
        guideMini("Thư viện Viết", "13 đề Task 1 kèm bài mẫu, dàn bài Task 2 và bài mẫu theo dạng.", "library", "t1") +
        guideMini("Thư viện Nói", "Chủ đề Part 1 – 2 – 3 và 5 thẻ gợi ý có bài nói mẫu, kèm ghi âm.", "library", "speaking") +
        guideMini("Từ vựng", "999 từ thông dụng kèm phiên âm, từ loại, nghĩa; tra cứu và flashcard.", "library", "vocab") +
        guideMini("Sổ tay & cách chấm", "Mẹo từng dạng bài, khung Viết/Nói, lỗi thường gặp và lộ trình 4 tuần.", "library", "notes") +
      '</div>';

    return html;
  }

  function statCard(num, label) {
    return '<div class="stat"><div class="num">' + esc(num) + '</div><div class="lbl">' + esc(label) + "</div></div>";
  }

  function guideMini(title, text, target, libtab) {
    var action = target === "library"
      ? 'data-nav="library"' + (libtab ? ' data-libtab="' + esc(libtab) + '"' : "")
      : target === "guide" ? 'data-nav="guide"' : 'data-nav="library" data-libtab="speaking"';
    return '<div class="guide-card"><h3>' + esc(title) + "</h3><p class=\"muted\" style=\"font-size:.88rem\">" + esc(text) +
      '</p><button class="btn btn-ghost btn-sm" ' + action + ">Mở</button></div>";
  }

  function referenceCard(ref) {
    return '<article class="exam-card">' +
      '<div><span class="badge warn">Bản mua</span> <span class="badge gray">Bản giấy</span> <span class="badge gray">VNU B1</span></div>' +
      "<h3>" + esc(ref.title) + "</h3>" +
      '<div class="meta">25 Đọc · 20 Nghe · 2 Viết · 2 Nói</div>' +
      '<div class="meta">' + esc(ref.note) + "</div>" +
      '<details class="sample-wrap"><summary>Đáp án Reading</summary><div class="sample">' + esc(ref.readingKey) + "</div></details>" +
      '<div class="spacer"></div><div class="actions">' +
        '<button class="btn btn-primary btn-sm" data-act="open-doc" data-doc="' + esc(ref.docId) + '">Xem đề</button>' +
        '<a class="btn btn-ghost btn-sm" href="' + encodeURI("../tài liệu mua 1/7 đề (1).pdf") + '" target="_blank" rel="noopener">PDF gốc</a>' +
      "</div></article>";
  }

  function practiceCard(p) {
    return '<article class="exam-card">' +
      '<div><span class="badge ' + (p.skill === "reading" ? "gray" : "warn") + '">' + (p.skill === "reading" ? "Đọc" : "Nghe") + '</span> <span class="badge gray">Luyện thêm</span></div>' +
      "<h3>" + esc(p.title) + "</h3>" +
      '<div class="meta">' + esc(p.note) + "</div>" +
      '<div class="spacer"></div><div class="actions">' +
        '<button class="btn btn-primary btn-sm" data-act="open-practice" data-practice="' + esc(p.id) + '">Mở bài</button>' +
        (p.keyDocId && p.keyDocId !== p.docId ? '<button class="btn btn-ghost btn-sm" data-act="open-doc" data-doc="' + esc(p.keyDocId) + '">Key</button>' : "") +
      "</div></article>";
  }

  function examCard(exam) {
    var a = store.attempts[exam.id];
    var counts = VNU.countItems(exam);
    var total = counts.reading + counts.listening;
    var answered = a ? VNU.countAnswered(exam, a.answers).answered : 0;
    var pct = total ? Math.round((answered / total) * 100) : 0;
    var res = a && a.submitted ? attemptResult(exam, a) : null;
    var badges = (exam.practice
      ? '<span class="badge warn">' + (exam.sections.reading ? "Luyện Đọc · bản mua" : "Luyện nghe VSTEP") + "</span>"
      : '<span class="badge ' + (exam.official ? "good" : "warn") + '">' + (exam.official ? "Đề chính thức" : "Tự biên soạn") + "</span>") +
      '<span class="badge gray">' + esc(exam.levelLabel || ("Bậc " + exam.level)) + "</span>";

    var meta = [];
    if (exam.sections.reading) meta.push("Đọc " + counts.reading + " câu · " + exam.sections.reading.minutes + "′");
    if (exam.sections.listening) meta.push("Nghe " + counts.listening + " câu · " + exam.sections.listening.minutes + "′");
    if (exam.sections.writing) meta.push("Viết " + exam.sections.writing.tasks.length + " bài · " + exam.sections.writing.minutes + "′");
    if (exam.sections.speaking) meta.push("Nói " + exam.sections.speaking.minutes + "′");

    var actions = "";
    if (res) {
      actions = '<button class="btn btn-primary btn-sm" data-act="result" data-exam="' + esc(exam.id) + '">Xem kết quả</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="retry" data-exam="' + esc(exam.id) + '">Thi lại</button>';
    } else {
      actions = '<button class="btn btn-primary btn-sm" data-act="open" data-exam="' + esc(exam.id) + '">' +
        (a && answered ? "Tiếp tục" : "Vào thi") + "</button>";
      if (a) actions += '<button class="btn btn-ghost btn-sm" data-act="retry" data-exam="' + esc(exam.id) + '">Làm lại</button>';
    }

    var scoreLine = res
      ? '<div class="chips"><span class="badge ' + (res.passed ? "good" : "gray") + '">Tổng ' + res.overall.toFixed(1) + "/10" +
        (res.passed ? " · Đạt" : "") + "</span>" +
        (typeof res.skills.reading.score === "number" ? '<span class="badge gray">Đọc ' + res.skills.reading.score.toFixed(1) + "</span>" : "") +
        (res.skills.listening && typeof res.skills.listening.score === "number" ? '<span class="badge gray">Nghe ' + res.skills.listening.score.toFixed(1) + "</span>" : "") +
        "</div>"
      : "";

    return '<article class="exam-card">' +
      "<div>" + badges + "</div>" +
      "<h3>" + esc(exam.title) + "</h3>" +
      '<div class="meta">' + esc(exam.subtitle) + "</div>" +
      '<div class="meta">' + meta.map(esc).join(" · ") + "</div>" +
      (a && !res && total ? '<div class="progress"><span style="width:' + pct + '%"></span></div><div class="meta">Đã làm ' + answered + "/" + total + " câu</div>" : "") +
      scoreLine +
      '<div class="spacer"></div>' +
      '<div class="actions">' + actions + "</div>" +
      "</article>";
  }

  /* ---------------- exam ---------------- */

  function renderExam() {
    var exam = VNU.getExam(current.examId);
    var a = getAttempt(current.examId, true);
    if (!exam || !a) { goHome(); return ""; }
    if (a.submitted) {
      view = { name: "result", examId: current.examId };
      return renderResult();
    }
    var section = current.section;
    if (!exam.sections[section]) section = current.section = firstSection(exam);
    var locked = !!a.locked[section];

    var tabs = ["reading", "listening", "writing", "speaking"].filter(function (name) {
      return !!exam.sections[name];
    }).map(function (name) {
      var done = sectionDone(exam, a, name);
      return '<button class="tab ' + (name === section ? "active" : "") + (done ? " done" : "") + '" data-goto="' + name + '">' +
        LABELS[name] +
        "<small>" + (a.locked[name] ? "Hết giờ" : '<span data-timer="' + name + '">' + VNU.fmtClock(a.time[name]) + "</span>") + "</small>" +
        "</button>";
    }).join("");

    var body = "";
    if (section === "reading") body = renderReading(exam, a, locked);
    else if (section === "listening") body = renderListening(exam, a, locked);
    else if (section === "writing") body = renderWriting(exam, a, locked);
    else body = renderSpeaking(exam, a, locked);

    var counts = VNU.countAnswered(exam, a.answers);

    return '<div class="exam-top">' +
        "<div><h1>" + esc(exam.title) + "</h1>" +
        '<div class="sub">' + esc(exam.subtitle) + " · " + esc(exam.levelLabel || ("Bậc " + exam.level)) + "</div></div>" +
        '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap">' +
          '<button class="btn btn-ghost btn-sm" data-act="reset" data-exam="' + esc(exam.id) + '">Làm lại</button>' +
          '<button class="btn btn-primary btn-sm" data-act="submit">Nộp bài</button>' +
        "</div>" +
      "</div>" +
      '<details class="acc" style="margin-bottom:.8rem"><summary><span>Về đề này</span><span class="badge ' + (exam.official ? "good" : "warn") + '">' + (exam.official ? "Chính thức" : "Tự biên soạn") + "</span></summary>" +
        '<div class="acc-body"><p style="margin:0 0 .4rem"><strong>Nguồn:</strong> ' + esc(exam.source) + "</p>" +
        '<p class="muted" style="margin:0;font-size:.86rem">' + esc(exam.note || "") + "</p></div></details>" +
      '<div class="tabs">' + tabs + "</div>" +
      '<div class="exam-layout"><div>' + body + "</div>" + renderSide(exam, a, section, counts) + "</div>";
  }

  function sectionDone(exam, a, name) {
    if (name === "writing") {
      var tasks = (exam.sections.writing && exam.sections.writing.tasks) || [];
      return tasks.length > 0 && tasks.every(function (t) { return wordCount(a.writing[t.id]) > 0; });
    }
    if (name === "speaking") return false;
    var sec = exam.sections[name];
    if (!sec) return false;
    var items = VNU.flatten(sec);
    return items.length > 0 && items.every(function (e) {
      return typeof a.answers[name + ":" + e.n] === "number";
    });
  }

  function renderSide(exam, a, section, counts) {
    var sec = exam.sections[section];
    var card = "";
    if (OBJECTIVE.indexOf(section) !== -1 && sec) {
      var items = VNU.flatten(sec);
      var grid = items.map(function (entry) {
        var key = section + ":" + entry.n;
        var answered = typeof a.answers[key] === "number";
        var flagged = !!a.flags[key];
        return '<button class="ag-btn ' + (answered ? "answered " : "") + (flagged ? "flagged" : "") + '" data-ag="' + key + '" data-act="jump" data-target="item-' + section + "-" + entry.n + '">' + entry.n + "</button>";
      }).join("");
      var answeredCount = items.filter(function (entry) {
        return typeof a.answers[section + ":" + entry.n] === "number";
      }).length;
      card = '<div class="side-card"><h3>Phiếu trả lời <span>' + answeredCount + "/" + items.length + '</span></h3>' +
        '<div class="answer-grid">' + grid + "</div>" +
        '<div class="legend"><span><i style="background:var(--brand-soft);border:1px solid #c9d2ff"></i>Đã làm</span>' +
        '<span><i style="background:var(--warn)"></i>Đã đánh dấu</span></div></div>';
    } else if (section === "writing") {
      var rows = (sec.tasks || []).map(function (t) {
        var n = wordCount(a.writing[t.id]);
        return "<div style=\"display:flex;justify-content:space-between;font-size:.84rem;padding:.25rem 0\"><span>" + esc(t.title) + '</span><b style="color:' + (n >= t.minWords ? "var(--good)" : "var(--warn)") + '">' + n + "/" + t.minWords + "</b></div>";
      }).join("");
      card = '<div class="side-card"><h3>Tiến độ Viết</h3>' + rows + "</div>";
    } else if (section === "speaking") {
      card = '<div class="side-card"><h3>Phần Nói</h3><p class="muted" style="font-size:.84rem;margin:0">Luyện theo 2 phần, ghi âm lại, rồi tự chấm 4 tiêu chí ở trang kết quả.</p></div>';
    }

    return '<aside class="side">' + card +
      '<div class="side-card"><h3>Tổng tiến độ</h3>' +
        '<div class="progress" style="margin-bottom:.4rem"><span style="width:' + (counts.total ? Math.round(counts.answered / counts.total * 100) : 0) + '%"></span></div>' +
        '<div class="muted" style="font-size:.82rem" data-progress>Đã trả lời ' + counts.answered + "/" + counts.total + " câu Đọc + Nghe</div></div>" +
      '<div class="side-card side-actions">' +
        '<button class="btn btn-primary" data-act="submit">Nộp bài &amp; xem điểm</button>' +
        '<button class="btn btn-ghost" data-act="home">Lưu &amp; về trang chủ</button>' +
      "</div></aside>";
  }

  /* ---------- reading ---------- */

  function partHead(part, extra) {
    return '<div class="part-head"><h2>' + esc(part.title) + "</h2>" +
      (extra ? '<span class="badge gray">' + esc(extra) + "</span>" : "") + "</div>" +
      (part.instruction ? '<p class="part-instruction">' + esc(part.instruction) + "</p>" : "");
  }

  function renderReading(exam, a, locked) {
    var sec = exam.sections.reading;
    return sec.parts.map(function (part) {
      var body = "";
      if (part.kind === "sign") {
        body = part.items.map(function (item) {
          var qItem = item.image ? Object.assign({}, item, { image: null }) : item;
          return '<div class="item" id="item-reading-' + item.n + '" data-item="reading:' + item.n + '">' +
            (item.image ? '<img class="paper-img" src="' + esc(item.image) + '" alt="Hình câu ' + item.n + '">' : '<div class="sign">' + esc(item.sign) + "</div>") +
            renderQuestion(qItem, "reading", a, locked) +
            "</div>";
        }).join("");
      } else if (part.kind === "cloze") {
        body = '<div class="passage">' + clozePassage(part, a, "reading") + "</div>" +
          part.items.map(function (item) {
            return '<div class="item" id="item-reading-' + item.n + '" data-item="reading:' + item.n + '">' +
              '<div class="item-head"><span class="qnum">' + item.n + '</span><span class="stem">Chọn từ đúng cho chỗ trống (' + item.n + ")</span></div>" +
              renderOptions(item, "reading", a, locked) +
              renderItemTools(item, "reading", a) +
              "</div>";
          }).join("");
      } else {
        body = (part.image ? '<img class="paper-img" src="' + esc(part.image) + '" alt="Bài đọc">' : '<div class="passage scroll">' + esc(part.passage) + "</div>") +
          part.items.map(function (item) {
            return '<div class="item" id="item-reading-' + item.n + '" data-item="reading:' + item.n + '">' +
              renderQuestion(item, "reading", a, locked) +
              "</div>";
          }).join("");
      }
      return '<section class="part">' + partHead(part, locked ? "Đã hết giờ" : "") + body + "</section>";
    }).join("");
  }

  function clozePassage(part, a, sectionName) {
    var html = esc(part.passage);
    part.items.forEach(function (item) {
      var key = sectionName + ":" + item.n;
      var chosen = a.answers[key];
      var filled = typeof chosen === "number";
      var label = filled ? "ABCD"[chosen] : String(item.n);
      html = html.replace("[[" + item.n + "]]",
        '<button class="gap ' + (filled ? "filled" : "") + '" data-act="jump" data-target="item-' + sectionName + "-" + item.n + '" aria-label="Câu ' + item.n + '">' + label + "</button>");
    });
    return html;
  }

  function renderQuestion(item, sectionName, a, locked) {
    return (item.image ? '<img class="paper-img" src="' + esc(item.image) + '" alt="Hình câu ' + item.n + '">' : "") +
      '<div class="item-head"><span class="qnum">' + item.n + '</span><span class="stem">' + esc(item.stem || "") + "</span></div>" +
      renderOptions(item, sectionName, a, locked) +
      renderItemTools(item, sectionName, a);
  }

  function renderOptions(item, sectionName, a, locked) {
    var key = sectionName + ":" + item.n;
    var chosen = a.answers[key];
    return '<div class="options">' + item.options.map(function (option, index) {
      var sel = chosen === index;
      return '<label class="opt ' + (sel ? "sel" : "") + '">' +
        '<input type="radio" name="q-' + sectionName + "-" + item.n + '" value="' + index + '" data-answer="' + key + '"' +
        (sel ? " checked" : "") + (locked ? " disabled" : "") + ">" +
        '<span class="letter">' + "ABCD"[index] + "</span><span>" + esc(option) + "</span></label>";
    }).join("") + "</div>";
  }

  function renderItemTools(item, sectionName, a) {
    var key = sectionName + ":" + item.n;
    var flagged = !!a.flags[key];
    return '<div class="item-tools"><button class="flag-btn ' + (flagged ? "on" : "") + '" data-act="flag" data-key="' + key + '">' +
      (flagged ? "★ Đã đánh dấu" : "☆ Đánh dấu xem lại") + "</button></div>";
  }

  /* ---------- listening ---------- */

  function renderListening(exam, a, locked) {
    var sec = exam.sections.listening;
    return sec.parts.map(function (part) {
      var head = partHead(part, "");
      var body = "";
      var audioKeys = {};
      (part.items || []).forEach(function (item) {
        if (item.audio) audioKeys[item.audio] = true;
      });
      var keyList = Object.keys(audioKeys);
      var sharedAudio = part.audio || (keyList.length === 1 ? keyList[0] : null);

      if (sharedAudio) {
        body += playerHTML(sharedAudio, sharedAudio, a, locked);
      }

      body += part.items.map(function (item) {
        var player = "";
        if (!sharedAudio) player = playerHTML(item.audio, item.audio, a, locked);
        var stem = item.stem || "";
        return '<div class="item" id="item-listening-' + item.n + '" data-item="listening:' + item.n + '">' +
          player +
          '<div class="item-head"><span class="qnum">' + item.n + '</span><span class="stem">' + esc(stem) + "</span></div>" +
          renderOptions(item, "listening", a, locked) +
          renderItemTools(item, "listening", a) +
          "</div>";
      }).join("");

      return '<section class="part">' + head + body + "</section>";
    }).join("");
  }

  function playerHTML(src, key, a, locked) {
    if (!src) return "";
    if (locked) {
      return '<div class="player"><span class="muted" style="font-size:.82rem">Phần này đã hết giờ nghe.</span></div>';
    }
    var plays = a.plays[key] || 0;
    return '<div class="player" data-player="' + esc(key) + '">' +
      '<audio controls preload="metadata" data-key="' + esc(key) + '" src="' + esc(src) + '"></audio>' +
      '<span class="plays">Lượt ' + plays + "/" + PLAYS_LIMIT + "</span>" +
      '<button class="btn btn-ghost btn-sm tts" data-act="tts" data-audio="' + esc(key) + '">Máy đọc (dự phòng)</button>' +
      "</div>";
  }

  function bindAudio() {
    var a = getAttempt(current.examId, true);
    viewEl.querySelectorAll("audio[data-key]").forEach(function (audio) {
      var key = audio.getAttribute("data-key");
      audio.addEventListener("play", function () {
        if (audio.dataset.counted === "1") return;
        var plays = a.plays[key] || 0;
        if (plays >= PLAYS_LIMIT) {
          audio.pause();
          toast("Đề chỉ cho nghe " + PLAYS_LIMIT + " lần mỗi phần. Sang phần sau để tiếp tục.");
          return;
        }
        a.plays[key] = plays + 1;
        audio.dataset.counted = "1";
        var wrap = audio.closest(".player");
        var span = wrap ? wrap.querySelector(".plays") : null;
        if (span) span.textContent = "Lượt " + (plays + 1) + "/" + PLAYS_LIMIT;
        saveStore();
      });
      audio.addEventListener("ended", function () {
        audio.dataset.counted = "0";
      });
      audio.addEventListener("error", function () {
        var wrap = audio.closest(".player");
        if (wrap) {
          var note = document.createElement("span");
          note.className = "muted";
          note.style.fontSize = ".76rem";
          note.textContent = "Không tải được file — dùng “Máy đọc”.";
          wrap.appendChild(note);
        }
      });
    });
  }

  /* ---------- writing ---------- */

  function renderWriting(exam, a, locked) {
    var sec = exam.sections.writing;
    return '<section class="part"><div class="part-head"><h2>Writing · ' + sec.minutes + " phút</h2></div>" +
      '<p class="part-instruction">' + esc(sec.instructions || "") + "</p>" +
      sec.tasks.map(function (task) {
        var text = a.writing[task.id] || "";
        var n = wordCount(text);
        return '<div class="task">' +
          "<h3>" + esc(task.title) + "</h3>" +
          '<div class="prompt">' + esc(task.prompt) + "</div>" +
          '<textarea class="write" data-write="' + esc(task.id) + '" placeholder="Viết bài của bạn ở đây…"' + (locked ? " disabled" : "") + ">" + esc(text) + "</textarea>" +
          '<div class="wordbar"><span>Đã viết <b class="count ' + (n >= task.minWords ? "ok" : "low") + '" data-count="' + esc(task.id) + '">' + n + "</b> từ</span>" +
            "<span>· tối thiểu " + task.minWords + " từ</span>" +
            (task.checklist && task.checklist.length ? '<span>· ' + task.checklist.length + " tiêu chí</span>" : "") +
          "</div>" +
          (task.checklist && task.checklist.length
            ? '<ul class="checklist">' + task.checklist.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>"
            : "") +
          '<details class="sample-wrap"><summary>Xem bài mẫu</summary><div class="sample">' + esc(task.sample) + "</div></details>" +
          "</div>";
      }).join("") +
      "</section>";
  }

  function bindWriting() {
    var a = getAttempt(current.examId, true);
    viewEl.querySelectorAll("[data-write]").forEach(function (area) {
      area.addEventListener("input", function () {
        var id = area.getAttribute("data-write");
        a.writing[id] = area.value;
        var counter = viewEl.querySelector('[data-count="' + id + '"]');
        if (counter) {
          var task = currentTask(id);
          var n = wordCount(area.value);
          counter.textContent = n;
          counter.classList.toggle("ok", task && n >= task.minWords);
          counter.classList.toggle("low", task && n < task.minWords);
        }
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveStore, 400);
      });
    });
  }

  function currentTask(id) {
    var exam = VNU.getExam(current.examId);
    var tasks = (exam.sections.writing && exam.sections.writing.tasks) || [];
    for (var i = 0; i < tasks.length; i++) if (tasks[i].id === id) return tasks[i];
    return null;
  }

  /* ---------- speaking ---------- */

  function renderSpeaking(exam, a, locked) {
    var sec = exam.sections.speaking;
    var parts = sec.parts.map(function (part) {
      var body = "";
      if (part.questions) {
        body = part.questions.map(function (q, i) {
          return '<div class="speak-q"><div class="q">' + (i + 1) + ". " + esc(q) + "</div></div>";
        }).join("");
      }
      if (part.cards) {
        body = '<div class="card-grid">' + part.cards.map(function (card) {
          return '<div class="speak-q"><div class="q">' + esc(card.title) + "</div>" +
            '<div class="muted" style="font-size:.86rem;margin:.2rem 0">' + esc(card.prompt) + "</div>" +
            '<ul class="checklist">' + card.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
            (card.followups ? '<div class="muted" style="font-size:.82rem;margin-top:.35rem">Hỏi thêm: ' + card.followups.map(esc).join(" · ") + "</div>" : "") +
            '<details class="sample-wrap"><summary>Bài nói mẫu</summary><div class="sample">' + esc(card.sample) + "</div></details>" +
            "</div>";
        }).join("") + "</div>";
      }
      var sample = part.sample
        ? '<details class="sample-wrap"><summary>Bài nói mẫu cho phần này</summary><div class="sample">' + esc(part.sample) + "</div></details>"
        : "";
      return '<section class="part"><div class="part-head"><h2>' + esc(part.title) + "</h2></div>" + body + sample + "</section>";
    }).join("");

    return '<section class="part"><div class="part-head"><h2>Speaking · ' + sec.minutes + " phút</h2></div>" +
      '<p class="part-instruction">' + esc(sec.instructions || "") + "</p>" +
      '<div class="recorder">' +
        '<button class="btn btn-soft btn-sm" data-act="rec-start"' + (locked ? " disabled" : "") + ">● Ghi âm bài nói</button>" +
        '<button class="btn btn-ghost btn-sm hidden" data-act="rec-stop">■ Dừng</button>' +
        '<span class="muted" data-rec-time></span>' +
        '<span class="muted" style="font-size:.78rem">(ghi âm chỉ dùng trong phiên này, không lưu lại)</span>' +
      "</div>" +
      '<div class="rec-list" data-rec-list>' + renderRecordings() + "</div>" +
      "</section>" + parts;
  }

  function renderRecordings() {
    if (!recordings.length) return "";
    return recordings.map(function (item, i) {
      return '<div class="player"><span style="font-size:.8rem;min-width:52px">Lần ' + (i + 1) + '</span><audio controls src="' + esc(item.url) + '"></audio>' +
        '<button class="btn btn-ghost btn-sm" data-act="rec-remove" data-index="' + i + '">Xoá</button></div>';
    }).join("");
  }

  function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      toast("Trình duyệt không hỗ trợ ghi âm. Bạn vẫn có thể luyện nói và tự chấm.");
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      rec.stream = stream;
      rec.chunks = [];
      var mr = new MediaRecorder(stream);
      rec.mr = mr;
      rec.started = Date.now();
      mr.ondataavailable = function (e) {
        if (e.data && e.data.size) rec.chunks.push(e.data);
      };
      mr.onstop = function () {
        var blob = new Blob(rec.chunks, { type: mr.mimeType || "audio/webm" });
        recordings.push({ url: URL.createObjectURL(blob), at: Date.now() });
        rec.stream.getTracks().forEach(function (t) { t.stop(); });
        rec.stream = null;
        rec.mr = null;
        clearInterval(rec.timer);
        rec.timer = null;
        var list = viewEl.querySelector("[data-rec-list]");
        if (list) list.innerHTML = renderRecordings();
        var timeEl = viewEl.querySelector("[data-rec-time]");
        if (timeEl) timeEl.textContent = "";
        var startBtn = viewEl.querySelector('[data-act="rec-start"]');
        var stopBtn = viewEl.querySelector('[data-act="rec-stop"]');
        if (startBtn) startBtn.classList.remove("hidden");
        if (stopBtn) stopBtn.classList.add("hidden");
      };
      mr.start();
      var startBtn = viewEl.querySelector('[data-act="rec-start"]');
      var stopBtn = viewEl.querySelector('[data-act="rec-stop"]');
      if (startBtn) startBtn.classList.add("hidden");
      if (stopBtn) stopBtn.classList.remove("hidden");
      rec.timer = setInterval(function () {
        var el = viewEl.querySelector("[data-rec-time]");
        if (el) el.innerHTML = '<span class="rec-dot"></span> ' + VNU.fmtClock((Date.now() - rec.started) / 1000);
      }, 250);
      toast("Đang ghi âm… bấm Dừng khi nói xong.");
    }).catch(function () {
      toast("Không mở được micro. Kiểm tra quyền truy cập micro của trình duyệt.");
    });
  }

  function stopRecording(silent) {
    if (rec.mr && rec.mr.state !== "inactive") {
      try { rec.mr.stop(); } catch (e) { /* ignore */ }
    }
    if (rec.timer) { clearInterval(rec.timer); rec.timer = null; }
    if (rec.stream) {
      rec.stream.getTracks().forEach(function (t) { t.stop(); });
      rec.stream = null;
    }
    if (!silent && rec.mr) rec.mr = null;
  }

  /* ---------------- result ---------------- */

  function renderResult() {
    var examId = view.examId || (current && current.examId);
    var exam = VNU.getExam(examId);
    var a = getAttempt(examId, true);
    if (!exam || !a) { goHome(); return ""; }
    var res = attemptResult(exam, a);
    if (!res) { goHome(); return ""; }

    var skills = res.skills;
    var cards = "";
    if (exam.sections.reading && skills.reading) {
      cards += scoreCard("reading", "Đọc", skills.reading.score, skills.reading.correct + "/" + skills.reading.total);
    }
    if (exam.sections.listening && skills.listening) {
      cards += scoreCard("listening", "Nghe", skills.listening.score, skills.listening.correct + "/" + skills.listening.total);
    }
    if (exam.sections.writing) {
      cards += scoreCard("writing", "Viết (tự chấm)", skills.writing.score, skills.writing.total + " bài");
    }
    if (exam.sections.speaking) {
      cards += scoreCard("speaking", "Nói (tự chấm)", skills.speaking.score, skills.speaking.total + " tiêu chí");
    }
    cards +=
      '<div class="score overall"><div class="k">Điểm tổng</div><div class="v"><span data-score="overall">' + res.overall.toFixed(1) + "</span><small>/10</small></div>" +
        '<div class="k" style="margin-top:.3rem;text-transform:none;letter-spacing:0">' + (res.passed ? "Đạt" : "Chưa đạt") + "</div></div>";

    return '<div class="exam-top"><div><h1>Kết quả · ' + esc(exam.title) + "</h1>" +
        '<div class="sub">' + esc(exam.subtitle) + " · nộp lúc " + (a.submittedAt ? new Date(a.submittedAt).toLocaleString("vi-VN") : "—") + "</div></div>" +
        '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap">' +
          '<button class="btn btn-ghost btn-sm" data-act="home">Trang chủ</button>' +
          '<button class="btn btn-primary btn-sm" data-act="retry" data-exam="' + esc(exam.id) + '">Thi lại</button>' +
        "</div></div>" +
      '<div id="verdict">' + verdictHTML(res, exam) + "</div>" +
      '<div class="score-grid">' + cards + "</div>" +
      '<div class="section-head"><h2>Chi tiết theo phần</h2></div>' +
      partBreakdown(exam, res) +
      selfAssessment(exam, a) +
      '<div class="section-head"><h2>Xem lại bài làm</h2>' +
        '<label class="muted" style="font-size:.84rem;display:flex;gap:.35rem;align-items:center"><input type="checkbox" id="only-wrong"> Chỉ hiện câu sai</label>' +
      "</div>" +
      '<div id="review-list">' + reviewHTML(exam, a, false) + "</div>" +
      '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1.2rem">' +
        '<button class="btn btn-soft" data-act="retry-wrong" data-exam="' + esc(exam.id) + '">Luyện lại các câu sai</button>' +
        '<button class="btn btn-ghost" data-act="reset" data-exam="' + esc(exam.id) + '">Xoá bài &amp; thi lại</button>' +
      "</div>";
  }

  function scoreCard(key, label, score, detail) {
    var value = typeof score === "number" ? score.toFixed(1) : "–";
    return '<div class="score"><div class="k">' + esc(label) + '</div><div class="v"><span data-score="' + key + '">' + value + "</span><small>/10</small></div>" +
      '<div class="muted" style="font-size:.78rem">' + esc(detail || "") + "</div></div>";
  }

  function verdictHTML(res, exam) {
    var levelName = exam && exam.levelLabel ? exam.levelLabel : (exam ? "Bậc " + exam.level : "Bậc 3 · B1");
    if (!res.complete) {
      return '<div class="verdict fail"><h2>Chưa đủ dữ liệu để xếp loại</h2><p>Còn thiếu: ' + esc(res.missing.map(function (m) { return LABELS[m]; }).join(", ")) + ".</p></div>";
    }
    if (exam && exam.practice) {
      var bits = [];
      if (res.skills.reading) bits.push("Đọc " + res.skills.reading.score.toFixed(1));
      if (res.skills.listening) bits.push("Nghe " + res.skills.listening.score.toFixed(1));
      if (exam.sections.writing) bits.push("Viết " + res.skills.writing.score.toFixed(1) + " (tự chấm)");
      if (exam.sections.speaking) bits.push("Nói " + res.skills.speaking.score.toFixed(1) + " (tự chấm)");
      return '<div class="verdict pass"><h2>Hoàn thành bài luyện</h2><p>Điểm tổng ' + res.overall.toFixed(1) + "/10 · " + bits.join(" · ") + ".</p></div>";
    }
    if (res.passed) {
      return '<div class="verdict pass"><h2>Đạt ' + esc(levelName) + "</h2><p>Điểm tổng " + res.overall.toFixed(1) +
        ' ≥ 6.0 và không kỹ năng nào dưới 2.0. Điểm thấp nhất: ' + res.lowest.toFixed(1) + ".</p></div>";
    }
    var reason = res.overall < 6.0
      ? "Điểm tổng " + res.overall.toFixed(1) + " chưa đạt 6.0."
      : "Có kỹ năng dưới 2.0 (thấp nhất " + res.lowest.toFixed(1) + ").";
    return '<div class="verdict fail"><h2>Chưa đạt</h2><p>' + reason + " Cần đạt tổng ≥ 6.0 và mỗi kỹ năng ≥ 2.0.</p></div>";
  }

  function partBreakdown(exam, res) {
    var rows = [];
    ["reading", "listening"].forEach(function (name) {
      var sec = exam.sections[name];
      var skill = res.skills[name];
      if (!sec || !skill) return;
      rows.push('<tr><td colspan="3" style="padding-top:.8rem"><strong>' + LABELS[name] + " · " + skill.correct + "/" + skill.total + " · " + skill.score.toFixed(1) + "/10</strong></td></tr>");
      skill.byPart.forEach(function (part) {
        var pct = part.total ? Math.round(part.correct / part.total * 100) : 0;
        rows.push("<tr><td>" + esc(part.title) + "</td><td>" + part.correct + "/" + part.total + "</td><td style=\"width:35%\">" +
          '<div class="progress"><span style="width:' + pct + '%"></span></div></td></tr>');
      });
    });
    if (!rows.length) return "";
    return '<div class="side-card" style="margin-bottom:1.2rem"><table class="fmt"><thead><tr><th>Phần</th><th>Đúng</th><th></th></tr></thead><tbody>' +
      rows.join("") + "</tbody></table></div>";
  }

  function selfAssessment(exam, a) {
    var rows = [];
    var w = exam.sections.writing;
    if (w && w.tasks) {
      w.tasks.forEach(function (task) {
        var value = a.self.writing[task.id];
        var n = wordCount(a.writing[task.id]);
        rows.push(rubricRow("writing:" + task.id, task.title + " (" + n + "/" + task.minWords + " từ)", value));
      });
    }
    var s = exam.sections.speaking;
    if (s && s.criteria) {
      s.criteria.forEach(function (criterion) {
        rows.push(rubricRow("speaking:" + criterion, criterion, a.self.speaking[criterion]));
      });
    }
    if (!rows.length) return "";
    return '<div class="section-head"><h2>Tự chấm Viết &amp; Nói</h2><span class="muted">thang 10</span></div>' +
      '<div class="side-card" style="margin-bottom:1.2rem">' +
      '<p class="muted" style="font-size:.82rem;margin-top:0">Điểm Viết và Nói không chấm tự động được. App đặt mặc định 6.0 – hãy nghe lại bài nói, đọc lại bài viết và kéo thanh trượt theo rubric. Điểm tổng cập nhật ngay.</p>' +
      '<div class="rubric">' + rows.join("") + "</div></div>";
  }

  function rubricRow(key, label, value) {
    var v = typeof value === "number" ? value : 6;
    return '<div class="rubric-row"><span>' + esc(label) + '</span>' +
      '<input type="range" min="0" max="10" step="0.5" value="' + v + '" data-self="' + esc(key) + '">' +
      '<span class="val" data-selfval="' + esc(key) + '">' + v.toFixed(1) + "</span></div>";
  }

  function reviewHTML(exam, a, onlyWrong) {
    var html = "";
    ["reading", "listening"].forEach(function (name) {
      var sec = exam.sections[name];
      if (!sec) return;
      var skill = VNU.scoreObjective(sec, a.answers, name);
      html += '<div class="section-head" style="margin-top:1rem"><h3>' + LABELS[name] + " · " + skill.correct + "/" + skill.total +
        " · " + skill.score.toFixed(1) + "/10</h3></div>";
      sec.parts.forEach(function (part) {
        var items = (part.items || []).filter(function (item) {
          if (!onlyWrong) return true;
          return a.answers[name + ":" + item.n] !== item.key;
        });
        if (!items.length) return;
        html += '<div class="part" style="padding:.9rem 1rem"><div class="part-head"><h3 style="font-size:.95rem;margin:0">' + esc(part.title) + "</h3></div>";
        if (name === "listening" && part.script) {
          html += '<details class="sample-wrap" style="margin:0 0 .5rem"><summary>Lời thoại của phần này</summary><div class="sample">' +
            esc(part.script.map(function (line) { return line.s + ": " + line.t; }).join("\n")) + "</div></details>";
        }
        items.forEach(function (item) {
          html += reviewItem(item, part, name, a);
        });
        html += "</div>";
      });
    });
    if (!html) html = '<p class="muted">Không có câu nào.</p>';
    return html;
  }

  function reviewItem(item, part, sectionName, a) {
    var key = sectionName + ":" + item.n;
    var chosen = a.answers[key];
    var ok = chosen === item.key;
    var options = item.options.map(function (option, index) {
      var cls = "";
      if (index === item.key) cls = "correct";
      else if (index === chosen) cls = "wrong";
      return '<div class="opt ' + cls + '" style="cursor:default"><span class="letter">' + "ABCD"[index] + "</span><span>" + esc(option) + "</span>" +
        (index === item.key ? ' <span class="badge good" style="margin-left:auto">đáp án</span>' : "") +
        (index === chosen && !ok ? ' <span class="badge bad" style="margin-left:auto">bạn chọn</span>' : "") + "</div>";
    }).join("");

    var stem = item.stem && item.stem.indexOf("[[") === 0 ? "Chỗ trống (" + item.n + ")" : (item.stem || "");
    var sign = item.sign ? '<div class="sign" style="margin:.3rem 0 .5rem">' + esc(item.sign) + "</div>" : "";
    var script = "";
    if (sectionName === "listening" && !part.script && item.script) {
      script = '<details class="sample-wrap"><summary>Lời thoại</summary><div class="sample">' +
        esc(item.script.map(function (line) { return line.s + ": " + line.t; }).join("\n")) + "</div></details>";
    }

    return '<div class="review-item ' + (ok ? "ok" : "no") + '">' +
      '<div class="review-head"><span>Câu ' + item.n + "</span>" +
        '<span class="badge ' + (ok ? "good" : "bad") + '">' + (ok ? "Đúng" : "Sai") + "</span>" +
        '<span class="muted" style="font-weight:400;font-size:.8rem">' + esc(stem) + "</span></div>" +
      sign +
      '<div class="options" style="margin-top:.4rem">' + options + "</div>" +
      '<div class="review-body">Bạn chọn: <b>' + (typeof chosen === "number" ? "ABCD"[chosen] : "—") + "</b> · Đáp án: <b>" + "ABCD"[item.key] + "</b></div>" +
      (item.explain ? '<div class="explain"><strong>Giải thích:</strong> ' + esc(item.explain) + "</div>" : "") +
      script +
      "</div>";
  }

  function bindResult() {
    var a = getAttempt(view.examId, true);
    var exam = VNU.getExam(view.examId);
    var onlyWrong = document.getElementById("only-wrong");
    if (onlyWrong) {
      onlyWrong.addEventListener("change", function () {
        document.getElementById("review-list").innerHTML = reviewHTML(exam, a, onlyWrong.checked);
      });
    }
    viewEl.querySelectorAll("[data-self]").forEach(function (range) {
      range.addEventListener("input", function () {
        var key = range.getAttribute("data-self");
        var parts = key.split(":");
        var value = parseFloat(range.value);
        if (parts[0] === "writing") a.self.writing[parts[1]] = value;
        else a.self.speaking[parts.slice(1).join(":")] = value;
        var valEl = viewEl.querySelector('[data-selfval="' + key.replace(/"/g, '\\"') + '"]');
        if (valEl) valEl.textContent = value.toFixed(1);
        saveStore();
        updateResultNumbers(exam, a);
      });
    });
  }

  function updateResultNumbers(exam, a) {
    var res = attemptResult(exam, a);
    if (!res) return;
    var map = {
      reading: res.skills.reading ? res.skills.reading.score : null,
      listening: res.skills.listening ? res.skills.listening.score : null,
      writing: res.skills.writing.score,
      speaking: res.skills.speaking.score,
      overall: res.overall
    };
    Object.keys(map).forEach(function (key) {
      var el = viewEl.querySelector('[data-score="' + key + '"]');
      if (el) el.textContent = typeof map[key] === "number" ? map[key].toFixed(1) : "–";
    });
    var verdict = document.getElementById("verdict");
    if (verdict) verdict.innerHTML = verdictHTML(res, exam);
  }

  /* ---------------- library ---------------- */

  function answerSheet(p) {
    var count = p.questions || 30;
    var choices = p.choices || 4;
    var letters = "ABCD".slice(0, choices).split("");
    var saved = papers[p.docId] || {};
    var cells = "";
    for (var n = 1; n <= count; n++) {
      var v = saved[n] || "";
      cells += '<label class="paper-cell"><span>' + n + '</span><select data-paper-q="' + n + '" data-paper-id="' + esc(p.docId) + '">' +
        [""].concat(letters).map(function (o) {
          return '<option value="' + o + '"' + (v === o ? " selected" : "") + ">" + (o || "–") + "</option>";
        }).join("") + "</select></label>";
    }
    return '<div class="side-card" style="margin-top:1rem"><h3>Phiếu trả lời <span>' + count + ' câu</span></h3>' +
      '<p class="muted" style="font-size:.82rem;margin-top:0">Chọn đáp án khi làm bài. Đáp án được lưu trên máy; bấm “Xem key” để đối chiếu.</p>' +
      '<div class="paper-grid">' + cells + "</div></div>";
  }

  function paperSheet(ref) {
    var saved = papers[ref.docId] || {};
    var cells = "";
    for (var n = 1; n <= 25; n++) {
      var v = saved[n] || "";
      cells += '<label class="paper-cell"><span>' + n + '</span><select data-paper-q="' + n + '" data-paper-id="' + esc(ref.docId) + '">' +
        ["", "A", "B", "C"].map(function (o) {
          return '<option value="' + o + '"' + (v === o ? " selected" : "") + ">" + (o || "–") + "</option>";
        }).join("") + "</select></label>";
    }
    return '<div class="side-card" style="margin-top:1rem"><h3>Phiếu trả lời Đọc <span>25 câu</span></h3>' +
      '<p class="muted" style="font-size:.82rem;margin-top:0">Chọn A/B/C cho từng câu rồi bấm chấm. Đáp án Reading lấy từ tài liệu mua.</p>' +
      '<div class="paper-grid">' + cells + "</div>" +
      '<div class="actions" style="margin-top:.7rem"><button class="btn btn-primary btn-sm" data-act="paper-score" data-paper="' + esc(ref.docId) + '">Chấm điểm Đọc</button>' +
      '<span class="muted" data-paper-result="' + esc(ref.docId) + '"></span></div></div>';
  }

  function scorePaper(ref) {
    var saved = papers[ref.docId] || {};
    var key = {};
    (ref.readingKey.match(/\d+\s*[A-C]/g) || []).forEach(function (part) {
      var m = part.match(/(\d+)\s*([A-C])/);
      if (m) key[Number(m[1])] = m[2];
    });
    var skip = ref.skip || [];
    var total = 25 - skip.length;
    var correct = 0, answered = 0;
    for (var n = 1; n <= 25; n++) {
      if (skip.indexOf(n) !== -1) continue;
      if (saved[n]) answered++;
      if (saved[n] && saved[n] === key[n]) correct++;
    }
    var score = Math.round((correct / total) * 100) / 10;
    var el = viewEl.querySelector('[data-paper-result="' + ref.docId + '"]');
    if (el) el.textContent = "Đúng " + correct + "/" + total + " · " + score.toFixed(1) + "/10" + (answered < total ? " · còn " + (total - answered) + " câu chưa chọn" : "");
  }

  function renderPractice() {
    var lib = VNU.library || {};
    var p = (lib.practicePapers || []).filter(function (x) { return x.id === view.practiceId; })[0];
    if (!p) { goHome(); return ""; }
    var text = (lib.purchasedText || {})[p.docId] || "";
    var audio = (p.audio || []).map(function (f, i) {
      var rel = String(f).replace(/\\/g, "/");
      if (rel.indexOf("app/") === 0) rel = rel.slice(4);
      return '<div class="audio-row"><span class="muted">Track ' + (i + 1) + '</span><audio controls preload="none" src="' + encodeURI(rel) + '"></audio></div>';
    }).join("");
    return '<div class="exam-top"><div><h1>' + esc(p.title) + "</h1>" +
        '<div class="sub">' + esc(p.skill === "reading" ? "Luyện Đọc" : "Luyện Nghe") + " · " + esc(p.note) + "</div></div>" +
        '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap">' +
          '<button class="btn btn-ghost btn-sm" data-act="practice-back">← Đề thi</button>' +
          (p.keyDocId && p.keyDocId !== p.docId ? '<button class="btn btn-soft btn-sm" data-act="open-doc" data-doc="' + esc(p.keyDocId) + '">Xem key</button>' : "") +
        "</div></div>" +
      (audio ? '<div class="side-card" style="margin-bottom:1rem"><h3>Audio</h3>' + audio + "</div>" : "") +
      '<div class="note-banner"><div>Bài luyện tham khảo: chọn đáp án bên dưới, đối chiếu key sau khi làm. Không tính vào điểm 6 đề thi mô phỏng.</div></div>' +
      '<div class="paper-body">' + paperHTML(text) + "</div>" +
      answerSheet(p);
  }

  function renderLibrary() {
    var lib = VNU.library || {};
    if (view.docId) return renderDocReader(lib);

    var docs = ((lib.purchased && lib.purchased.docs) || []).filter(function (d) { return !d.hidden; });
    var audioSets = [];
    var tabs = [
      { id: "t1", label: "Viết Task 1 · " + ((lib.writingTask1 || []).length) + " đề" },
      { id: "t2", label: "Viết Task 2 · dàn bài & mẫu" },
      { id: "speaking", label: "Nói · chủ đề & thẻ" },
      { id: "vocab", label: "Từ vựng · " + ((lib.vocab || []).length) },
      { id: "notes", label: "Sổ tay · " + ((lib.notes || []).length) }
    ];
    var html = '<div class="exam-top"><div><h1>Thư viện học liệu</h1>' +
      '<div class="sub">Đề, bài mẫu, từ vựng, sổ tay và toàn bộ tài liệu bạn đã mua — tra cứu offline ngay trong app.</div></div></div>';
    html += '<div class="subtabs">' + tabs.map(function (t) {
      return '<button class="subtab ' + (view.libTab === t.id ? "active" : "") + '" data-libtab="' + t.id + '">' + esc(t.label) + "</button>";
    }).join("") + "</div>";

    if (view.libTab === "t2") html += libraryTask2(lib.writingTask2);
    else if (view.libTab === "speaking") html += librarySpeaking(lib.speaking);
    else if (view.libTab === "vocab") html += libraryVocab(lib.vocab || []);
    else if (view.libTab === "notes") html += libraryNotes(lib.notes || []);
    else html += libraryTask1(lib.writingTask1 || []);
    return html;
  }

  function skillBadge(skill) {
    var map = { reading: "Đọc", listening: "Nghe", writing: "Viết", speaking: "Nói", vocab: "Từ vựng", exam: "Đề", reference: "Tham khảo" };
    return map[skill] || "Tài liệu";
  }

  function renderDocReader(lib) {
    var p = lib.purchased || {};
    var doc = (p.docs || []).filter(function (d) { return d.id === view.docId; })[0];
    if (!doc) { view.docId = null; return renderLibrary(); }
    var text = (lib.purchasedText || {})[doc.id] || "";
    var ref = (lib.referencePapers || []).filter(function (r) { return r.docId === doc.id; })[0];
    var href = encodeURI("../" + String(doc.file).replace(/\\/g, "/"));
    return '<div class="exam-top"><div><h1>' + esc(doc.title) + "</h1>" +
        '<div class="sub">' + esc(doc.group) + " · " + esc(skillBadge(doc.skill)) + " · " + doc.chars.toLocaleString("vi-VN") + " ký tự</div></div>" +
        '<div class="actions" style="display:flex;gap:.5rem;flex-wrap:wrap">' +
          '<button class="btn btn-ghost btn-sm" data-act="doc-back">' + (view.docBack === "home" ? "← Đề thi" : "← Danh sách") + "</button>" +
          '<a class="btn btn-soft btn-sm" href="' + href + '" target="_blank" rel="noopener">Mở file gốc</a>' +
        "</div></div>" +
      '<div class="note-banner"><div>' + (doc.note ? "<strong>Lưu ý:</strong> " + esc(doc.note) + "<br>" : "") + "Bản text được trích tự động từ file gốc để tra cứu nhanh. Với đề có hình/biểu đồ, hãy mở <strong>file gốc</strong> để xem đúng hình.</div></div>" +
      '<div class="paper-body">' + paperHTML(text) + "</div>" +
      (ref ? paperSheet(ref) : "");
  }

  function docListHTML(lib) {
    var p = lib.purchased || {};
    var docs = (p.docs || []).filter(function (d) { return !d.hidden; }).slice();
    var audioSets = [];
    var q = (view.docQuery || "").toLowerCase().trim();
    var group = view.docGroup || "all";
    function match(item) {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (item.title + " " + item.group + " " + (item.file || "")).toLowerCase().indexOf(q) !== -1;
    }
    var html = "";
    if (group === "all" || group === "Nghe") {
      var sets = audioSets.filter(match);
      if (sets.length) {
        html += '<div class="section-head"><h2>Audio gốc</h2><span class="muted">' + sets.length + " bộ</span></div><div class=\"doc-grid\">";
        html += sets.map(function (s) {
          return '<article class="doc-card"><div class="chips"><span class="badge gray">Nghe</span><span class="badge gray">Audio</span></div>' +
            "<h3>" + esc(s.title) + "</h3>" +
            s.files.map(function (f, i) {
              var rel = String(f).replace(/\\/g, "/");
              if (rel.indexOf("app/") === 0) rel = rel.slice(4);
              else rel = "../" + rel;
              var src = encodeURI(rel);
              return '<div class="audio-row"><span class="muted">Track ' + (i + 1) + '</span><audio controls preload="none" src="' + src + '"></audio></div>';
            }).join("") + "</article>";
        }).join("") + "</div>";
      }
    }
    var list = docs.filter(match);
    html += '<div class="section-head"><h2>Tài liệu &amp; bài luyện</h2><span class="muted">' + list.length + " tài liệu</span></div>";
    if (!list.length) return html + '<p class="muted">Không tìm thấy tài liệu phù hợp.</p>';
    html += '<div class="doc-grid">' + list.map(function (d) {
      var href = encodeURI("../" + String(d.file).replace(/\\/g, "/"));
      return '<article class="doc-card"><div class="chips"><span class="badge gray">' + esc(d.group) + '</span><span class="badge gray">' + esc(skillBadge(d.skill)) + "</span></div>" +
        "<h3>" + esc(d.title) + "</h3>" +
        '<div class="meta">' + esc(d.ext.toUpperCase()) + " · " + d.chars.toLocaleString("vi-VN") + " ký tự</div>" +
        (d.note ? '<div class="muted" style="font-size:.78rem">' + esc(d.note) + "</div>" : "") +
        '<div class="spacer"></div><div class="actions">' +
          '<button class="btn btn-primary btn-sm" data-act="open-doc" data-doc="' + esc(d.id) + '">Đọc trong app</button>' +
          '<a class="btn btn-ghost btn-sm" href="' + href + '" target="_blank" rel="noopener">File gốc</a>' +
        "</div></article>";
    }).join("") + "</div>";
    return html;
  }

  function libraryDocs(lib) {
    var p = lib.purchased || {};
    var groups = ["all"].concat([...new Set((p.docs || []).map(function (d) { return d.group; }))]);
    var html = '<div class="doc-toolbar"><input id="doc-search" class="doc-search" type="search" placeholder="Tìm tài liệu, kỹ năng, tên file…" value="' + esc(view.docQuery) + '">' +
      '<div class="chips">' + groups.map(function (g) {
        return '<button class="subtab ' + (view.docGroup === g ? "active" : "") + '" data-doc-group="' + esc(g) + '">' + esc(g === "all" ? "Tất cả" : g) + "</button>";
      }).join("") + "</div></div>" +
      '<div id="doc-list">' + docListHTML(lib) + "</div>";
    return html;
  }

  function libraryVocab(words) {
    if (!words.length) return '<p class="muted">Chưa có dữ liệu từ vựng.</p>';
    return '<div class="doc-toolbar"><input id="vocab-search" class="doc-search" type="search" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt…" value="' + esc(view.vocabQuery) + '"></div>' +
      '<div id="vocab-card">' + vocabCardHTML(words) + '</div>' +
      '<div id="vocab-list">' + vocabListHTML(words) + "</div>";
  }

  function filteredVocab(words) {
    var q = (view.vocabQuery || "").toLowerCase().trim();
    if (!q) return words;
    return words.filter(function (w) {
      return (w.w + " " + w.vi + " " + w.pos).toLowerCase().indexOf(q) !== -1;
    });
  }

  function vocabCardHTML(words) {
    var list = filteredVocab(words);
    if (!list.length) return "";
    var w = list[0];
    if (view.vocabPick) {
      var picked = list.filter(function (x) { return x.n === view.vocabPick; })[0];
      if (picked) w = picked;
    }
    return '<div class="vocab-card"><div class="k">Flashcard</div><div class="word">' + esc(w.w) + "</div>" +
      '<div class="muted">' + esc(w.pos) + " · " + esc(w.ipa) + "</div>" +
      '<div class="meaning hidden" data-vocab-meaning>' + esc(w.vi) + "</div>" +
      '<div class="actions"><button class="btn btn-soft btn-sm" data-act="vocab-reveal">Hiện nghĩa</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="vocab-random">Từ khác</button></div></div>';
  }

  function vocabListHTML(words) {
    var list = filteredVocab(words);
    if (!list.length) return '<p class="muted">Không tìm thấy từ phù hợp.</p>';
    return '<div class="section-head"><h2>Danh sách từ</h2><span class="muted">' + list.length + " từ</span></div>" +
      '<div class="vocab-list">' + list.slice(0, 300).map(function (w) {
        return '<div class="vocab-row"><div><b>' + esc(w.w) + '</b> <span class="muted">' + esc(w.pos) + " " + esc(w.ipa) + "</span></div><div>" + esc(w.vi) + "</div></div>";
      }).join("") + "</div>" +
      (list.length > 300 ? '<p class="muted">Đang hiện 300 từ đầu. Gõ vào ô tìm kiếm để lọc tiếp.</p>' : "");
  }

  function libraryNotes(notes) {
    if (!notes.length) return '<p class="muted">Chưa có ghi chú.</p>';
    return notes.map(function (n) {
      return '<details class="acc"><summary><span>' + esc(n.title) + '</span><span class="badge gray">' + esc(skillBadge(n.skill)) + "</span></summary>" +
        '<div class="acc-body"><pre class="doc-text note-text">' + esc(n.body) + "</pre></div></details>";
    }).join("");
  }

  function libraryTask1(items) {
    if (!items.length) return '<p class="muted">Chưa có dữ liệu.</p>';
    return items.map(function (item) {
      var saved = libStore.t1[item.id] || "";
      var n = wordCount(saved);
      return '<details class="acc"><summary><span>' + esc(item.title) + '</span><span class="badge gray">≥ ' + item.minWords + " từ</span></summary>" +
        '<div class="acc-body"><div class="prompt">' + esc(item.prompt) + "</div>" +
        '<textarea class="write" data-libwrite="t1" data-lib-id="' + esc(item.id) + '" placeholder="Viết bài của bạn…">' + esc(saved) + "</textarea>" +
        '<div class="wordbar"><span>Đã viết <b class="count ' + (n >= item.minWords ? "ok" : "low") + '" data-libcount="' + esc(item.id) + '">' + n + "</b> từ</span><span>· tối thiểu " + item.minWords + "</span></div>" +
        '<details class="sample-wrap"><summary>Xem bài mẫu</summary><div class="sample">' + esc(item.sample) + "</div></details>" +
        "</div></details>";
    }).join("");
  }

  function libraryTask2(task2) {
    if (!task2) return '<p class="muted">Chưa có dữ liệu.</p>';
    var html = '<div class="section-head"><h2>Dàn bài theo dạng</h2></div><div class="guide-grid">' +
      task2.formats.map(function (format) {
        return '<div class="guide-card"><h3>' + esc(format.title) + "</h3>" +
          format.steps.map(function (step) {
            return '<p style="margin:.5rem 0 .15rem"><strong>' + esc(step.label) + "</strong></p><ul>" +
              step.lines.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul>";
          }).join("") +
          '<p class="muted" style="font-size:.82rem;margin-top:.6rem"><strong>Lưu ý:</strong> ' + format.tips.map(esc).join(" ") + "</p></div>";
      }).join("") + "</div>";

    html += '<div class="section-head"><h2>Đề mẫu &amp; bài viết tham khảo</h2></div>';
    html += task2.samples.map(function (item) {
      var saved = libStore.t2[item.id] || "";
      var n = wordCount(saved);
      return '<details class="acc"><summary><span>' + esc(item.title) + '</span><span class="badge gray">≥ ' + item.minWords + " từ</span></summary>" +
        '<div class="acc-body"><div class="prompt">' + esc(item.prompt) + "</div>" +
        '<textarea class="write" data-libwrite="t2" data-lib-id="' + esc(item.id) + '" placeholder="Viết bài của bạn…">' + esc(saved) + "</textarea>" +
        '<div class="wordbar"><span>Đã viết <b class="count ' + (n >= item.minWords ? "ok" : "low") + '" data-libcount="' + esc(item.id) + '">' + n + "</b> từ</span><span>· tối thiểu " + item.minWords + "</span></div>" +
        '<details class="sample-wrap"><summary>Xem bài mẫu</summary><div class="sample">' + esc(item.sample) + "</div></details>" +
        "</div></details>";
    }).join("");
    return html;
  }

  function librarySpeaking(speaking) {
    if (!speaking) return '<p class="muted">Chưa có dữ liệu.</p>';
    var html = '<div class="note-banner"><div><strong>Phân biệt format:</strong> VNU B1 Nói <strong>2 phần / 8 phút</strong> (Part 1 + cue card) — các đề trong app đang luyện đúng format này. Phần “3 phần” dưới đây là chủ đề mở rộng theo VSTEP, chỉ dùng luyện thêm.</div></div>' +
      '<div class="section-head"><h2>Chủ đề mở rộng (VSTEP 3 phần – tham khảo)</h2></div>';
    html += speaking.topics.map(function (topic) {
      var qa = topic.part1.map(function (item, i) {
        return '<div class="speak-q"><div class="q">' + (i + 1) + ". " + esc(item.q) + "</div>" +
          '<details class="sample-wrap"><summary>Gợi ý trả lời</summary><div class="sample">' + esc(item.a) + "</div></details></div>";
      }).join("");
      var part2 = (topic.part2 || []).map(function (card) {
        return '<div class="speak-q"><div class="q">' + esc(card.title) + "</div>" +
          '<div class="muted" style="font-size:.86rem">' + esc(card.prompt) + "</div>" +
          '<ul class="checklist">' + card.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
          '<details class="sample-wrap"><summary>Bài nói mẫu</summary><div class="sample">' + esc(card.sample) + "</div></details></div>";
      }).join("");
      var part3 = topic.part3.map(function (item, i) {
        return '<div class="speak-q"><div class="q">' + (i + 1) + ". " + esc(item.q) + "</div>" +
          '<details class="sample-wrap"><summary>Gợi ý trả lời</summary><div class="sample">' + esc(item.a) + "</div></details></div>";
      }).join("");
      return '<details class="acc"><summary><span>' + esc(topic.title) + '</span><span class="badge gray">VSTEP 3 phần</span></summary>' +
        '<div class="acc-body"><h3 style="font-size:.9rem">Part 1 · Social interaction</h3>' + qa +
        '<h3 style="font-size:.9rem;margin-top:.8rem">Part 2 · Cue card</h3>' + part2 +
        '<h3 style="font-size:.9rem;margin-top:.8rem">Part 3 · Discussion</h3>' + part3 +
        "</div></details>";
    }).join("");

    html += '<div class="section-head"><h2>Thẻ gợi ý luyện nói</h2><span class="muted">' + speaking.cards.length + " thẻ</span></div>";
    html += '<div class="card-grid">' + speaking.cards.map(function (card) {
      return '<div class="speak-q"><div class="q">' + esc(card.title) + "</div>" +
        '<div class="muted" style="font-size:.86rem;margin:.2rem 0">' + esc(card.prompt) + "</div>" +
        '<ul class="checklist">' + card.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
        '<details class="sample-wrap"><summary>Bài nói mẫu</summary><div class="sample">' + esc(card.sample) + "</div></details></div>";
    }).join("") + "</div>";
    return html;
  }

  function bindLibrary() {
    var docSearch = document.getElementById("doc-search");
    if (docSearch) {
      docSearch.addEventListener("input", function () {
        view.docQuery = docSearch.value;
        var list = document.getElementById("doc-list");
        if (list) list.innerHTML = docListHTML(VNU.library || {});
      });
    }
    viewEl.querySelectorAll("[data-paper-q]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var id = sel.getAttribute("data-paper-id");
        var n = sel.getAttribute("data-paper-q");
        papers[id] = papers[id] || {};
        papers[id][n] = sel.value;
        savePapers();
      });
    });
    var vocabSearch = document.getElementById("vocab-search");
    if (vocabSearch) {
      vocabSearch.addEventListener("input", function () {
        view.vocabQuery = vocabSearch.value;
        var words = (VNU.library && VNU.library.vocab) || [];
        var list = document.getElementById("vocab-list");
        if (list) list.innerHTML = vocabListHTML(words);
        var card = document.getElementById("vocab-card");
        if (card) card.innerHTML = vocabCardHTML(words);
      });
    }
    viewEl.querySelectorAll("[data-libwrite]").forEach(function (area) {
      area.addEventListener("input", function () {
        var bucket = area.getAttribute("data-libwrite");
        var id = area.getAttribute("data-lib-id");
        libStore[bucket][id] = area.value;
        var counter = viewEl.querySelector('[data-libcount="' + id + '"]');
        if (counter) {
          var n = wordCount(area.value);
          counter.textContent = n;
          counter.classList.toggle("ok", n >= 80);
          counter.classList.toggle("low", n < 80);
        }
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveLib, 400);
      });
    });
  }

  /* ---------------- guide ---------------- */

  function renderGuide() {
    var errors = VNU.validateAll();
    return '<div class="exam-top"><div><h1>Hướng dẫn &amp; cách chấm</h1>' +
      '<div class="sub">Cấu trúc đề VNU Tests tiếng Anh Bậc 3 (B1), cách app chấm điểm và nguồn tài liệu.</div></div></div>' +
      '<div class="guide-grid">' +
        '<div class="guide-card"><h3>Cấu trúc đề Bậc 3</h3><table class="fmt"><tbody>' +
          "<tr><td><strong>Đọc</strong></td><td>25 câu · 40 phút</td></tr>" +
          "<tr><td><strong>Nghe</strong></td><td>20 câu · ~25 phút · nghe 2 lần</td></tr>" +
          "<tr><td><strong>Viết</strong></td><td>2 bài · 40 phút</td></tr>" +
          "<tr><td><strong>Nói</strong></td><td>2 phần · 8 phút</td></tr>" +
        "</tbody></table><p class=\"muted\" style=\"font-size:.82rem;margin-top:.6rem\">Điểm mỗi kỹ năng theo thang 10; điểm tổng là trung bình 4 kỹ năng. Đạt khi tổng ≥ 6.0 và không kỹ năng nào &lt; 2.0.</p></div>" +
        '<div class="guide-card"><h3>Cách app chấm</h3><ul>' +
          "<li>Đọc và Nghe: mỗi câu đúng 1 điểm, quy về thang 10 theo tỉ lệ đúng/tổng.</li>" +
          "<li>Viết và Nói: app không chấm ngôn ngữ tự động. Bạn tự chấm 0–10 theo rubric; mặc định 6.0.</li>" +
          "<li>Điểm tổng = trung bình các kỹ năng có điểm. Đề nâng cao không có Nghe nên chỉ tính 3 kỹ năng.</li>" +
          "<li>Đáp án và giải thích hiện ở trang kết quả, không hiện trong lúc làm bài.</li>" +
        "</ul></div>" +
        '<div class="guide-card"><h3>Mẹo làm bài</h3><ul>' +
          "<li><strong>Đọc Part 1 (biển báo):</strong> đọc kỹ từ khoá — only, free, until, without, selected — vì đáp án sai thường đổi một từ này.</li>" +
          "<li><strong>Đọc Part 2 (cloze):</strong> đọc cả câu trước khi chọn; kiểm tra loại từ và giới từ đi kèm.</li>" +
          "<li><strong>Nghe Part 1–2:</strong> đọc câu hỏi trước khi nghe, ghi nhanh con số/tên riêng; đáp án thường được nói lại bằng từ đồng nghĩa.</li>" +
          "<li><strong>Viết Task 1:</strong> đủ 80 từ, bám đủ các gợi ý, có lời chào/kết nếu là thư.</li>" +
          "<li><strong>Nói:</strong> trả lời 2–3 câu cho mỗi ý, dùng thì quá khứ khi kể lại trải nghiệm.</li>" +
        "</ul></div>" +
        '<div class="guide-card"><h3>Nguồn tài liệu</h3><ul>' +
          "<li>Đề minh họa Bậc 3, 4, 5: PDF công bố của Trường Đại học Ngoại ngữ – ĐHQGHN (2024).</li>" +
          "<li>13 đề Writing Task 1, dàn bài Task 2, chủ đề Nói: tài liệu ôn thi B1 do bạn cung cấp.</li>" +
          "<li>Năm đề luyện Bậc 3: app biên soạn đúng form và độ khó B1, ghi rõ “Tự biên soạn”.</li>" +
          "<li>Audio: tổng hợp bằng giọng đọc máy từ lời thoại app viết, khớp câu hỏi và đáp án.</li>" +
        "</ul></div>" +
        '<div class="guide-card"><h3>Dữ liệu &amp; kiểm tra</h3><p style="font-size:.9rem">Toàn bộ đề nằm trong <code>app/assets/js/data/</code>. Thêm đề mới bằng cách tạo file theo cùng cấu trúc rồi khai báo trong <code>index.html</code>.</p>' +
          "<p style=\"font-size:.9rem\">Kiểm tra dữ liệu hiện tại: <strong>" + (errors.length ? errors.length + " lỗi" : "0 lỗi") + "</strong>.</p>" +
          '<p class="muted" style="font-size:.82rem">Tiến độ lưu trong localStorage của trình duyệt. Đổi trình duyệt hoặc xoá dữ liệu trang sẽ mất tiến độ.</p></div>' +
      "</div>";
  }

  /* ---------------- actions ---------------- */

  document.addEventListener("click", function (event) {
    var nav = event.target.closest("[data-nav]");
    if (nav) {
      event.preventDefault();
      var target = nav.getAttribute("data-nav");
      if (target === "home") goHome();
      else if (target === "library") goLibrary(nav.getAttribute("data-libtab"));
      else if (target === "guide") goGuide();
      return;
    }

    var tab = event.target.closest("[data-goto]");
    if (tab) {
      if (!current) return;
      current.section = tab.getAttribute("data-goto");
      render();
      return;
    }

    var libtab = event.target.closest("[data-libtab]");
    if (libtab) {
      view.libTab = libtab.getAttribute("data-libtab");
      view.docId = null;
      render();
      return;
    }

    var docGroup = event.target.closest("[data-doc-group]");
    if (docGroup) {
      view.docGroup = docGroup.getAttribute("data-doc-group");
      render();
      return;
    }

    var act = event.target.closest("[data-act]");
    if (!act) return;
    var action = act.getAttribute("data-act");

    if (action === "open") {
      openExam(act.getAttribute("data-exam"));
    } else if (action === "result") {
      openResult(act.getAttribute("data-exam"));
    } else if (action === "retry") {
      var examId = act.getAttribute("data-exam");
      if (window.confirm("Xoá bài làm hiện tại của đề này và bắt đầu lại?")) resetAttempt(examId);
    } else if (action === "reset") {
      if (window.confirm("Xoá toàn bộ bài làm của đề này?")) resetAttempt(act.getAttribute("data-exam"));
    } else if (action === "submit") {
      submitExam();
    } else if (action === "home") {
      goHome();
    } else if (action === "jump") {
      jumpTo(act.getAttribute("data-target"));
    } else if (action === "flag") {
      toggleFlag(act.getAttribute("data-key"));
    } else if (action === "tts") {
      speakAudio(act.getAttribute("data-audio"));
    } else if (action === "retry-wrong") {
      retryWrong(act.getAttribute("data-exam"));
    } else if (action === "open-practice") {
      view = { name: "practice", practiceId: act.getAttribute("data-practice"), libTab: "t1", docId: null, docGroup: "all", docQuery: "", vocabQuery: "" };
      render();
    } else if (action === "practice-back") {
      goHome();
    } else if (action === "paper-score") {
      var pid = act.getAttribute("data-paper");
      var ref = ((VNU.library && VNU.library.referencePapers) || []).filter(function (r) { return r.docId === pid; })[0];
      if (ref) scorePaper(ref);
    } else if (action === "open-doc") {
      view = { name: "library", libTab: "docs", docId: act.getAttribute("data-doc"), docBack: view.name, docGroup: "all", docQuery: "", vocabQuery: "" };
      render();
    } else if (action === "doc-back") {
      if (view.docBack === "home") { goHome(); return; }
      view.docId = null;
      render();
    } else if (action === "vocab-reveal") {
      var meaning = viewEl.querySelector("[data-vocab-meaning]");
      if (meaning) meaning.classList.toggle("hidden");
    } else if (action === "vocab-random") {
      var pool = filteredVocab((VNU.library && VNU.library.vocab) || []);
      if (pool.length) {
        view.vocabPick = pool[Math.floor(Math.random() * pool.length)].n;
        var card = document.getElementById("vocab-card");
        if (card) card.innerHTML = vocabCardHTML((VNU.library && VNU.library.vocab) || []);
      }
    } else if (action === "rec-start") {
      startRecording();
    } else if (action === "rec-stop") {
      stopRecording();
    } else if (action === "rec-remove") {
      var index = parseInt(act.getAttribute("data-index"), 10);
      if (recordings[index]) {
        URL.revokeObjectURL(recordings[index].url);
        recordings.splice(index, 1);
        var list = viewEl.querySelector("[data-rec-list]");
        if (list) list.innerHTML = renderRecordings();
      }
    }
  });

  document.addEventListener("change", function (event) {
    var input = event.target.closest("[data-answer]");
    if (!input || !current) return;
    var key = input.getAttribute("data-answer");
    var parts = key.split(":");
    var sectionName = parts[0];
    var n = parseInt(parts[1], 10);
    var a = getAttempt(current.examId, true);
    var value = parseInt(input.value, 10);
    a.answers[key] = value;
    saveStore();

    var item = viewEl.querySelector('[data-item="' + key + '"]');
    if (item) {
      item.querySelectorAll(".opt").forEach(function (opt) {
        var radio = opt.querySelector("input");
        opt.classList.toggle("sel", radio && parseInt(radio.value, 10) === value);
      });
    }
    var gap = viewEl.querySelector('.gap[data-target="item-' + sectionName + "-" + n + '"]');
    if (gap) {
      gap.textContent = "ABCD"[value];
      gap.classList.add("filled");
    }
    var gridBtn = viewEl.querySelector('[data-ag="' + key + '"]');
    if (gridBtn) gridBtn.classList.add("answered");

    var exam = VNU.getExam(current.examId);
    var counts = VNU.countAnswered(exam, a.answers);
    var progress = viewEl.querySelector("[data-progress]");
    if (progress) progress.textContent = "Đã trả lời " + counts.answered + "/" + counts.total + " câu Đọc + Nghe";
    var tab = viewEl.querySelector('[data-goto="' + sectionName + '"]');
    if (tab && sectionDone(exam, a, sectionName)) tab.classList.add("done");
  });

  function jumpTo(target) {
    if (!target) return;
    var el = document.getElementById(target);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash");
    setTimeout(function () { el.classList.remove("flash"); }, 900);
  }

  function toggleFlag(key) {
    var a = getAttempt(current.examId, true);
    a.flags[key] = !a.flags[key];
    saveStore();
    var item = viewEl.querySelector('[data-item="' + key + '"]');
    if (item) item.classList.toggle("flagged", !!a.flags[key]);
    var btn = viewEl.querySelector('[data-act="flag"][data-key="' + key + '"]');
    if (btn) {
      btn.classList.toggle("on", !!a.flags[key]);
      btn.textContent = a.flags[key] ? "★ Đã đánh dấu" : "☆ Đánh dấu xem lại";
    }
    var gridBtn = viewEl.querySelector('[data-ag="' + key + '"]');
    if (gridBtn) gridBtn.classList.toggle("flagged", !!a.flags[key]);
  }

  function submitExam() {
    if (!current) return;
    var exam = VNU.getExam(current.examId);
    var a = getAttempt(current.examId, true);
    var counts = VNU.countAnswered(exam, a.answers);
    var missing = counts.total - counts.answered;
    if (missing > 0) {
      if (!window.confirm("Còn " + missing + " câu trắc nghiệm chưa trả lời. Vẫn nộp bài?")) return;
    }
    a.submitted = true;
    a.submittedAt = Date.now();
    saveStore();
    view = { name: "result", examId: current.examId };
    current = null;
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function retryWrong(examId) {
    var exam = VNU.getExam(examId);
    var a = getAttempt(examId, true);
    var res = attemptResult(exam, a);
    if (!res) return;
    var wrong = [];
    ["reading", "listening"].forEach(function (name) {
      var skill = res.skills[name];
      if (!skill) return;
      skill.rows.forEach(function (row) {
        if (!row.correct) {
          delete a.answers[name + ":" + row.n];
          wrong.push({ section: name, n: row.n });
        }
      });
      a.locked[name] = false;
    });
    if (!wrong.length) {
      toast("Bạn không có câu trắc nghiệm nào sai. Giỏi quá!");
      return;
    }
    a.submitted = false;
    delete a.submittedAt;
    saveStore();
    current = { examId: examId, section: wrong[0].section };
    view = { name: "exam" };
    render();
    toast("Đã xoá đáp án " + wrong.length + " câu sai. Làm lại các câu đó nhé.");
  }

  /* ---------------- TTS ---------------- */

  var scriptIndex = null;

  function buildScriptIndex() {
    var index = {};
    VNU.exams.forEach(function (exam) {
      var sec = exam.sections.listening;
      if (!sec) return;
      (sec.parts || []).forEach(function (part) {
        if (part.audio && part.script) index[part.audio] = part.script;
        (part.items || []).forEach(function (item) {
          if (item.audio && item.script) index[item.audio] = item.script;
        });
      });
    });
    return index;
  }

  function speakAudio(key) {
    if (!window.speechSynthesis) {
      toast("Trình duyệt không hỗ trợ đọc bằng giọng máy.");
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      toast("Đã dừng đọc.");
      return;
    }
    if (!scriptIndex) scriptIndex = buildScriptIndex();
    var lines = scriptIndex[key];
    if (!lines || !lines.length) {
      toast("Không tìm thấy lời thoại cho phần này.");
      return;
    }
    var voices = window.speechSynthesis.getVoices();
    var en = voices.filter(function (v) { return /^en/i.test(v.lang); });
    var female = en.filter(function (v) { return /zira|female|samantha|karen/i.test(v.name); })[0] || en[0];
    var male = en.filter(function (v) { return /david|male|alex|daniel/i.test(v.name); })[0] || en[0];
    var i = 0;
    toast("Đang đọc lời thoại… bấm lại để dừng.");
    function next() {
      if (i >= lines.length) return;
      var line = lines[i++];
      var utter = new SpeechSynthesisUtterance(line.t);
      utter.lang = "en-US";
      utter.rate = 0.95;
      var voice = line.s === "Man" ? male : female;
      if (voice) utter.voice = voice;
      utter.onend = next;
      window.speechSynthesis.speak(utter);
    }
    next();
  }

  /* ---------------- timer ---------------- */

  function updateClockUI() {
    if (view.name !== "exam" || !current) return;
    var exam = VNU.getExam(current.examId);
    var a = getAttempt(current.examId);
    if (!exam || !a) return;
    var section = current.section;
    var left = typeof a.time[section] === "number" ? a.time[section] : sectionMinutes(exam, section) * 60;
    clockEl.textContent = VNU.fmtClock(left);
    clockEl.classList.toggle("danger", left <= 60);
    viewEl.querySelectorAll("[data-timer]").forEach(function (el) {
      var name = el.getAttribute("data-timer");
      el.textContent = VNU.fmtClock(a.time[name]);
    });
  }

  setInterval(function () {
    if (view.name !== "exam" || !current) return;
    var exam = VNU.getExam(current.examId);
    var a = getAttempt(current.examId);
    if (!exam || !a || a.submitted) return;
    var section = current.section;
    var sec = exam.sections[section];
    if (!sec) return;
    if (a.locked[section]) { updateClockUI(); return; }
    if (typeof a.time[section] !== "number") a.time[section] = Math.round(sec.minutes * 60);
    if (a.time[section] <= 0) {
      a.locked[section] = true;
      saveStore();
      toast("Hết giờ phần " + LABELS[section] + ". Phần này đã được khoá.");
      render();
      return;
    }
    a.time[section] -= 1;
    if (a.time[section] === 0) {
      a.locked[section] = true;
      saveStore();
      toast("Hết giờ phần " + LABELS[section] + ". Phần này đã được khoá.");
      render();
      return;
    }
    updateClockUI();
    if (a.time[section] % 10 === 0) saveStore();
  }, 1000);

  /* ---------------- boot ---------------- */

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      clearTimeout(saveTimer);
      saveStore();
      saveLib();
    }
  });

  window.addEventListener("beforeunload", function () {
    saveStore();
    saveLib();
  });

  render();
})();
