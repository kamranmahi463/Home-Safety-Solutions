/* Home Safely Solutions - Google AdSense control file.
   Keep ads disabled until approval and until a real ad unit slot ID is configured. */
var ADS = {
  enabled: false,
  client: "ca-pub-3874647153529072",
  slot: "0000000000"
};

(function () {
  var loaded = false;

  function valid() {
    return ADS.enabled === true &&
      /^ca-pub-\d{10,}$/.test(ADS.client) &&
      /^\d{6,}$/.test(ADS.slot) &&
      !/^0+$/.test(ADS.slot);
  }

  function run() {
    if (!valid()) return;

    if (!loaded) {
      var script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(ADS.client);
      document.head.appendChild(script);
      loaded = true;
    }

    var slots = document.querySelectorAll(".adslot:not([data-done])");
    for (var i = 0; i < slots.length; i++) {
      var element = slots[i];
      element.setAttribute("data-done", "1");
      element.style.display = "block";
      element.style.margin = "16px 0";
      element.style.textAlign = "center";
      element.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + ADS.client +
        '" data-ad-slot="' + ADS.slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        // Do not interrupt page functionality if advertising is unavailable.
      }
    }
  }

  window.addEventListener("hashchange", function () { window.setTimeout(run, 50); });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
