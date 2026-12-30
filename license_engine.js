// 臺語隨身練 Pro — 15 天試用期＆離線防偽序號驗證引擎（100% iOS Safari 相容）
(function() {
  var LIC_KEY = "taiyu_pro_license_v1";
  var DAY_MS = 86400000;
  var ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // 去除易混淆字元 0/O/1/I/L
  var SIGN_SALT = "TYPRO#116C2@MOE!2027*TGB";

  var PLAN_META = {
    LIFE: { code: "LIFE", name: "👑 終身買斷 Pro 版", days: 0 },
    Y1:   { code: "Y1",   name: "⭐ 一年期 Pro 版",   days: 365 },
    M6:   { code: "M6",   name: "🎓 半年考期衝刺版",  days: 180 },
    D30:  { code: "D30",  name: "🎁 30 天加長體驗版", days: 30 }
  };

  function hashToken(input) {
    var s = SIGN_SALT + "|" + String(input || "").toUpperCase() + "|TAIYU";
    var h1 = 2166136261 >>> 0;
    var h2 = 33554467 >>> 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 16777619) >>> 0;
      h2 = ((h2 << 5) + h2 + c + (i * 17)) >>> 0;
    }
    var out = "";
    var v = (h1 ^ (h2 >>> 3)) >>> 0;
    for (var k = 0; k < 4; k++) {
      out += ALPHABET.charAt(v % ALPHABET.length);
      v = Math.floor(v / ALPHABET.length) + ((h2 >>> (k * 5)) & 31);
    }
    return out;
  }

  function normalizeKey(raw) {
    return String(raw || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").trim();
  }

  function validateLicenseKey(rawKey) {
    var key = normalizeKey(rawKey);
    var parts = key.split("-");
    if (parts.length !== 4 || parts[0] !== "TYPRO") {
      return { valid: false, reason: "序號格式錯誤，應為 TYPRO-方案-代碼-驗證碼" };
    }
    var planCode = parts[1];
    var idPart = parts[2];
    var chkPart = parts[3];
    if (!PLAN_META[planCode]) {
      return { valid: false, reason: "未知的授權方案代碼" };
    }
    if (!/^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/.test(idPart) || chkPart.length !== 4) {
      return { valid: false, reason: "序號字元格式不正確（不含 0/O/1/I/L）" };
    }
    var expected = hashToken(planCode + "-" + idPart);
    if (chkPart !== expected) {
      return { valid: false, reason: "序號驗證失敗，請確認有無打錯字元" };
    }
    return {
      valid: true,
      key: key,
      plan: PLAN_META[planCode]
    };
  }

  function getPreviewParam() {
    try {
      var m = (window.location.search || "").match(/[?&]preview=([a-z0-9_]+)/i);
      return m ? m[1].toLowerCase() : "";
    } catch (e) {
      return "";
    }
  }

  function loadLicRecord() {
    var now = Date.now();
    try {
      var raw = localStorage.getItem(LIC_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj.trialStart === "number") {
          // 防回調手機時間：有效時間只往前推進
          var effNow = Math.max(now, obj.lastSeen || 0);
          obj.lastSeen = effNow;
          localStorage.setItem(LIC_KEY, JSON.stringify(obj));
          return obj;
        }
      }
    } catch (e) {}
    var fresh = {
      trialStart: now,
      lastSeen: now,
      licenseKey: "",
      planCode: "",
      activatedAt: 0
    };
    try { localStorage.setItem(LIC_KEY, JSON.stringify(fresh)); } catch (e) {}
    return fresh;
  }

  function saveLicRecord(rec) {
    try { localStorage.setItem(LIC_KEY, JSON.stringify(rec)); } catch (e) {}
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getStatus() {
    var cfg = window.PRO_CONFIG || { trialDays: 15 };
    var trialDays = cfg.trialDays || 15;
    var rec = loadLicRecord();
    var now = Math.max(Date.now(), rec.lastSeen || 0);

    // Optional preview mode for owner visual inspection (?preview=expired / trial3 / trial15)
    // Preview mode only simulates trial/locked screens and NEVER unlocks Pro.
    var pv = getPreviewParam();
    if (pv === "expired") {
      return {
        mode: "trial_expired",
        locked: true,
        trialDays: trialDays,
        daysLeft: 0,
        trialEndDate: fmtDate(now - DAY_MS),
        isPreview: true
      };
    }
    if (pv === "trial3") {
      return {
        mode: "trial",
        locked: false,
        trialDays: trialDays,
        daysLeft: 3,
        trialEndDate: fmtDate(now + 3 * DAY_MS),
        isPreview: true
      };
    }
    if (pv === "trial15") {
      return {
        mode: "trial",
        locked: false,
        trialDays: trialDays,
        daysLeft: trialDays,
        trialEndDate: fmtDate(now + trialDays * DAY_MS),
        isPreview: true
      };
    }

    // 1. Check active license key first
    if (rec.licenseKey) {
      var check = validateLicenseKey(rec.licenseKey);
      if (check.valid) {
        var p = check.plan;
        if (p.days === 0) {
          return {
            mode: "pro",
            locked: false,
            planName: p.name,
            planCode: p.code,
            licenseKey: check.key,
            expiresAt: 0,
            daysLeft: 99999,
            activatedAt: rec.activatedAt
          };
        }
        var expTs = (rec.activatedAt || now) + p.days * DAY_MS;
        var leftPro = Math.ceil((expTs - now) / DAY_MS);
        if (leftPro > 0) {
          return {
            mode: "pro",
            locked: false,
            planName: p.name,
            planCode: p.code,
            licenseKey: check.key,
            expiresAt: expTs,
            expiresDate: fmtDate(expTs),
            daysLeft: leftPro,
            activatedAt: rec.activatedAt
          };
        }
        return {
          mode: "pro_expired",
          locked: true,
          planName: p.name,
          planCode: p.code,
          licenseKey: check.key,
          expiresAt: expTs,
          expiresDate: fmtDate(expTs),
          daysLeft: 0
        };
      }
    }

    // 2. Trial status (15 days from first open)
    var trialEnd = rec.trialStart + trialDays * DAY_MS;
    var msLeft = trialEnd - now;
    var daysLeft = Math.ceil(msLeft / DAY_MS);
    if (msLeft > 0) {
      return {
        mode: "trial",
        locked: false,
        trialDays: trialDays,
        daysLeft: Math.min(trialDays, Math.max(1, daysLeft)),
        trialStartDate: fmtDate(rec.trialStart),
        trialEndDate: fmtDate(trialEnd)
      };
    }
    return {
      mode: "trial_expired",
      locked: true,
      trialDays: trialDays,
      daysLeft: 0,
      trialStartDate: fmtDate(rec.trialStart),
      trialEndDate: fmtDate(trialEnd)
    };
  }

  function activate(rawKey) {
    var check = validateLicenseKey(rawKey);
    if (!check.valid) return check;
    var rec = loadLicRecord();
    var now = Math.max(Date.now(), rec.lastSeen || 0);
    rec.licenseKey = check.key;
    rec.planCode = check.plan.code;
    rec.activatedAt = now;
    rec.lastSeen = now;
    saveLicRecord(rec);
    return { valid: true, status: getStatus() };
  }

  window.TAIYU_LICENSE = {
    getStatus: getStatus,
    activate: activate,
    validateKey: validateLicenseKey
  };
})();
