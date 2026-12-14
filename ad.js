(function () {
  var host = ["alsmiiyvuehualylqhiv", "supabase", "co"].join(".");
  var baseUrl = "https:" + "//" + host;
  var apiKey = "sb_publishable_2uIX2OnS8un90DlhFoPVTQ_7qgKYpI8";

  var container =
    document.getElementById("syria-ad-slot") || document.currentScript.parentNode;
  if (!container) return;

  function recordEvent(adId, eventType) {
    fetch(baseUrl + "/rest/v1/rpc/record_ad_event", {
      method: "POST",
      headers: {
        apikey: apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ad_id: adId, event_type: eventType }),
      keepalive: true
    }).catch(function () {});
  }

  fetch(
    baseUrl +
      "/rest/v1/ads?select=id,title,image_url,target_url&is_active=eq.true&order=created_at.desc&limit=1",
    {
      headers: { apikey: apiKey }
    }
  )
    .then(function (res) {
      return res.json();
    })
    .then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      var ad = rows[0];

      var box = document.createElement("a");
      box.href = ad.target_url;
      box.target = "_blank";
      box.rel = "noopener noreferrer";
      box.style.cssText =
        "display:block;max-width:600px;margin:12px auto;padding:14px 16px;" +
        "background:#1e3a8a;color:#fff;text-decoration:none;border-radius:10px;" +
        "font-family:Tahoma,Arial,sans-serif;text-align:center;direction:rtl;";
      box.textContent = ad.title;

      box.addEventListener("click", function () {
        recordEvent(ad.id, "click");
      });

      container.appendChild(box);
      recordEvent(ad.id, "impression");
    })
    .catch(function () {});
})();
