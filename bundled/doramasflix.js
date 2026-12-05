var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// ../../../../../../mnt/c/Users/carlo/latinuvio-fix/providers/stream_labels.js
var require_stream_labels = __commonJS({
  "../../../../../../mnt/c/Users/carlo/latinuvio-fix/providers/stream_labels.js"(exports2, module2) {
    var Q_WEIGHTS = {
      "4K": 100,
      "2160p": 95,
      "1440p": 85,
      "1080p": 80,
      "720p": 70,
      "480p": 60,
      "360p": 50,
      "Auto": 30,
      "HD": 40,
      "Unknown": 0
    };
    function parseQuality(url, fallback) {
      var t = (url || "").toLowerCase();
      if (/2160|4k|uhd/i.test(t)) return "2160p";
      if (/1440|2k/i.test(t)) return "1440p";
      if (/1080/i.test(t)) return "1080p";
      if (/720/i.test(t)) return "720p";
      if (/480/i.test(t)) return "480p";
      if (/360/i.test(t)) return "360p";
      return fallback || "HD";
    }
    function parseCodec(url, text) {
      var t = ((text || "") + " " + (url || "")).toLowerCase();
      if (/av1/i.test(t)) return "AV1";
      if (/hevc|x265|h\.?265/i.test(t)) return "x265";
      if (/x264|h\.?264/i.test(t)) return "H.264";
      if (/vp9/i.test(t)) return "VP9";
      return "";
    }
    function parseAudio(text) {
      var t = (text || "").toLowerCase();
      if (/dolby\s*atmos|atmos/i.test(t)) return "Atmos";
      if (/truehd/i.test(t)) {
        var ch = t.match(/truehd\s*(7\.1|5\.1)/i);
        return "TrueHD" + (ch ? " " + ch[1] : "");
      }
      if (/dts[\s.-]?hd/i.test(t)) return "DTS-HD";
      if (/dts[\s.-]?x/i.test(t)) return "DTS:X";
      if (/dts/i.test(t)) return "DTS";
      if (/ddp|eac3|e-ac3/i.test(t)) {
        var ch2 = t.match(/(7\.1|5\.1|2\.0)/);
        return "EAC3" + (ch2 ? " " + ch2[1] : "");
      }
      if (/dd\s*5\.1|ac3\s*5\.1|dolby\s*digital|dolby\s*5/i.test(t)) return "DD 5.1";
      if (/dd\s*2\.0|ac3\s*2\.0/i.test(t)) return "DD 2.0";
      if (/aac/i.test(t)) {
        var ch3 = t.match(/(7\.1|5\.1|2\.0)/);
        return "AAC" + (ch3 ? " " + ch3[1] : "");
      }
      if (/opus/i.test(t)) return "Opus";
      if (/mp3|mpeg/i.test(t)) return "MP3";
      return "";
    }
    function parseHDR(text) {
      var t = (text || "").toLowerCase();
      if (/dolby\s*vision|dovi/i.test(t)) return "DV";
      if (/hdr10\+/i.test(t)) return "HDR10+";
      if (/hdr10/i.test(t)) return "HDR10";
      if (/hdr/i.test(t)) return "HDR";
      if (/sdr/i.test(t)) return "SDR";
      if (/10[\s.-]?bit|hi10/i.test(t)) return "10-bit";
      return "";
    }
    function parseSource(text) {
      var t = (text || "").toLowerCase();
      if (/web[\s.-]?dl|webdl/i.test(t)) return "WEB-DL";
      if (/webrip/i.test(t)) return "WEBRip";
      if (/blu[\s.-]?ray|bluray|bdrip|brrip/i.test(t)) return "BluRay";
      if (/hdrip/i.test(t)) return "HDRip";
      if (/hdtv/i.test(t)) return "HDTV";
      if (/dvdrip/i.test(t)) return "DVDRip";
      if (/camrip|cam\b/i.test(t)) return "CAM";
      if (/ts\b|telesync/i.test(t)) return "TS";
      return "";
    }
    function parseSize(text) {
      var m = (text || "").match(/\[?([\d.]+)\s*(GB|MB|gb|mb)\]?/i);
      if (!m) return "";
      return parseFloat(m[1]).toFixed(1) + " " + m[2].toUpperCase();
    }
    function parseLanguage(text) {
      var t = (text || "").toLowerCase();
      var langs = [];
      if (/latino|español\s*latino|esp\s*lat|audio\s*latino/i.test(t)) langs.push("Latino");
      else if (/castellano|español|spanish|espa/i.test(t)) langs.push("Castellano");
      if (/subtitulado|vose|sub\b/i.test(t) && !/dub/i.test(t)) langs.push("Subtitulado");
      if (/english|inglés|eng\b/i.test(t)) langs.push("English");
      if (/dual\s*audio/i.test(t)) langs = ["Dual Audio"];
      if (/multi\s*audio/i.test(t)) langs = ["Multi Audio"];
      return langs;
    }
    function parseService(text) {
      var t = (text || "").toLowerCase();
      if (/netflix|nf\b/i.test(t)) return "Netflix";
      if (/amazon|amzn|prime\s*video/i.test(t)) return "Prime Video";
      if (/disney\+|disney\s*plus/i.test(t)) return "Disney+";
      if (/apple\s*tv\+?|aptv/i.test(t)) return "Apple TV+";
      if (/hbo\s*max/i.test(t)) return "Max";
      if (/\bhbo\b/i.test(t)) return "HBO";
      if (/hulu/i.test(t)) return "Hulu";
      if (/paramount\+?/i.test(t)) return "Paramount+";
      if (/peacock/i.test(t)) return "Peacock";
      return "";
    }
    function parseIMAX(text) {
      return /\bimax\b/i.test(text || "") ? "IMAX" : "";
    }
    function parseFPS(text) {
      var m = (text || "").match(/\b(60|50|30|25|24)\s*fps\b/i);
      return m ? m[1] + "FPS" : "";
    }
    function parseHost(url, server) {
      var u = (url || "").toLowerCase();
      var s = (server || "").toLowerCase();
      if (/goodstream|gs\.one/i.test(u + s)) return "GoodStream";
      if (/vimeos|vms\.sh/i.test(u + s)) return "Vimeos";
      if (/streamwish|hlswish|hglink|embedwish|awish|strwish|wishfast|dwish|filelions|wishembed/i.test(u + s)) return "StreamWish";
      if (/filemoon|moonalu|moonembed|bysedikamoum|fmoon/i.test(u + s)) return "Filemoon";
      if (/vidhide|vidhidepro|vidhidevip|vadisov|vaiditv|vhaudm|dintezuvio|vedonm/i.test(u + s)) return "VidHide";
      if (/voe\.sx|voe-sx|voex|marissashare|cloudwindow/i.test(u + s)) return "VOE";
      if (/doodstream|dood\.|ds2video/i.test(u + s)) return "DoodStream";
      if (/uqload/i.test(u + s)) return "Uqload";
      if (/ok\.ru|okru/i.test(u + s)) return "OK.ru";
      if (/pixeldrain/i.test(u + s)) return "Pixeldrain";
      return s || server || "";
    }
    function buildStreamLabel2(stream, providerName) {
      var url = stream.url || "";
      var quality = stream.quality || parseQuality(url, "HD");
      var server = stream.serverName || stream.serverLabel || stream.servername || "";
      var language = stream.lang || stream.language || stream.audio || "";
      var rawText = stream.rawText || stream.description || stream.label || "";
      var combined = url + " " + rawText + " " + (server || "");
      var isReal = stream.isReal === true;
      var isVerified = stream.verified === true;
      var checkMark = isReal ? " \u2705" : "";
      var codec = parseCodec(url, combined);
      var audio = parseAudio(combined);
      var hdr = parseHDR(combined);
      var source = parseSource(combined);
      var size = parseSize(combined);
      var imax = parseIMAX(combined);
      var fps = parseFPS(combined);
      var service = parseService(combined);
      var host = parseHost(url, server);
      var langs = parseLanguage(language || combined);
      if (!langs.length) langs = ["Latino"];
      var nameParts = [providerName, quality.toUpperCase()];
      if (imax) nameParts.push(imax);
      if (service) nameParts.push(service);
      if (host) nameParts.push(host);
      var name = nameParts.join(" \u2022 ") + checkMark;
      var line1Parts = [];
      if (langs.length) line1Parts.push(langs.join(" \u2022 "));
      if (size) line1Parts.push(size);
      var line1 = line1Parts.join(" \u2022 ");
      var line2Parts = [];
      if (source) line2Parts.push(source);
      if (codec) line2Parts.push(codec);
      if (hdr) line2Parts.push(hdr);
      if (audio) line2Parts.push(audio);
      if (fps) line2Parts.push(fps);
      var line2 = line2Parts.join(" \u2022 ");
      var title;
      if (line1 && line2) title = line1 + "\n" + line2;
      else if (line1) title = line1;
      else if (line2) title = line2;
      else title = langs.join(" \u2022 ") + " - " + (host || server || "Server");
      var qNorm = quality.toLowerCase().replace(/p$/i, "");
      var resWeight = Q_WEIGHTS[quality] || Q_WEIGHTS["HD"];
      return {
        name,
        title,
        quality,
        _resWeight: resWeight,
        _sizeWeight: size ? parseFloat(size) * (size.toUpperCase().includes("GB") ? 1024 : 1) : 0
      };
    }
    if (typeof module2 !== "undefined" && module2.exports) {
      module2.exports = {
        buildStreamLabel: buildStreamLabel2,
        parseQuality,
        parseCodec,
        parseAudio,
        parseHDR,
        parseSource,
        parseSize,
        parseLanguage,
        parseService,
        Q_WEIGHTS
      };
    }
  }
});

// ../../../../../../mnt/c/Users/carlo/latinuvio-fix/providers/cdn_resolvers.js
var require_cdn_resolvers = __commonJS({
  "../../../../../../mnt/c/Users/carlo/latinuvio-fix/providers/cdn_resolvers.js"(exports2, module2) {
    var UA2 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
    var HEADERS = {
      "User-Agent": UA2,
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "Accept-Language": "es-MX,es;q=0.9,en;q=0.8",
      "Connection": "keep-alive",
      "Upgrade-Insecure-Requests": "1"
    };
    function timeoutSignal(ms) {
      try {
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") return AbortSignal.timeout(ms);
      } catch (e) {
      }
      try {
        if (typeof AbortController === "function" && typeof setTimeout === "function") {
          const c = new AbortController();
          const t = setTimeout(() => {
            try {
              c.abort();
            } catch (e) {
            }
          }, ms);
          return c.signal;
        }
      } catch (e) {
      }
      return void 0;
    }
    async function fetchPage(url, referer = "") {
      try {
        const r = await fetch(url, { headers: referer ? { ...HEADERS, "Referer": referer } : HEADERS, redirect: "follow", signal: timeoutSignal(12e3) });
        if (!r.ok) return null;
        return await r.text();
      } catch (e) {
        return null;
      }
    }
    function unpackEval(script) {
      const m = script.match(/\('([\s\S]+?)',\s*(\d+),\s*(\d+),\s*'([\s\S]+?)'\.split\('\|'\)/);
      if (!m) return null;
      const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const radix = parseInt(m[2], 10);
      const symtab = m[4].split("|");
      const unbase = (s) => {
        let v = 0;
        for (const c of s) {
          const i = chars.indexOf(c);
          if (i === -1) return NaN;
          v = v * radix + i;
        }
        return v;
      };
      return m[1].replace(/\b([0-9a-zA-Z]+)\b/g, (w) => {
        const idx = unbase(w);
        return !isNaN(idx) && idx < symtab.length && symtab[idx] && symtab[idx] !== "" ? symtab[idx] : w;
      });
    }
    function extractM3u8(text) {
      const m = text.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/i);
      return m ? m[0].replace(/\\u0026/g, "&").replace(/\\\//g, "/") : null;
    }
    var DEAD_EMBED_HOSTS = /(?:zembed\.to)/i;
    function isDeadEmbedHost(url) {
      return DEAD_EMBED_HOSTS.test(String(url || ""));
    }
    function isPlayableMediaUrl(u) {
      const s = (u || "").toLowerCase();
      return /\.m3u8(\?|$)/.test(s) || /\.mp4(\?|$)/.test(s) || /\.mpd(\?|$)/.test(s) || /\.mkv(\?|$)/.test(s) || /\/hls2?\//.test(s) || /\/master\.m3u8/.test(s);
    }
    function isKnownFakeDirectUrl(u) {
      const s = (u || "").toLowerCase();
      return s.includes("test-videos.co.uk") || s.includes("big_buck_bunny") || s.includes("bigbuckbunny") || s.includes("sample-videos.com") || s.includes("example.com") || s.includes("localhost") || s.includes(".cryptojobss") || s.includes("google-analytics") || s.includes("doubleclick") || s.includes("/troll/master.m3u8");
    }
    var VALIDATION_CACHE = /* @__PURE__ */ new Map();
    var V_CACHE_MAX = 200;
    var V_CACHE_TTL = 30 * 60 * 1e3;
    function vGet(k) {
      const e = VALIDATION_CACHE.get(k);
      if (!e) return void 0;
      if (Date.now() > e.exp) {
        VALIDATION_CACHE.delete(k);
        return void 0;
      }
      return e.value;
    }
    function vSet(k, v) {
      if (VALIDATION_CACHE.size >= V_CACHE_MAX) VALIDATION_CACHE.delete(VALIDATION_CACHE.keys().next().value);
      VALIDATION_CACHE.set(k, { value: v, exp: Date.now() + V_CACHE_TTL });
    }
    function detectHlsQuality(content, url) {
      let best = 0;
      const re = /RESOLUTION=(\d+)x(\d+)/gi;
      let m;
      while (m = re.exec(content)) {
        const w = +m[1], h = +m[2];
        const eq = Math.max(h, Math.round(w * 9 / 16));
        if (eq > best) best = eq;
      }
      if (best >= 2160) return "4K";
      if (best >= 1080) return "1080p";
      if (best >= 720) return "720p";
      const um = (url || "").match(/[_-](\d{3,4})p/i);
      return um ? um[1] + "p" : best ? best + "p" : "1080p";
    }
    async function validateStream(stream) {
      const u = stream && stream.url;
      if (!u) return stream;
      if (isKnownFakeDirectUrl(u)) return { ...stream, verified: false, isReal: false };
      const cached = vGet(u);
      if (cached) return { ...stream, ...cached };
      let verified = false, quality = "1080p", isReal = false;
      try {
        const r = await fetch(u, { headers: { "User-Agent": UA2, "Range": "bytes=0-0", ...stream.headers || {} }, redirect: "follow", signal: timeoutSignal(6e3) });
        if (r.ok || r.status === 206) {
          verified = true;
          isReal = true;
          if (/\.m3u8(\?|$)/.test(u)) {
            const t = await r.text().catch(() => "");
            const q = detectHlsQuality(t, u);
            if (q) quality = q;
          }
        }
      } catch (e) {
      }
      const verdict = { verified, quality, isReal };
      vSet(u, verdict);
      return { ...stream, ...verdict };
    }
    async function resolveUqload(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      let sm = html.match(/sources\s*:\s*\[([^\]]+)\]/);
      if (!sm) {
        const pm = html.match(/eval\s*\(\s*function\s*\(p,a,c,k,e,[dr]\)[\s\S]*?\.split\('\|'\)[^)]*\)\)/);
        if (pm) {
          const up = unpackEval(pm[0]);
          if (up) sm = up.match(/sources\s*:\s*\[([^\]]+)\]/);
        }
      }
      if (!sm) return null;
      const url = extractM3u8(sm[1]) || sm[1].match(/https?:\/\/[^\s"'<>]+/)?.[0];
      if (!url || !url.startsWith("http")) return null;
      return { url, server: "Uqload", quality: "1080p", headers: { "Referer": "https://uqload.com/", "User-Agent": UA2 } };
    }
    async function resolveGoodstream(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const fm = html.match(/file\s*:\s*"(https?:\/\/[^"]+\.m3u8[^"]*)"/i);
      if (fm) return { url: fm[1], server: "GoodStream", quality: "1080p", headers: { "Referer": "https://goodstream.one/", "Origin": "https://goodstream.one", "User-Agent": UA2 } };
      const m3 = extractM3u8(html);
      return m3 ? { url: m3, server: "GoodStream", quality: "1080p", headers: { "Referer": "https://goodstream.one/", "User-Agent": UA2 } } : null;
    }
    async function resolveVimeos(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const pm = html.match(/eval\s*\(\s*function\s*\(p,a,c,k,e,[dr]\)[\s\S]*?\.split\('\|'\)[^)]*\)\)/);
      if (pm) {
        const up = unpackEval(pm[0]);
        if (up) {
          const url = extractM3u8(up);
          if (url) return { url, server: "Vimeos", quality: "1080p", headers: { "Referer": "https://vimeos.net/", "Origin": "https://vimeos.net", "User-Agent": UA2 } };
        }
      }
      const m3 = extractM3u8(html);
      return m3 ? { url: m3, server: "Vimeos", quality: "1080p", headers: { "Referer": "https://vimeos.net/", "User-Agent": UA2 } } : null;
    }
    async function resolveAudinifer(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const pm = html.match(/eval\s*\(\s*function\s*\(p,a,c,k,e,[dr]\)[\s\S]*?\.split\('\|'\)[^)]*\)\)/);
      if (pm) {
        const up = unpackEval(pm[0]);
        if (up) {
          const m3u8 = extractM3u8(up);
          if (m3u8) return { url: m3u8, server: "Audinifer", quality: "1080p", headers: { Referer: embedUrl, "User-Agent": UA2 } };
          const f = up.match(/(?:file|src)\s*[:=]\s*["']([^"']+)["']/i);
          if (f && f[1] && f[1].startsWith("http")) return { url: f[1], server: "Audinifer", quality: "1080p", headers: { Referer: embedUrl, "User-Agent": UA2 } };
        }
      }
      const m3 = extractM3u8(html);
      return m3 ? { url: m3, server: "Audinifer", quality: "1080p", headers: { Referer: embedUrl, "User-Agent": UA2 } } : null;
    }
    async function resolveVoe(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      if (html.includes("window.location.href") && html.length < 2e3) {
        const rm = html.match(/window\.location\.href\s*=\s*["']([^"']+)["']/i);
        if (rm) return resolveVoe(rm[1]);
      }
      const m = html.match(/<script type="application\/json">([\s\S]*?)<\/script>/);
      let enc = null;
      if (m) {
        try {
          enc = JSON.parse(m[1].trim());
          enc = Array.isArray(enc) ? enc[0] : enc;
        } catch (e) {
          enc = null;
        }
      }
      if (typeof enc === "string") {
        try {
          let d = enc.replace(/[a-zA-Z]/g, (c) => {
            const code = c.charCodeAt(0), lim = c <= "Z" ? 90 : 122, s = code + 13;
            return String.fromCharCode(lim >= s ? s : s - 26);
          });
          ["@$", "^^", "~@", "%?", "*~", "!!", "#&"].forEach((n) => {
            d = d.split(n).join("");
          });
          const s1 = atob(d);
          let sh = "";
          for (let i = 0; i < s1.length; i++) sh += String.fromCharCode(s1.charCodeAt(i) - 3);
          const data = JSON.parse(atob(sh.split("").reverse().join("")));
          const u = data && (data.source || data.direct_access_url);
          if (u) return { url: u, server: "VOE", quality: "1080p", headers: { "User-Agent": UA2, Referer: embedUrl } };
        } catch (e) {
        }
      }
      const raw = html.match(/["'](https?:\/\/[^"']+?\.m3u8[^"']*?)["']/i);
      return raw ? { url: raw[1], server: "VOE", quality: "1080p", headers: { "User-Agent": UA2, Referer: embedUrl } } : null;
    }
    async function resolveStreamWish(embedUrl) {
      const rawId = ((embedUrl.match(/\/e\/([^/]+)/i) || [])[1] || embedUrl.split("/").pop() || "").replace(/\.html$/, "");
      const host = (embedUrl.match(/^(https?:\/\/[^/]+)/) || [])[1] || "https://hlswish.com";
      const mirrors = [host, "https://streamwish.to", "https://awish.pro", "https://wishfast.top", "https://hanerix.com"];
      for (const base of mirrors) {
        try {
          const mirror = `${base}/e/${rawId}`;
          const html = await fetchPage(mirror, mirror);
          if (!html) continue;
          let m3u8 = null;
          const hash = html.match(/[0-9a-f]{32}/i);
          if (hash) {
            const dl = `${new URL(mirror).origin}/dl?op=view&file_code=${rawId}&hash=${hash[0]}&embed=1&referer=&adb=1&hls4=1`;
            try {
              const t = await fetchPage(dl, mirror);
              if (t) {
                const mm = t.match(/https?:\/\/[^"']+\.m3u8[^"']*/);
                if (mm) m3u8 = mm[0];
              }
            } catch (e) {
            }
          }
          if (!m3u8) {
            const pm = html.match(/eval\s*\(\s*function\s*\(p,a,c,k,e,[a-z]\)[\s\S]*?\.split\('\|'\)[^)]*\)\)/);
            if (pm) {
              const up = unpackEval(pm[0]);
              if (up) m3u8 = extractM3u8(up);
            }
          }
          if (!m3u8) {
            const fm = html.match(/file\s*:\s*["']([^"']+\.m3u8[^"']*)["']/i);
            if (fm) m3u8 = fm[1];
          }
          if (!m3u8) m3u8 = extractM3u8(html);
          if (m3u8) return { url: m3u8, server: "StreamWish", quality: "1080p", headers: { "User-Agent": UA2, Referer: mirror, "Origin": new URL(mirror).origin } };
        } catch (e) {
        }
      }
      return null;
    }
    async function resolveVidHide(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const block = html.match(/eval\s*\(\s*function\s*\(p,a,c,k,e,[rd]\)[\s\S]*?\.split\('\|'\)[^)]*\)\s*\)/);
      if (block) {
        const up = unpackEval(block[0]);
        if (up) {
          const hls = (up.match(/"hls4"\s*:\s*"([^"]+)"/) || up.match(/"hls2"\s*:\s*"([^"]+)"/))[1];
          if (hls) {
            const origin = new URL(embedUrl).origin;
            return { url: hls.startsWith("http") ? hls : origin + hls, server: "VidHide", quality: "1080p", headers: { "User-Agent": UA2, Referer: origin + "/" } };
          }
        }
      }
      const m3 = extractM3u8(html);
      return m3 ? { url: m3, server: "VidHide", quality: "1080p", headers: { "User-Agent": UA2, Referer: embedUrl } } : null;
    }
    async function resolveDood(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const host = (embedUrl.match(/^(https?:\/\/[^/]+)/) || [])[1] || "https://dood.to";
      const m = html.match(/\$\.get\(\s*["']\/pass_md5\/([^"']+)["']/);
      if (!m) {
        const m3 = extractM3u8(html);
        return m3 ? { url: m3, server: "Dood", quality: "1080p", headers: { "User-Agent": UA2, Referer: embedUrl } } : null;
      }
      try {
        const token = (await fetchPage(`${host}/pass_md5/${m[1]}`, embedUrl) || "").trim();
        if (token) return { url: `${token}${Math.random().toString(36).substring(2, 12)}?token=${m[1]}&expiry=${Date.now()}`, server: "Dood", quality: "1080p", headers: { "User-Agent": UA2, Referer: `${host}/` } };
      } catch (e) {
      }
      return null;
    }
    async function resolveOkru(embedUrl) {
      const idm = String(embedUrl || "").match(/(?:videoembed|video|live)\/(\d+)/i);
      const mid = idm ? idm[1] : (String(embedUrl).match(/[?&](?:mid|id)=(\d+)/i) || [])[1] || "";
      if (!mid) return null;
      const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
      try {
        const html = await fetch("https://ok.ru/videoembed/" + mid, {
          headers: {
            "User-Agent": ua,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "es-MX,es;q=0.9,en;q=0.8",
            "Referer": "https://ok.ru/"
          },
          signal: timeoutSignal(12e3)
        }).then(function(r) {
          return r.text();
        }).catch(function() {
          return "";
        });
        if (!html) return null;
        if (/data-movie-id="null"/i.test(html)) return null;
        const clean = function(s) {
          return String(s).replace(/\\u0026/gi, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&").replace(/^\/\//, "https://");
        };
        let hls = null;
        const opts = html.match(/data-options="([\s\S]*?)"/i);
        if (opts) {
          const decoded = opts[1].replace(/&quot;/g, '"').replace(/&#0?38;/g, "&").replace(/&amp;/g, "&").replace(/\\"/g, '"').replace(/\\\//g, "/").replace(/\\u0026/gi, "&").replace(/\\\\/g, "\\");
          try {
            const data = JSON.parse(decoded);
            const raw = data && data.flashvars && data.flashvars.metadata;
            const meta = typeof raw === "string" ? JSON.parse(raw) : raw || {};
            hls = meta.hlsManifestUrl || meta.hlsMasterPlaylistUrl || null;
            const videos = Array.isArray(meta.videos) ? meta.videos : [];
            if (!hls && videos.length) {
              const order = ["full", "hd", "sd", "low", "lowest"];
              videos.sort(function(a, b) {
                const ai = order.indexOf(String(a && a.name || "").toLowerCase());
                const bi = order.indexOf(String(b && b.name || "").toLowerCase());
                return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
              });
              const v = videos.find(function(x) {
                return x && x.url;
              });
              if (v) {
                const name = String(v.name || "").toLowerCase();
                return {
                  url: clean(v.url),
                  server: "OK.ru",
                  quality: name.indexOf("full") >= 0 ? "1080p" : name.indexOf("hd") >= 0 ? "720p" : name.indexOf("sd") >= 0 ? "480p" : "360p",
                  headers: { "User-Agent": ua, "Referer": "https://ok.ru/", "Origin": "https://ok.ru" }
                };
              }
            }
          } catch (e) {
          }
        }
        if (!hls) {
          const hm = html.match(/"hlsManifestUrl"\s*:\s*"([^"]+)"/);
          if (hm) hls = hm[1];
        }
        if (!hls) return null;
        let url = clean(hls);
        if (url.indexOf("//") === 0) url = "https:" + url;
        return { url, server: "OK.ru", quality: "1080p", headers: { "User-Agent": ua, "Referer": "https://ok.ru/", "Origin": "https://ok.ru" } };
      } catch (e) {
        return null;
      }
    }
    async function resolveBysezoxexe(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const token = (html.match(/["']token["']\s*:\s*["']([^"']+)["']/) || [])[1] || (html.match(/["'](?:fileId|videoId|file_code|hash)["']\s*:\s*["']([^"']+)["']/) || [])[1] || (embedUrl.match(/\/([a-z0-9]{8,})$/i) || [])[1];
      if (!token) return null;
      const origin = "https://bysezoxexe.com";
      const can = [`${origin}/api/video/${token}`, `${origin}/api/play/${token}`, `${origin}/api/stream/${token}`, `${origin}/api/get/${token}`];
      for (const u of can) {
        const t = await fetchPage(u, origin + "/");
        if (!t) continue;
        const m3 = extractM3u8(t);
        if (m3) return { url: m3, server: "Bysezoxexe", quality: "1080p", headers: { Referer: origin + "/", "User-Agent": UA2 } };
        try {
          const j = JSON.parse(t);
          const f = j.url || j.file || j.stream_url || j.streaming_url || j.data && (j.data.url || j.data.file || j.data.streaming_url);
          if (f && f.startsWith("http")) return { url: f, server: "Bysezoxexe", quality: "1080p", headers: { Referer: origin + "/", "User-Agent": UA2 } };
        } catch (e) {
        }
      }
      return null;
    }
    async function resolveVidara(embedUrl) {
      const html = await fetchPage(embedUrl);
      if (!html) return null;
      const id = (embedUrl.match(/\/e\/([^/]+)/i) || [])[1] || (embedUrl.match(/\/player\/([^/]+)/i) || [])[1];
      if (!id) return null;
      const api = `https://vidara.so/api/stream?filecode=${encodeURIComponent(id)}`;
      try {
        const r = await fetch(api, { headers: { "User-Agent": UA2, "Referer": embedUrl, "Accept": "application/json" }, signal: timeoutSignal(8e3) });
        if (!r.ok) return null;
        const j = await r.json();
        const f = j.streaming_url || j.file || j.url || j.source || j.data && (j.data.streaming_url || j.data.url || j.data.file);
        if (f && f.startsWith("http")) return { url: f, server: "Vidara", quality: "1080p", headers: { Referer: embedUrl, "User-Agent": UA2 } };
      } catch (e) {
      }
      return null;
    }
    function base64Decode(str) {
      try {
        if (typeof atob === "function") return atob(String(str).replace(/-/g, "+").replace(/_/g, "/"));
      } catch (e) {
      }
      try {
        if (typeof Buffer !== "undefined") return Buffer.from(String(str).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
      } catch (e) {
      }
      return "";
    }
    function decodeEmbedShortener(url) {
      const u = String(url || "");
      if (!/embedshortener\.|fkplayer\.|shortener|fkplayer/i.test(u)) return null;
      const tok = u.split("/e/").pop().split(/[?#]/)[0];
      const parts = tok.split(".");
      if (parts.length < 2) return null;
      let payload = null;
      try {
        payload = JSON.parse(base64Decode(parts[1]));
      } catch (e) {
        return null;
      }
      if (!payload) return null;
      if (payload.embed && /^https?:/i.test(payload.embed)) return payload.embed;
      if (payload.link) {
        const decoded = base64Decode(payload.link);
        if (/^https?:/i.test(decoded)) return decoded;
      }
      return null;
    }
    async function resolvePrimeload(embedUrl) {
      const html = await fetchPage(embedUrl, "https://embedshortener.co/");
      if (!html) return null;
      const mirrors = [...new Set([...html.matchAll(/["'](\/\/[a-z0-9.-]+\.[a-z]{2,}\/[A-Za-z0-9_-]{6,}\/\d+)["']/gi)].map((m) => "https:" + m[1]))];
      for (const mirror of mirrors.slice(0, 4)) {
        try {
          const page = await fetchPage(mirror, embedUrl);
          if (!page) continue;
          const direct = extractM3u8(page);
          if (direct) return { url: direct, server: "Primeload", quality: "1080p", headers: { "User-Agent": UA2, Referer: mirror } };
          for (const m of page.matchAll(/atob\(\s*["']([A-Za-z0-9+/=]{40,})["']\s*\)/g)) {
            const dec = base64Decode(m[1]);
            const u2 = extractM3u8(dec);
            if (u2) return { url: u2, server: "Primeload", quality: "1080p", headers: { "User-Agent": UA2, Referer: mirror } };
          }
        } catch (e) {
        }
      }
      return null;
    }
    async function resolveGenericPage(embedUrl) {
      const html = await fetchPage(embedUrl, embedUrl);
      if (!html) return null;
      let m3u8 = extractM3u8(html);
      if (!m3u8) {
        const m = html.match(/(?:file|source|src)\s*[:=]\s*["']([^"']+\.(?:m3u8|mp4)[^"']*)["']/i);
        if (m) m3u8 = m[1];
      }
      if (!m3u8) {
        const rel = html.match(/["'](\/\/[^"'\s]+\.m3u8[^"'\s]*)["']/i);
        if (rel) m3u8 = "https:" + rel[1];
      }
      if (!m3u8) return null;
      if (m3u8.startsWith("//")) m3u8 = "https:" + m3u8;
      if (!/^https?:/i.test(m3u8)) {
        try {
          m3u8 = new URL(m3u8, embedUrl).href;
        } catch (e) {
          return null;
        }
      }
      let host = "";
      try {
        host = new URL(embedUrl).origin + "/";
      } catch (e) {
      }
      return { url: m3u8, server: "Wrapper", quality: "1080p", headers: { "User-Agent": UA2, Referer: host || embedUrl } };
    }
    async function resolveEmbed(embedUrl) {
      if (isDeadEmbedHost(embedUrl)) return null;
      const unwrapped = decodeEmbedShortener(embedUrl);
      if (unwrapped) {
        const inner = await resolveEmbed(unwrapped);
        if (inner) return inner;
      }
      const u = (embedUrl || "").toLowerCase();
      let s = null;
      if (u.includes("uqload") || u.includes("oneupload")) s = await resolveUqload(embedUrl);
      else if (u.includes("goodstream")) s = await resolveGoodstream(embedUrl);
      else if (u.includes("vimeos")) s = await resolveVimeos(embedUrl);
      else if (u.includes("primeload")) s = await resolvePrimeload(embedUrl);
      else if (u.includes("bysezoxexe")) s = await resolveBysezoxexe(embedUrl);
      else if (u.includes("audinifer")) s = await resolveAudinifer(embedUrl);
      else if (u.includes("vidara")) s = await resolveVidara(embedUrl);
      else if (u.includes("voe")) s = await resolveVoe(embedUrl);
      else if (u.includes("flaswish") || u.includes("hglink") || u.includes("hglamioz") || u.includes("streamwish") || u.includes("hlswish") || u.includes("wishfast") || u.includes("awish") || u.includes("filelions") || u.includes("wishembed") || u.includes("dhcplay")) s = await resolveStreamWish(embedUrl);
      else if (u.includes("vidhide") || u.includes("dintezuvio") || u.includes("minochinos") || u.includes("morencius") || u.includes("movearnpre") || u.includes("luluvdo")) s = await resolveVidHide(embedUrl);
      else if (u.includes("dood") || u.includes("ds2play")) s = await resolveDood(embedUrl);
      else if (u.includes("ok.ru") || u.includes("odnoklassniki")) s = await resolveOkru(embedUrl);
      if (!s) s = await resolveGenericPage(embedUrl);
      if (s && s.url && s.url !== embedUrl && !isKnownFakeDirectUrl(s.url)) return await validateStream(s);
      return null;
    }
    async function resolveFastream(embedUrl) {
      const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
      const headers = {
        "User-Agent": ua,
        "Referer": "https://fastream.to/",
        "Origin": "https://fastream.to",
        "Accept": "*/*",
        "Accept-Language": "es-MX,es;q=0.9,en;q=0.8"
      };
      const playbackHeaders = { "User-Agent": ua, "Referer": "https://fastream.to/", "Accept-Language": headers["Accept-Language"] };
      const qualityOf = function(u) {
        u = String(u).toLowerCase();
        return u.indexOf("1080") >= 0 ? "1080p" : u.indexOf("720") >= 0 ? "720p" : u.indexOf("480") >= 0 ? "480p" : u.indexOf("360") >= 0 ? "360p" : "HD";
      };
      if (/\.m3u8/i.test(embedUrl)) return { url: embedUrl, server: "Fastream", quality: qualityOf(embedUrl), headers: playbackHeaders };
      try {
        const html = await fetch(embedUrl, { headers, signal: timeoutSignal(15e3) }).then(function(r) {
          return r.text();
        });
        let code = html;
        const packed = html.match(/eval\(function\(p,a,c,k,e,[dr]\)\{[\s\S]*?\}\('([\s\S]*?)',(\d+),(\d+),'([\s\S]*?)'\.split\('\|'\)/);
        if (packed) code = unpackPacker(packed[1], parseInt(packed[2], 10), parseInt(packed[3], 10), packed[4].split("|"));
        let m = code.match(/(https?:\/\/[^"'\s]+\.m3u8[^"'\s]*)/i) || html.match(/(https?:\/\/[^"'\s]+\.m3u8[^"'\s]*)/i);
        if (!m) {
          const fm = code.match(/file\s*:\s*["']([^"']+)["']/i) || html.match(/file\s*:\s*["']([^"']+)["']/i);
          if (fm) m = [null, fm[1]];
        }
        if (!m) return null;
        let url = m[1];
        if (url.indexOf("//") === 0) url = "https:" + url;
        return { url, server: "Fastream", quality: qualityOf(url), headers: playbackHeaders };
      } catch (e) {
        return null;
      }
    }
    function unpackPacker(p, a, c, k) {
      try {
        while (c--) {
          if (k[c]) p = p.replace(new RegExp("\\b" + intToBase(c, a) + "\\b", "g"), k[c]);
        }
        return p;
      } catch (e) {
        return p;
      }
    }
    function intToBase(n, base) {
      const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (n === 0) return alphabet[0];
      let out = "";
      while (n > 0) {
        out = alphabet[n % base] + out;
        n = Math.floor(n / base);
      }
      return out;
    }
    module2.exports = {
      resolveUqload,
      resolveGoodstream,
      resolveVimeos,
      resolveBysezoxexe,
      resolveAudinifer,
      resolveVidara,
      resolveFastream,
      resolveVoe,
      resolveStreamWish,
      resolveVidHide,
      resolveDood,
      resolveOkru,
      resolveEmbed,
      validateStream,
      isPlayableMediaUrl,
      isKnownFakeDirectUrl,
      detectHlsQuality,
      fetchPage,
      decodeEmbedShortener,
      resolvePrimeload,
      resolveGenericPage,
      base64Decode
    };
  }
});

// ../../../../../../mnt/c/Users/carlo/latinuvio-fix/providers/doramasflix.js
(function() {
  var g = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : null;
  if (!g || typeof g.fetch !== "function" || g.fetch.__RETRY_WRAPPED__) return;
  var _f = g.fetch;
  function _timeoutSignal(ms) {
    try {
      if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") return AbortSignal.timeout(ms);
    } catch (e) {
    }
    try {
      if (typeof AbortController === "function" && typeof setTimeout === "function") {
        var c = new AbortController();
        var t = setTimeout(function() {
          try {
            c.abort();
          } catch (e) {
          }
        }, ms);
        return c.signal;
      }
    } catch (e) {
    }
    return void 0;
  }
  function _retryFetch(url, options) {
    if (options && typeof options === "object" && !options.signal) {
      var t = typeof options.timeout === "number" ? options.timeout : 15e3;
      if (t > 0) {
        options = Object.assign({}, options, { signal: _timeoutSignal(t) });
        delete options.timeout;
      }
    }
    return new Promise(function(resolve, reject) {
      var attempt = 0, retries = 2, base = 400, max = 3200;
      function go() {
        _f(url, options).then(function(res) {
          if (res && (res.status === 429 || res.status === 408 || res.status >= 500 && res.status < 600) && attempt < retries) {
            attempt++;
            setTimeout(go, Math.min(max, base * Math.pow(2, attempt - 1)) + Math.floor(Math.random() * 150));
          } else {
            resolve(res);
          }
        }).catch(function(err) {
          if (err && err.name === "AbortError") {
            reject(err);
            return;
          }
          if (attempt < retries) {
            attempt++;
            setTimeout(go, Math.min(max, base * Math.pow(2, attempt - 1)) + Math.floor(Math.random() * 150));
          } else {
            reject(err);
          }
        });
      }
      go();
    });
  }
  _retryFetch.__RETRY_WRAPPED__ = true;
  try {
    g.fetch = _retryFetch;
  } catch (e) {
  }
})();
var streamLabels = (function() {
  try {
    return require_stream_labels();
  } catch (e) {
    return null;
  }
})();
var buildStreamLabel = streamLabels ? streamLabels.buildStreamLabel : function(s, pn) {
  var q = s.quality || "HD", sr = s.serverName || s.serverLabel || s.servername || "";
  var l = s.lang || s.language || s.audio || "Latino", r = s.isReal === true;
  return { name: pn + " - " + q + (r ? " \u2705" : ""), title: l + " - " + sr, quality: q, _resWeight: 0, _sizeWeight: 0 };
};
var API = "https://user-api.seriesapi.co/graphql";
var SITE = "https://doramasflix.in";
var APP_ID = "com.asiapp.doramasgo";
var TMDB_KEY = "439c478a771f35c05022f9feabcca01c";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
var GQL_HEADERS = {
  "Content-Type": "application/json",
  "Accept": "application/json",
  "User-Agent": UA,
  "Origin": SITE,
  "Referer": SITE + "/"
};
var DEBUG = false;
var log = (...a) => {
  if (DEBUG) console.log("[DoramasFlix]", ...a);
};
async function gql(query, variables) {
  try {
    const res = await fetch(API, { method: "POST", headers: GQL_HEADERS, body: JSON.stringify({ query, variables }) });
    if (!res.ok) {
      log("gql HTTP", res.status);
      return null;
    }
    const json = await res.json();
    if (json.errors) log("gql errors", JSON.stringify(json.errors).slice(0, 200));
    return json.data || null;
  } catch (e) {
    log("gql failed", e.message);
    return null;
  }
}
function cleanTitle(t) {
  return String(t || "").replace(/\(.*?\)/g, "").replace(/\[.*?\]/g, "").replace(/\s+/g, " ").trim();
}
async function tmdbTitles(id, type) {
  const out = [];
  for (const lang of ["es-MX", "en-US"]) {
    try {
      const r = await fetch(`https://api.themoviedb.org/3/${type}/${id}?api_key=${TMDB_KEY}&language=${lang}`, { headers: { "User-Agent": UA } });
      if (!r.ok) continue;
      const j = await r.json();
      const t = type === "movie" ? j.title || j.original_title : j.name || j.original_name;
      const o = type === "movie" ? j.original_title : j.original_name;
      for (const v of [t, o]) if (v && !out.includes(v)) out.push(v);
    } catch (e) {
    }
  }
  return out;
}
var SEARCH_Q = `query SearchFullDoramas($input: String!) {
  searchFullDoramas(input: $input, perPage: 12) {
    items { _id slug name name_es original_name first_air_date }
  }
}`;
var SEARCH_MOVIE_Q = `query SearchFullMovies($input: String!) {
  searchFullMovies(input: $input, perPage: 12) {
    items { _id slug name name_es original_name release_date }
  }
}`;
var EPISODE_Q = `query EpisodeDetailSlug($slug: String!) {
  detailEpisode(filter: { slug: $slug }) {
    _id name slug episode_number season_number serie_id serie_slug serie_name count_links
  }
}`;
var LINKS_Q = `query EpisodeLinksOnline($episode_id: ID!) {
  getEpisodeLinks(id: $episode_id, app: "${APP_ID}") {
    links_online { server lang link _id is_recommended }
  }
}`;
var MOVIE_LINKS_Q = `query MovieLinks($movie_id: ID!) {
  getMovieLinks(id: $movie_id, app: "${APP_ID}") {
    links_online { server lang link _id is_recommended }
  }
}`;
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
}
function pickMatch(items, titles) {
  if (!items || !items.length) return null;
  for (const title of titles) {
    const nq = norm(cleanTitle(title));
    if (!nq) continue;
    const exact = items.find((it) => norm(cleanTitle(it.name)) === nq || norm(cleanTitle(it.name_es)) === nq || norm(cleanTitle(it.original_name)) === nq);
    if (exact) return exact;
  }
  for (const title of titles) {
    const nq = norm(cleanTitle(title));
    if (!nq) continue;
    const loose = items.find((it) => {
      const cands = [it.name, it.name_es, it.original_name].map((v) => norm(cleanTitle(v))).filter(Boolean);
      return cands.some((c) => c.includes(nq) || nq.includes(c));
    });
    if (loose) return loose;
  }
  return items[0];
}
function episodeSlugCandidates(serieSlug, s, e) {
  return [
    `${serieSlug}-${s}x${e}`,
    `${serieSlug}-${s}x${e < 10 ? String(e).padStart(2, "0") : e}`,
    `${serieSlug}-${s}x1`
  ];
}
async function findEpisode(serieSlug, s, e) {
  for (const slug of episodeSlugCandidates(serieSlug, s, e)) {
    const d = await gql(EPISODE_Q, { slug });
    if (d && d.detailEpisode && d.detailEpisode._id) return d.detailEpisode;
  }
  return null;
}
function langLabel(code) {
  const c = String(code || "");
  if (c === "13111") return "Latino";
  if (c === "13109") return "Castellano";
  if (c === "13113") return "Subtitulado";
  return "Latino";
}
async function resolveLink(link) {
  let resolvers = null;
  try {
    resolvers = require_cdn_resolvers();
  } catch (e) {
    log("no cdn_resolvers", e.message);
  }
  if (resolvers && typeof resolvers.resolveEmbed === "function") {
    try {
      const s = await resolvers.resolveEmbed(link);
      if (s && s.url) return { url: s.url, quality: s.quality || "1080p", headers: s.headers || {}, server: s.server || "Embed" };
    } catch (e) {
      log("resolve failed", e.message);
    }
  }
  return null;
}
async function streamsFromLinks(links, label) {
  const streams = [];
  const seen = /* @__PURE__ */ new Set();
  for (const l of (links || []).slice(0, 10)) {
    const link = l.link || l.url;
    if (!link || seen.has(link)) continue;
    seen.add(link);
    const lang = langLabel(l.lang);
    const resolved = await resolveLink(link);
    if (!resolved) {
      log("unresolved", String(link).slice(0, 70));
      continue;
    }
    if (seen.has(resolved.url)) continue;
    seen.add(resolved.url);
    const quality = resolved.quality || "1080p";
    streams.push({
      name: `${label} - ${quality} \u2705`,
      title: `${lang} - ${resolved.server}`,
      url: resolved.url,
      quality,
      isReal: true,
      provider: resolved.server,
      language: lang,
      headers: resolved.headers
    });
  }
  return streams;
}
async function getStreams(id, type, season, episode, title) {
  const titles = [];
  if (title) titles.push(title);
  if (id) titles.push(...await tmdbTitles(id, type));
  if (!titles.length) {
    log("no title/id");
    return [];
  }
  log("resolving", id, type, "titles:", titles.join(" | "));
  if (type === "movie") {
    let items2 = null;
    for (const t of titles) {
      const data = await gql(SEARCH_MOVIE_Q, { input: t });
      items2 = data && data.searchFullMovies && data.searchFullMovies.items;
      if (items2 && items2.length) break;
    }
    const match2 = pickMatch(items2, titles);
    if (!match2) {
      log("movie not found");
      return [];
    }
    log("movie match", match2.slug);
    const links = await gql(MOVIE_LINKS_Q, { movie_id: match2._id });
    const list2 = links && links.getMovieLinks && links.getMovieLinks.links_online;
    if (!list2 || !list2.length) {
      log("no movie links");
      return [];
    }
    return await streamsFromLinks(list2, "DoramasFlix");
  }
  let items = null;
  for (const t of titles) {
    const data = await gql(SEARCH_Q, { input: t });
    items = data && data.searchFullDoramas && data.searchFullDoramas.items;
    if (items && items.length) break;
  }
  const match = pickMatch(items, titles);
  if (!match) {
    log("serie not found");
    return [];
  }
  log("serie match", match.slug);
  const ep = await findEpisode(match.slug, season || 1, episode || 1);
  if (!ep) {
    log("episode not found", match.slug, season, episode);
    return [];
  }
  log("episode", ep._id, ep.name, "links:", ep.count_links);
  const linkData = await gql(LINKS_Q, { episode_id: ep._id });
  const list = linkData && linkData.getEpisodeLinks && linkData.getEpisodeLinks.links_online;
  if (!list || !list.length) {
    log("no links for episode");
    return [];
  }
  const streams = await streamsFromLinks(list, "DoramasFlix");
  log("streams", streams.length);
  return streams;
}
module.exports = { getStreams };
(function() {
  if (typeof module === "undefined" || !module.exports) return;
  var _nuvioOrig = module.exports.getStreams;
  if (typeof _nuvioOrig !== "function" || _nuvioOrig.__DIRECT_ONLY__) return;
  var EMBED_HOST = /(voe\.sx|voe\.|streamwish|strwish|hlswish|awish|wishfast|embedwish|hanerix|filemoon|moonembed|bysesukior|bysesukop|vidhide|minochinos|dintezuvio|morencius|movearnpre|luluvdo|uqload|doodstream|dood\.|ds2play|mixdrop|streamtape|waaw|goodstream|vimeos|fastream|mp4upload|ok\.ru|okcdn|odnoklassniki|embed69|dramiyos|premilkyway|vidmoly|supervideo|streamlare|vibuxer|hglink|dhcplay|filelions|vidnest|dropcdn|barmonrey|rpmvid|vidsrc|playmogo|embedseek|tplayer|vidsonic|vidsuper|primeload|fkplayer|embedshortener|paulinito|zilla-networks|acek-cdn|cloudwindow-route|mega\.nz|mega\.co\.nz)/i;
  var DIRECT_EXT = /\.(m3u8|mp4|ts|mkv|webm|m4v|mov)(\?|#|$)/i;
  var MEDIA_PATH = /(\/m3u8\/|\/hls\/|\/hls2\/|master\.m3u8|playlist\.m3u8|video\.m3u8|\.urlset\/|\/manifest)/i;
  var isPlayable = function(s) {
    if (!s || s.isEmbed === true) return false;
    var u = String(s.url || "");
    if (!/^https?:\/\//i.test(u)) return false;
    if (DIRECT_EXT.test(u) || MEDIA_PATH.test(u)) return true;
    return !EMBED_HOST.test(u);
  };
  var fixHeaders = function(s) {
    if (!s || !s.url) return s;
    var u = String(s.url).toLowerCase();
    if (/vimeos\.|vms\.sh/.test(u)) {
      var h = {};
      for (var k in s.headers || {}) {
        if (!/^(referer|origin)$/i.test(k)) h[k] = s.headers[k];
      }
      s.headers = h;
    } else if (/mp4upload\.com/.test(u)) {
      s.headers = Object.assign({}, s.headers || {}, { Referer: s.url });
    }
    return s;
  };
  var wrapped = function() {
    var args = arguments, self2 = this;
    return Promise.resolve(_nuvioOrig.apply(self2, args)).then(function(r) {
      if (!Array.isArray(r)) return r;
      return r.map(fixHeaders).filter(isPlayable);
    });
  };
  wrapped.__DIRECT_ONLY__ = true;
  module.exports.getStreams = wrapped;
})();
