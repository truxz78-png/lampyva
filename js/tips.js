// Lampyva — tips inside the Android app, paid with Google Play Billing.
// The app (version 1.1 or newer) gives the page the prices through window.LampyvaAndroid.
// On the website, and in older app versions, nothing here is shown.
(function () {
  // Switch: false hides the tips everywhere at once (no new app version needed).
  var ENABLED = true;

  var A = window.LampyvaAndroid;
  if (!ENABLED || !/LampyvaApp\/([2-9]|\d\d)/.test(navigator.userAgent) || !A || typeof A.tipPrices !== "function") return;

  var MSG = {
    thanks: "Thank you for your support!",
    pending: "Your payment is pending. Google Play will finish it soon.",
    error: "The payment could not be completed. Please try again."
  };
  var shown = false, waitTimer = 0;

  function buttons() { return document.querySelectorAll("#tips [data-tip]"); }
  function msgBox() { return document.querySelector("#tips .tip-msg"); }
  function setBusy(on) { buttons().forEach(function (b) { b.disabled = on; }); }

  function show() {
    if (shown) return true;
    var sec = document.getElementById("tips");
    if (!sec) return false;
    var prices;
    try { prices = JSON.parse(A.tipPrices() || "{}"); } catch (e) { return false; }
    var any = false;
    buttons().forEach(function (b) {
      var p = prices[b.getAttribute("data-tip")];
      b.hidden = !p;
      if (p) { any = true; b.querySelector(".tip-price").textContent = p; }
    });
    if (!any) return false;
    sec.hidden = false;
    document.querySelectorAll("[data-tips-link]").forEach(function (a) { a.hidden = false; });
    shown = true;
    return true;
  }

  // the app calls this when Google Play has sent the prices
  window.lampyvaTipsReady = show;

  // the app calls this after the Google Play window closes: thanks / pending / error / cancel
  window.lampyvaTipResult = function (status) {
    clearTimeout(waitTimer);
    setBusy(false);
    var m = msgBox();
    if (!m) return;
    if (!MSG[status]) { m.hidden = true; return; }
    // write the English text: the page's translator swaps it for the reviewed translation
    // (writing it already translated made the translator send it to Google and show "EN")
    m.textContent = MSG[status];
    m.classList.toggle("err", status === "error");
    m.hidden = false;
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#tips [data-tip]");
    if (!b || b.disabled) return;
    var m = msgBox();
    if (m) m.hidden = true;
    setBusy(true);
    // if Google Play never answers, let the visitor try again
    clearTimeout(waitTimer);
    waitTimer = setTimeout(function () { setBusy(false); }, 90000);
    try { A.tip(b.getAttribute("data-tip")); } catch (err) { window.lampyvaTipResult("error"); }
  });

  function start() {
    // the prices may arrive before or after the page: try now and a few more times
    var tries = 0;
    (function again() {
      if (show() || ++tries > 20) return;
      setTimeout(again, 1000);
    })();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
