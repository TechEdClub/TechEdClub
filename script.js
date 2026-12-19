// TechEdClub website
//
// FORM SETUP:
// Submissions are posted to a Google Apps Script web app bound to the
// "TechEdClub Register Interest Submissions" Google Sheet, which appends
// each submission as a new row. See WEBSITE.md for details.
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbwxG_djipmc66tBLQuynMD3D5qTUr8g5P7oWf9jmiQ0UlFxYtKSWRdtAZi6Jsru9Pl0jQ/exec";

// Mobile navigation
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

// Respect reduced-motion preferences for background videos.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
  });
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Register Interest form
const form = document.getElementById("interest-form");
if (form) {
  const source = document.getElementById("source");
  const otherWrap = document.getElementById("other-wrap");
  source.addEventListener("change", () => {
    otherWrap.hidden = source.value !== "Other";
  });

  // First part (outward code) of a UK postcode, e.g. BA4, BS1 or SW1A.
  const outwardPostcode = /^[A-Za-z]{1,2}\d[A-Za-z\d]?$/;
  const checks = [
    ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
    ["first-name", (v) => v.trim().length > 0],
    ["source", (v) => v !== ""],
    ["postcode", (v) => outwardPostcode.test(v.trim())],
    ["consent", (v, el) => el.checked],
  ];

  function validate() {
    let firstBad = null;
    for (const [id, ok] of checks) {
      const el = document.getElementById(id);
      const valid = ok(el.value, el);
      document.getElementById(id + "-error").classList.toggle("show", !valid);
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid && !firstBad) firstBad = el;
    }
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!validate()) return;
    if (form._gotcha.value) return; // spam honeypot

    const button = document.getElementById("submit");
    const data = Object.fromEntries(new FormData(form).entries());
    data.postcode = data.postcode.toUpperCase().trim();

    if (FORM_ENDPOINT !== "YOUR_FORM_ENDPOINT") {
      button.disabled = true;
      button.textContent = "Sending…";
      try {
        // text/plain avoids a CORS preflight, which Google Apps Script
        // web apps cannot answer; the script parses the JSON body itself.
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Submission failed");
        const result = await res.json().catch(() => null);
        if (result && result.ok === false) throw new Error("Submission rejected");
      } catch {
        button.disabled = false;
        button.textContent = "Register my interest";
        alert("Sorry, that didn’t send. Please try again in a moment.");
        return;
      }
    }

    form.hidden = true;
    document.getElementById("success-text").textContent =
      FORM_ENDPOINT === "YOUR_FORM_ENDPOINT"
        ? `Thanks, ${data.first_name} — this demo checked your details but didn’t send them anywhere yet.`
        : `Thanks, ${data.first_name} — we’ll email ${data.email} about future TechEdClub events.`;
    document.getElementById("success").classList.add("show");
  });
}
