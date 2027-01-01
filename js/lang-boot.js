// Lampyva — loads the reviewed dictionary of the visitor's language together with the page
// (before js/i18n.js runs), so the page never waits for a file that could arrive late.
// Same language choice as js/i18n.js: the saved choice, otherwise the phone's language.
(function () {
  var CODES = ["es", "pt", "fr", "de", "it", "nl", "pl", "ru", "uk", "tr", "ar", "hi", "bn", "id", "vi", "th", "tl",
    "zh-CN", "zh-TW", "ja", "ko", "he", "fa", "sw"];
  var code = null;
  try { code = localStorage.getItem("lampyva-lang"); } catch (e) {}
  if (!code) {
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    var base = nav.toLowerCase().split("-")[0];
    code = base === "zh" ? (/tw|hk|mo|hant/i.test(nav) ? "zh-TW" : "zh-CN") : base === "fil" ? "tl" : base === "iw" ? "he" : base;
  }
  if (CODES.indexOf(code) < 0) return; // English, or a language without a reviewed dictionary (i18n.js handles it)
  var v = (document.querySelector('meta[name="lampyva-version"]') || {}).content || "";
  // document.write keeps the order: the dictionary is ready before the deferred scripts run
  document.write('<script src="js/lang/' + code + '.js?v=' + v + '"><\/script>');
})();
