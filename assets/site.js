/* ============================================================
   WINTER CUP SITE SETTINGS: edit these values, nothing else
   ============================================================ */
const CONFIG = {
  // All registration and waiver forms are emailed here (via FormSubmit.co)
  formEmail: "info@kcsportsfacility.com",

  // PayPal business account for payments (Giving Fund / charity)
  paypalEmail: "info@refinethefuture.com",

  // Payment links — auto-generated from PayPal email below, or override with hosted button URLs
  pay: {
    teamEarly:    "",  // filled dynamically
    teamRegular: "",  // filled dynamically
    sponsorTeam: "",  // filled dynamically
    banner:      "",  // filled dynamically
    donate:      ""   // filled dynamically
  },

  earlyBirdEnds: new Date(2027, 0, 15, 23, 59, 59),  // Jan 15, 2027
  registrationCloses: new Date(2027, 0, 22, 23, 59, 59), // Jan 22, 2027
  year: 2027
};
/* ============================================================ */

// Build PayPal donate links from the business email
(function buildPayPalLinks() {
  const email = encodeURIComponent(CONFIG.paypalEmail);
  const base = "https://www.paypal.com/donate";
  CONFIG.pay.teamEarly = `${base}?business=${email}&amount=100&currency_code=USD&item_name=Winter+Cup+2027+Team+Entry+(Early+Bird)&no_recurring=1`;
  CONFIG.pay.teamRegular = `${base}?business=${email}&amount=110&currency_code=USD&item_name=Winter+Cup+2027+Team+Entry&no_recurring=1`;
  CONFIG.pay.sponsorTeam = `${base}?business=${email}&amount=100&currency_code=USD&item_name=Winter+Cup+2027+Sponsor+a+Team&no_recurring=1`;
  CONFIG.pay.banner = `${base}?business=${email}&amount=250&currency_code=USD&item_name=Winter+Cup+2027+Field+Banner&no_recurring=1`;
  CONFIG.pay.donate = `${base}?business=${email}&currency_code=USD&item_name=Donation+to+Refine+the+Future+Foundation&no_recurring=0`;
})();

{
  const page = document.body.dataset.page || "";
  const links = [["index.html", "Home", "home"], ["index.html#info", "Event info", "info"], ["rules.html", "Rules", "rules"],
    ["waiver.html", "Waiver", "waiver"], ["pay.html", "Pay / Sponsor", "pay"], ["contact.html", "Contact", "contact"], ["register.html", "Register a team", "register"]];
  const nav = document.getElementById("nav");
  if (nav) {
    nav.innerHTML = `<div class="wrap"><a class="logo" href="index.html"><span class="logo-mark">R</span><span>WINTER CUP ${CONFIG.year}<small>Refine the Future Foundation</small></span></a>
      <button class="menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>
      <ul id="nav-menu">${links.map(([h, t, k]) => `<li><a href="${h}" ${k === page ? 'aria-current="page"' : ""} ${k === "register" ? 'class="cta"' : ""}>${t}</a></li>`).join("")}</ul></div>`;
    const toggle = nav.querySelector(".menu-toggle");
    const menu = nav.querySelector("#nav-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
        toggle.textContent = open ? "✕" : "☰";
      });
    }
  }
  const foot = document.getElementById("foot");
  if (foot) foot.innerHTML = `<div class="wrap">
    <div><div class="footer-brand"><span class="logo-mark">R</span> <strong>Refine the Future</strong> Foundation</div><p style="margin-top:14px">Every kid deserves a place on the field. All registration proceeds go to the Refine the Future Foundation, a 501(c)(3) nonprofit.</p></div>
    <div><h4>Venue</h4><p>KC Sports Facility<br>11301 W 88th St<br>Overland Park, KS 66214<br><a href="https://kcsportsfacility.com/">kcsportsfacility.com</a></p></div>
    <div><h4>Contact</h4><p><a href="contact.html">Contact form</a><br><a href="mailto:${CONFIG.formEmail}">${CONFIG.formEmail}</a><br>913-228-2839</p><p><a href="https://refinethefuture.com/">refinethefuture.com</a><br><a href="${CONFIG.pay.donate}" target="_blank" rel="noopener">Donate to the foundation</a><br><a href="https://refinesoccer.com/kansas-city" target="_blank" rel="noopener">Refine Soccer Kansas City</a><br><a href="https://www.instagram.com/refinethefuture/" target="_blank" rel="noopener">Instagram @refinethefuture</a></p></div>
    <div class="base">© ${CONFIG.year} Refine the Future Foundation · Hosted at KC Sports Facility with <a href="https://refinesoccer.com/kansas-city" target="_blank" rel="noopener">Refine Soccer Kansas City</a></div></div>`;

  // fee status
  const now = new Date();
  const status = now <= CONFIG.earlyBirdEnds ? "early" : now <= CONFIG.registrationCloses ? "regular" : "closed";
  const fee = status === "early" ? 100 : 110;
  window.WC = { CONFIG, status, fee };
  document.querySelectorAll("[data-fee]").forEach(e => e.textContent = "$" + fee);
  document.querySelectorAll("[data-status]").forEach(e => {
    e.textContent = status === "early" ? "Early bird pricing through Jan 15" : status === "regular" ? "Regular pricing until registration closes Jan 22" : "Registration is closed";
  });
  document.querySelectorAll("[data-stage]").forEach(li => { if (li.dataset.stage === status) li.classList.add("now"); });

  // forms → FormSubmit (emails CONFIG.formEmail)
  const preview = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
  document.querySelectorAll("form[data-formsubmit]").forEach(f => {
    f.action = "https://formsubmit.co/" + CONFIG.formEmail;
    f.method = "POST";
    const add = (n, v) => { let i = f.querySelector(`[name="${n}"]`); if (!i) { i = document.createElement("input"); i.type = "hidden"; i.name = n; f.appendChild(i); } i.value = v; };
    add("_template", "table");
    add("_captcha", "true");
    f.addEventListener("submit", ev => {
      if (preview) {
        ev.preventDefault();
        const m = f.querySelector(".formmsg");
        if (m) { m.hidden = false; m.textContent = "Preview mode: this form sends to " + CONFIG.formEmail + " once the site is hosted on your own domain."; }
        return;
      }
      if (f.dataset.next) {
        const u = new URL(f.dataset.next, location.href);
        const team = f.querySelector('[name="Team name"]');
        if (team) u.searchParams.set("team", team.value);
        add("_next", u.href);
      }
    });
  });

  // falling snow in hero
  const snow = document.querySelector(".snow");
  if (snow && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    snow.innerHTML = Array.from({ length: 34 }, () => {
      const s = (Math.random() * 5 + 2).toFixed(1);
      return `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${(Math.random() * 10 + 9).toFixed(1)}s;animation-delay:-${(Math.random() * 18).toFixed(1)}s"></i>`;
    }).join("");
  }
}