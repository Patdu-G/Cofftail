/* Cofftail site behaviour (needs bootstrap.bundle loaded first).
   Open/closed status, today's hours, header Day/Night theme, offcanvas helpers,
   back-to-top, toast, booking inquiry -> WhatsApp, loyalty demo sign-up, menu search/filter. */
(function () {
  "use strict";

  var WA_NUMBER = "639954433201";

  /* ---------- Hours (Google Maps, Dec 2026) ----------
     Minutes from midnight of the opening day; a close past 1440 runs into the next day.
     Index = JS weekday (0 = Sunday). */
  var HOURS = {
    0: { open: 720, close: 1440 },  // Sun 12 PM – 12 AM
    1: { open: 720, close: 1440 },  // Mon
    2: { open: 720, close: 1440 },  // Tue
    3: { open: 720, close: 1440 },  // Wed
    4: { open: 720, close: 1470 },  // Thu 12 PM – 12:30 AM
    5: { open: 720, close: 1440 },  // Fri
    6: { open: 750, close: 1440 }   // Sat 12:30 PM – 12 AM
  };
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function manilaNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    return {
      day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday),
      minutes: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10)
    };
  }

  function fmt(mins) {
    var m = mins % 1440, h = Math.floor(m / 60), min = m % 60;
    return (h % 12 === 0 ? 12 : h % 12) + (min ? ":" + String(min).padStart(2, "0") : "") + " " + (h < 12 ? "AM" : "PM");
  }

  function computeStatus(now) {
    var today = HOURS[now.day], yesterday = HOURS[(now.day + 6) % 7];
    if (yesterday.close > 1440 && now.minutes < yesterday.close - 1440) return { open: true, text: "Open now · until " + fmt(yesterday.close) };
    if (now.minutes >= today.open && now.minutes < today.close) return { open: true, text: "Open now · until " + fmt(today.close) };
    if (now.minutes < today.open) return { open: false, text: "Closed · opens " + fmt(today.open) };
    return { open: false, text: "Closed · opens " + fmt(HOURS[(now.day + 1) % 7].open) };
  }

  function renderStatus() {
    var now = manilaNow(), status = computeStatus(now);
    document.querySelectorAll("[data-status]").forEach(function (el) {
      el.classList.toggle("is-open", status.open);
      el.classList.toggle("is-closed", !status.open);
      var t = el.querySelector("[data-status-text]");
      if (t) t.textContent = status.text;
    });
    document.querySelectorAll("[data-hours] tr[data-day]").forEach(function (row) {
      var d = Number(row.getAttribute("data-day")), isToday = d === now.day;
      row.classList.toggle("is-today", isToday);
      row.querySelector("th").textContent = (isToday ? "Today · " : "") + DAY_NAMES[d];
      if (isToday) row.setAttribute("aria-current", "date"); else row.removeAttribute("aria-current");
    });
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById("site-toast");
  function toast(msg) {
    if (!toastEl || !window.bootstrap) return;
    toastEl.querySelector("[data-toast-text]").textContent = msg;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 5000 }).show();
  }

  /* ---------- Offcanvas drawer helpers ---------- */
  var drawer = document.getElementById("drawer");
  var toggle = document.querySelector('[data-bs-target="#drawer"]');
  if (drawer && toggle && window.bootstrap) {
    var oc = bootstrap.Offcanvas.getOrCreateInstance(drawer);
    var pendingTarget = null;
    drawer.addEventListener("show.bs.offcanvas", function () { toggle.setAttribute("aria-expanded", "true"); });
    drawer.addEventListener("hidden.bs.offcanvas", function () {
      toggle.setAttribute("aria-expanded", "false");
      if (pendingTarget) {
        var t = pendingTarget;
        pendingTarget = null;
        // Defer: Bootstrap's data-api refocuses the toggle on "hidden" after this handler runs
        setTimeout(function () {
          history.pushState(null, "", "#" + t.id);
          if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1");
          t.focus({ preventScroll: true });
          t.scrollIntoView();
        }, 0);
      } else {
        toggle.focus();
      }
    });
    // In-page links: close first, then scroll (Bootstrap locks body scroll while open)
    drawer.querySelectorAll("a[data-drawer-link]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.querySelector(a.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        pendingTarget = target;
        oc.hide();
      });
    });
    window.matchMedia("(min-width: 992px)").addEventListener("change", function (mq) {
      if (mq.matches) oc.hide();
    });
  }

  /* ---------- Header follows the Day/Night theme of the section under it ---------- */
  var header = document.querySelector(".site-header");
  var themed = Array.prototype.slice.call(document.querySelectorAll("main [data-theme], .site-footer"))
    .filter(function (el) { return !el.parentElement.closest("main [data-theme]"); });
  var toTop = document.querySelector("[data-to-top]");

  function onScroll() {
    if (header) {
      var y = header.getBoundingClientRect().bottom + 1, theme = "day";
      for (var i = 0; i < themed.length; i++) {
        var r = themed[i].getBoundingClientRect();
        if (r.top <= y && r.bottom > y) { theme = themed[i].getAttribute("data-theme") || "day"; break; }
      }
      if (header.getAttribute("data-theme") !== theme) {
        header.setAttribute("data-theme", theme);
        header.setAttribute("data-bs-theme", theme === "night" ? "dark" : "light");
      }
    }
    if (toTop) toTop.classList.toggle("d-none", window.scrollY < 800);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0 });
      var skip = document.querySelector(".brand");
      if (skip) skip.focus({ preventScroll: true });
    });
  }

  /* ---------- Form helpers (Bootstrap validation + aria-invalid) ---------- */
  function validate(form) {
    var ok = form.checkValidity();
    form.classList.add("was-validated");
    form.querySelectorAll("input, select, textarea").forEach(function (f) {
      if (f.willValidate) f.setAttribute("aria-invalid", f.validity.valid ? "false" : "true");
    });
    if (!ok) {
      var first = form.querySelector(":invalid");
      if (first) first.focus();
    }
    return ok;
  }
  // Keep aria-invalid in sync once a form has been validated
  document.addEventListener("input", function (e) {
    var f = e.target.form;
    if (f && f.classList.contains("was-validated") && e.target.willValidate) {
      e.target.setAttribute("aria-invalid", e.target.validity.valid ? "false" : "true");
    }
  });
  document.addEventListener("change", function (e) {
    var f = e.target.form;
    if (f && f.classList.contains("was-validated") && e.target.willValidate) {
      e.target.setAttribute("aria-invalid", e.target.validity.valid ? "false" : "true");
    }
  });
  function manilaDateISO(offsetDays) {
    var d = new Date(Date.now() + (offsetDays || 0) * 864e5);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(d); // YYYY-MM-DD
  }
  function prettyDate(iso) {
    var p = iso.split("-");
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  }
  function prettyTime(hm) {
    var p = hm.split(":");
    return fmt(+p[0] * 60 + +p[1]);
  }

  /* ---------- Booking inquiry -> WhatsApp ---------- */
  var booking = document.getElementById("booking-form");
  if (booking) {
    var dateInput = booking.querySelector("#bk-date");
    dateInput.min = manilaDateISO(0);
    booking.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(booking)) return;
      var v = function (n) { return booking.elements[n].value.trim(); };
      var lines = [
        "Hi Cofftail! I'd like to inquire about a booking.",
        "Name: " + v("name"),
        "Mobile: " + v("phone"),
        "Date: " + prettyDate(v("date")),
        "Time: " + prettyTime(v("time")),
        "Party size: " + v("size"),
        "Occasion: " + v("occasion")
      ];
      if (v("notes")) lines.push("Notes: " + v("notes"));
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      booking.setAttribute("data-last-url", url);
      window.open(url, "_blank", "noopener");
      toast("WhatsApp opened with your inquiry. Press send there to reach Cofftail.");
    });
  }

  /* ---------- Loyalty demo sign-up (nothing stored or sent) ---------- */
  var loyalty = document.getElementById("loyalty-form");
  if (loyalty) {
    loyalty.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(loyalty)) return;
      var name = loyalty.elements.name.value.trim();
      var success = document.getElementById("loyalty-success");
      success.querySelector("[data-loyalty-name]").textContent = name.split(" ")[0];
      success.querySelector("[data-loyalty-card-name]").textContent = name;
      loyalty.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus();
      toast("Sample card created. Demo only: sign-ups are not saved yet.");
    });
  }

  /* ---------- Menu page: search + category filter ---------- */
  var menuRoot = document.querySelector("[data-menu]");
  if (menuRoot) {
    var search = document.getElementById("menu-search");
    var pills = document.querySelectorAll("[data-filter]");
    var cats = menuRoot.querySelectorAll("[data-cat]");
    var empty = document.getElementById("menu-empty");
    var count = document.getElementById("menu-count");
    var current = "all";

    // Searchable text: name, description and real badges, but not the "Sample item" marker
    // (otherwise typing "sample" or "item" matches every placeholder dish)
    function searchText(item) {
      if (item._searchText == null) {
        var clone = item.cloneNode(true);
        clone.querySelectorAll(".badge-sample").forEach(function (b) { b.remove(); });
        item._searchText = clone.textContent.replace(/\s+/g, " ").toLowerCase();
      }
      return item._searchText;
    }

    function applyFilter() {
      var q = search.value.trim().toLowerCase(), total = 0;
      cats.forEach(function (cat) {
        var catMatch = current === "all" || cat.getAttribute("data-cat") === current, visible = 0;
        cat.querySelectorAll("[data-item]").forEach(function (item) {
          var show = catMatch && (!q || searchText(item).indexOf(q) !== -1);
          item.classList.toggle("d-none", !show);
          if (show) visible++;
        });
        cat.classList.toggle("d-none", visible === 0);
        // Hide the grid column too, so a filtered list doesn't leave an empty column/gap behind
        var col = cat.parentElement.classList.contains("col") ? cat.parentElement : null;
        if (col) col.classList.toggle("d-none", visible === 0);
        total += visible;
      });
      empty.classList.toggle("d-none", total !== 0);
      empty.querySelector("[data-empty-q]").textContent = q ? "“" + search.value.trim() + "”" : "this filter";
      count.textContent = total === 0 ? "No items match" : total === 1 ? "1 item shown" : total + " items shown";
    }
    pills.forEach(function (p) {
      p.addEventListener("click", function () {
        current = p.getAttribute("data-filter");
        pills.forEach(function (o) {
          var on = o === p;
          o.classList.toggle("active", on);
          o.setAttribute("aria-pressed", on ? "true" : "false");
        });
        applyFilter();
      });
    });
    search.addEventListener("input", applyFilter);
    document.getElementById("menu-clear").addEventListener("click", function () {
      search.value = "";
      pills[0].click();
      search.focus();
    });
    applyFilter();
  }
})();
