(() => {
  const { host, analyticsId, adClient, adSlot } = document.currentScript.dataset;
  if (location.protocol !== "https:" || location.hostname !== host) return;

  function loadScript(url, crossOrigin) {
    const script = document.createElement("script");
    script.async = true;
    script.src = url;
    if (crossOrigin) script.crossOrigin = "anonymous";
    document.head.append(script);
  }

  if (/^G-[A-Z0-9]+$/.test(analyticsId)) {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", analyticsId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/, 1)[0]
    });
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + analyticsId);
  }

  const placement = document.querySelector("[data-display-ad]");
  if (!placement || !/^ca-pub-\d{16}$/.test(adClient) || !/^\d+$/.test(adSlot)) return;

  // The placement is display:none at narrow widths, so mobile visits send no ad request.
  if (placement.getBoundingClientRect().width < 200) return;

  const unit = document.createElement("ins");
  unit.className = "adsbygoogle";
  unit.style.cssText = "display:inline-block;width:200px;height:200px";
  unit.dataset.adClient = adClient;
  unit.dataset.adSlot = adSlot;
  placement.append(unit);
  window.adsbygoogle = window.adsbygoogle || [];
  window.adsbygoogle.push({});
  loadScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + adClient, true);
})();
