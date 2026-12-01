// Tawk.to canlı destek — Nechh Robotics. Property/Widget kimliği değişirse Tawk panelinden alınıp güncellenir.
// 1 Ara 2026: sayfa açılışını yavaşlatmasın diye ilk dokunma/tuş/kaydırmadan sonra yüklenir.
(function () {
  var PROPERTY_ID = "68ecb86033a03a194942cfa4";
  var WIDGET_ID = "1j7eb0f2h";
  var olaylar = ["pointerdown", "keydown", "scroll"];

  function yukle() {
    if (/^\/(iletisim|en\/contact)\/?$/.test(location.pathname)) return; // formu örtmesin
    olaylar.forEach(function (o) { window.removeEventListener(o, yukle); });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://embed.tawk.to/" + PROPERTY_ID + "/" + WIDGET_ID;
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.body.appendChild(s);
  }
  olaylar.forEach(function (o) { window.addEventListener(o, yukle, { passive: true }); });
})();
