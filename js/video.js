// Lampyva — short video "See how it works": opens over the page and closes with ✕,
// a tap outside the video, the Escape key or when the video ends.
// The video is our own file (video/ folder, no YouTube, no trackers) and is only
// downloaded when someone taps the button, so the page stays fast.
(function () {
  var SRC = "video/lampyva-promo.mp4?v=48", POSTER = "video/lampyva-promo.jpg?v=48";
  var modal = document.getElementById("vmodal"), player = document.getElementById("vplayer");
  if (!modal || !player) return;
  var last = null;

  function open(btn) {
    last = btn;
    if (!player.getAttribute("src")) { player.poster = POSTER; player.src = SRC; }
    modal.hidden = false;
    document.body.classList.add("v-open");
    try { player.currentTime = 0; } catch (e) {}
    var p = player.play();
    if (p && p.catch) p.catch(function () { /* the visitor can press play */ });
    modal.querySelector(".vclose").focus();
  }
  function close() {
    if (modal.hidden) return;
    player.pause();
    modal.hidden = true;
    document.body.classList.remove("v-open");
    if (last && last.focus) last.focus();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-video]");
    if (b) { e.preventDefault(); open(b); return; }
    if (!modal.hidden && (e.target === modal || (e.target.closest && e.target.closest(".vclose")))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  player.addEventListener("ended", close);
  window.lampyvaCloseVideo = close;
  // phone back button in the Android app: close the video first (true = handled)
  var prevBack = window.lampyvaBack;
  window.lampyvaBack = function () {
    if (!modal.hidden) { close(); return true; }
    return prevBack ? prevBack() : false;
  };
})();
