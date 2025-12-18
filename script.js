document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG;

  if (!cfg || typeof cfg !== "object") {
    console.warn("SITE_CONFIG missing. Check site-config.js load + order.");
    return;
  }

  // data-site injection (simple strings like name, area)
  document.querySelectorAll("[data-site]").forEach(el => {
    const key = el.dataset.site;
    if (cfg[key]) el.textContent = cfg[key];
  });

  // Address (expects cfg.address.line1/city/state)
  const addressEl = document.getElementById("site-address");
  if (addressEl && cfg.address) {
    const { line1 = "", city = "", state = "" } = cfg.address;
    addressEl.innerHTML = `${line1}${line1 ? "<br>" : ""}${city}${city && state ? ", " : ""}${state}`;
  }

  // Hours (expects cfg.hours.weekday/closed)
  const hoursEl = document.getElementById("site-hours");
  if (hoursEl && cfg.hours) {
    const { weekday = "", closed = "" } = cfg.hours;
    hoursEl.innerHTML = `${weekday}${weekday && closed ? "<br>" : ""}${closed}`;
  }

  // Phone links
  document.querySelectorAll("[data-site-phone]").forEach(el => {
    if (!cfg.phone) return;
    el.href = `tel:${cfg.phone}`;
    if (!el.textContent.trim()) el.textContent = cfg.phone;
  });

  // WhatsApp links
  document.querySelectorAll("[data-site-whatsapp]").forEach(el => {
    if (!cfg.whatsapp) return;
    el.href = `https://wa.me/${cfg.whatsapp}`;
    if (!el.textContent.trim()) el.textContent = "Chat on WhatsApp";
  });

  // Map iframe
  const mapEl = document.querySelector("[data-site-map]");
  if (mapEl && cfg.mapEmbed) {
    mapEl.src = cfg.mapEmbed;
  }

  // Social links
  const socials = cfg.socials || {};
  const fb = document.querySelector("[data-social='fb']");
  if (fb && socials.fb) fb.href = socials.fb;

  const insta = document.querySelector("[data-social='insta']");
  if (insta && socials.insta) insta.href = socials.insta;

  const google = document.querySelector("[data-social='google']");
  if (google && socials.google) google.href = socials.google;
});
/* =========================
   DYNAMIC TITLE + META
========================= */

if (window.SITE_CONFIG && SITE_CONFIG.name) {
  document.title = `${SITE_CONFIG.name} | Car Repair & Servicing`;

  const metaDesc =
    document.querySelector("meta[name='description']") ||
    document.createElement("meta");

  metaDesc.name = "description";
  metaDesc.content = `Professional car repair & servicing in ${SITE_CONFIG.area}. Call or WhatsApp ${SITE_CONFIG.name} today.`;

  if (!metaDesc.parentNode) {
    document.head.appendChild(metaDesc);
  }
}
