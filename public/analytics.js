// Google Analytics for flagbands.com, the LESARUSS measurement standard (canon canon-analytics-standard v2, Sean, 2026-11-30: "approved";
// spec lesaruss-hq docs/specs/2026-11-30-brand-measurement-setup.md). Copied from lesaruss.com public/analytics.js (repo
// lesaruss/lesaruss-universe, itself from geekfon.ai public/measure.js and vegansexplore.com /analytics.js). GA4 property 548203769
// (G-4RT7YDWSXR), account accounts/403215374, Google Signals off, 14-month retention.
// Round 2 (2026-12-02) is Google Analytics only: no Meta pixel until this brand has its own portfolio (Sean decides), so Google's ad
// storage stays denied everywhere. When the pixel comes, swap in the lesaruss.com loader; the window.ls* names below match it.
//  - US and everywhere outside the opt-in regions: analytics on by default.
//  - EU/EEA, UK, Switzerland (European time zones as the stand-in): nothing until the visitor says yes on the banner.
//  - Global Privacy Control is honored: ad storage, ad user data and ad personalization are never granted.
//  - "Your privacy choices" (/policies#choices) turns analytics off and back on for this browser (window.lsConsent).
//  - Never on pages whose address carries a secret, or on the private paths in SKIP.
(function () {
  if (window.__lsMeasure) return;
  var HOSTS = ['flagbands.com', 'www.flagbands.com'];
  var SKIP = /^\/(admin|api|account)(\/|$)/;
  var SECRET = /[?&#](token|code|key|otp|access_token|refresh_token|unsub|u|session_id|magic|invite)=/i;
  if (HOSTS.indexOf(location.hostname) < 0 || SKIP.test(location.pathname) || SECRET.test(location.search + location.hash)) return;
  window.__lsMeasure = true;
  var ID = 'G-4RT7YDWSXR';
  var KEY = 'ls_consent';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function optInZone() {
    try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return /^Europe\//.test(tz) || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz); }
    catch (e) { return false; }
  }
  var framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  var gpc = navigator.globalPrivacyControl === true;
  var consent = get(KEY), zone = optInZone();
  var analyticsOk = zone ? consent === 'granted' : consent !== 'denied';
  var g = function (v) { return v ? 'granted' : 'denied'; };

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: g(analyticsOk), ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);

  // The visitor's choices. lsConsent(v): the banner's answer, or the switch under Your privacy choices.
  window.lsConsent = function (v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    analyticsOk = v === 'granted';
    gtag('consent', 'update', { analytics_storage: g(analyticsOk) });
    var b = document.getElementById('ls-consent'); if (b) b.remove();
  };
  window.lsAdsState = function () { return { gpc: gpc, zone: zone, native: false, consent: get(KEY), analyticsOk: analyticsOk, adsOk: false, pixel: false }; };

  // The banner: only in the opt-in regions, until they answer. Equal Accept and No thanks.
  function banner() {
    if (document.getElementById('ls-consent') || !document.body || framed) return;
    var d = document.createElement('div');
    d.id = 'ls-consent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:560px;margin:0 auto;background:#fff;color:#1a1a1a;border:3px solid #1a1a1a;border-top:6px solid #5C3E94;border-radius:8px;box-shadow:6px 6px 0 #1a1a1a;padding:16px;font:600 15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
    var btn = 'font-family:inherit;font-weight:800;font-size:15px;line-height:1;padding:12px 18px;border-radius:8px;cursor:pointer;border:2px solid #1a1a1a;';
    d.innerHTML = '<p style="margin:0 0 12px;color:#1a1a1a">We use cookies to count visits to this site. Nothing else is measured. <a href="/policies#choices" style="color:#1a1a1a;font-weight:800;text-decoration:underline">Privacy</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" data-v="granted" style="' + btn + 'background:#1a1a1a;color:#fff">Accept</button>' +
      '<button type="button" data-v="denied" style="' + btn + 'background:#fff;color:#1a1a1a">No thanks</button></div>';
    d.addEventListener('click', function (e) { var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v'); if (v) window.lsConsent(v); });
    document.body.appendChild(d);
  }
  window.lsConsentBanner = banner;
  if (zone && !consent) { if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner); }
})();
