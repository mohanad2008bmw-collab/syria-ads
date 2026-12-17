(function () {
  var b = "https://" + ["alsmiiyvuehualylqhiv", "supabase", "co"].join(".");
  var k = "sb_publishable_2uIX2OnS8un90DlhFoPVTQ_7qgKYpI8";
  var s = document.currentScript;
  var slots = Array.prototype.slice.call(document.querySelectorAll("#syria-ad-slot, [data-syria-ad]"));
  if (!slots.length && s && s.parentNode) slots = [s.parentNode];
  if (!slots.length) return;

  var usedIds = window.__syriaAdsUsed || (window.__syriaAdsUsed = {});
  var TTL = 10 * 60 * 1000;

  function canRecord(key) {
    try {
      var now = Date.now();
      var prev = Number(sessionStorage.getItem(key) || "0");
      if (prev && now - prev < TTL) return false;
      sessionStorage.setItem(key, String(now));
      return true;
    } catch (e) {
      return true;
    }
  }

  function ev(id, t, pid) {
    if (!canRecord("syria_ad_" + t + "_" + id + "_" + (pid || "none"))) return;
    fetch(b + "/rest/v1/rpc/record_ad_event", {
      method: "POST",
      headers: { apikey: k, "Content-Type": "application/json" },
      body: JSON.stringify({ ad_id: id, event_type: t, pub_id: pid }),
      keepalive: true
    }).catch(function () {});
  }

  function su(u) {
    if (typeof u !== "string") return "";
    var x = u.trim();
    return x.indexOf("https:") === 0 || x.indexOf("http:") === 0 ? x : "";
  }

  function isVideo(u) {
    return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(u || "");
  }

  function validUuid(v) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v || "");
  }

  fetch(b + "/rest/v1/rpc/get_active_ads", {
    method: "POST",
    headers: { apikey: k, "Content-Type": "application/json" },
    body: JSON.stringify({ p_limit: 50 })
  })
    .then(function (r) { return r.json(); })
    .then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      slots.forEach(function (c) {
        if (c.getAttribute("data-syria-loaded") === "1") return;
        c.setAttribute("data-syria-loaded", "1");

        var rawPid = (c.getAttribute("data-pub") || (s && s.getAttribute("data-pub")) || "").trim();
        var pid = validUuid(rawPid) ? rawPid : null;

        var candidates = rows.filter(function (item) { return !usedIds[item.id]; });
        if (!candidates.length) candidates = rows;
        var pool = candidates.slice(0, Math.min(5, candidates.length));
        var ad = pool[Math.floor(Math.random() * pool.length)];
        usedIds[ad.id] = true;

        var size = (c.getAttribute("data-size") || "").trim().toLowerCase();
        var maxW = size === "square" ? "320px" : "600px";
        var maxH = size === "square" ? "260px" : "220px";

        var a = document.createElement("a");
        a.href = su(ad.target_url) || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.cssText = "display:block;max-width:" + maxW + ";margin:12px auto;border-radius:10px;overflow:hidden;background:#1e3a8a;color:#fff;text-decoration:none;font-family:Tahoma,Arial,sans-serif;text-align:center;direction:rtl;box-shadow:0 2px 8px rgba(0,0,0,0.12);";

        var cap = document.createElement("div");
        cap.style.cssText = "padding:10px 14px;font-size:14px;font-weight:bold;";
        cap.textContent = ad.title || "إعلان";

        var src = su(ad.image_url);
        if (src && isVideo(src)) {
          var vid = document.createElement("video");
          vid.src = src;
          vid.muted = true;
          vid.defaultMuted = true;
          vid.autoplay = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = "metadata";
          vid.style.cssText = "display:block;width:100%;max-height:" + maxH + ";object-fit:cover;border:0;background:#000;";
          vid.onerror = function () {
            vid.remove();
            cap.style.padding = "14px 16px";
          };
          a.appendChild(vid);
        } else if (src) {
          var img = document.createElement("img");
          img.src = src;
          img.alt = ad.title || "إعلان";
          img.loading = "lazy";
          img.style.cssText = "display:block;width:100%;max-height:" + maxH + ";object-fit:cover;border:0;";
          img.onerror = function () {
            img.remove();
            cap.style.padding = "14px 16px";
          };
          a.appendChild(img);
        } else {
          cap.style.padding = "14px 16px";
        }

        a.appendChild(cap);
        a.addEventListener("click", function () { ev(ad.id, "click", pid); });
        c.appendChild(a);
        ev(ad.id, "impression", pid);
      });
    })
    .catch(function () {});
})();
