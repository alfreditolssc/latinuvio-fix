var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// ../../mnt/c/Users/carlo/latinuvio-fix/providers/stream_labels.js
var require_stream_labels = __commonJS({
  "../../mnt/c/Users/carlo/latinuvio-fix/providers/stream_labels.js"(exports2, module2) {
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

// ../../mnt/c/Users/carlo/latinuvio-fix/providers/entrepeliculasyseries.js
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
var CryptoJS = require("crypto-js");
function sha256Hex(str) {
  return CryptoJS.SHA256(String(str)).toString(CryptoJS.enc.Hex);
}
function sha256Bytes(str) {
  return CryptoJS.SHA256(String(str));
}
function b64ToLatin1(b64) {
  return CryptoJS.enc.Base64.parse(String(b64 || "")).toString(CryptoJS.enc.Latin1);
}
var TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";
var HOST = "https://entrepeliculasyseries.nz";
var USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
var HEADERS = {
  "User-Agent": USER_AGENT,
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "Accept-Language": "es-MX,es-US;q=0.9,es;q=0.8,en-US;q=0.7,en;q=0.6",
  "Referer": HOST + "/",
  "Connection": "keep-alive"
};
function cleanTitle(title) {
  if (!title) return "";
  return title.toLowerCase().replace(/\(.*?\)/g, "").replace(/\[.*?\]/g, "").replace(/:\s*.*?$/g, "").replace(/[-_]/g, " ").replace(/[^a-zA-Z0-9\sáéíóúÁÉÍÓÚñÑ]/g, "").replace(/\s+/g, " ").trim();
}
function getSearchQuery(title) {
  if (!title) return "";
  let q = title.split(":")[0];
  q = q.replace(/\(.*?\)/g, "").replace(/\[.*?\]/g, "");
  q = q.replace(/[^a-zA-Z0-9\s\-áéíóúÁÉÍÓÚñÑ]/g, "");
  return q.replace(/\s+/g, " ").trim();
}
async function getTMDBInfo(id, type) {
  const titles = /* @__PURE__ */ new Set();
  let year = "";
  let imdbId = "";
  const languages = ["es-MX", "es-ES", "en-US"];
  for (const lang of languages) {
    try {
      const url = `https://api.themoviedb.org/3/${type}/${id}?api_key=${TMDB_API_KEY}&language=${lang}`;
      const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } }).then((r) => r.json());
      const title = type === "movie" ? res.title : res.name;
      const original = type === "movie" ? res.original_title : res.original_name;
      if (title) titles.add(title);
      if (original) titles.add(original);
      if (!year) year = (res.release_date || res.first_air_date || "").substring(0, 4);
    } catch (e) {
      console.log(`[EntrePeliculas] TMDB Error (${lang}): ${e.message}`);
    }
  }
  try {
    const extUrl = `https://api.themoviedb.org/3/${type}/${id}/external_ids?api_key=${TMDB_API_KEY}`;
    const extRes = await fetch(extUrl, { headers: { "User-Agent": USER_AGENT } }).then((r) => r.json());
    imdbId = extRes.imdb_id || "";
  } catch (e) {
  }
  return titles.size > 0 ? { titles: Array.from(titles), year, imdbId } : null;
}
function decodeHtmlEntities(str) {
  if (!str) return "";
  return str.replace(/&amp;/g, "&").replace(/&#039;/g, "'").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#8211;/g, "\u2013").replace(/&#8217;/g, "'").replace(/&#8230;/g, "\u2026").replace(/&nbsp;/g, " ");
}
function localFetch(url, options = {}) {
  return fetch(url, {
    method: options.method || "GET",
    headers: Object.assign({}, HEADERS, options.headers || {}),
    redirect: "follow"
  }).then(function(res) {
    return res.text().then(function(data) {
      return { ok: res.status < 400, status: res.status, text: function() {
        return Promise.resolve(data);
      } };
    });
  });
}
async function fetchPage(url, extraHeaders = {}) {
  try {
    const res = await localFetch(url, { headers: extraHeaders });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } catch (e) {
    console.log(`[EntrePeliculas] Fetch error ${url}: ${e.message}`);
    return "";
  }
}
async function searchSite(query, type) {
  const url = `${HOST}/search?s=${encodeURIComponent(query)}`;
  console.log(`[EntrePeliculas] Searching: ${url}`);
  const html = await fetchPage(url);
  if (!html) return [];
  const clean = html.replace(/\n|\r|\t|\s{2}/g, "");
  const articles = [...clean.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)];
  const results = [];
  for (const art of articles) {
    const content = art[0];
    const hrefMatch = content.match(/href="([^"]+\/(?:pelicula|serie)\/[^"]+)"/);
    if (!hrefMatch) continue;
    let itemUrl = hrefMatch[1];
    if (itemUrl.startsWith("/")) itemUrl = HOST + itemUrl;
    const isMovie = itemUrl.includes("/pelicula/");
    const isTv = itemUrl.includes("/serie/");
    if (!isMovie && !isTv) continue;
    if (type === "movie" && !isMovie) continue;
    if (type === "tv" && !isTv) continue;
    const titleMatch = content.match(/alt="([^"]+)"/) || content.match(/<h2 class="title">(.*?)<\/h2>/);
    let title = titleMatch ? titleMatch[1] : "";
    title = decodeHtmlEntities(title).replace(/Ver\s+/, "").replace(/online en HD/i, "").replace(/- Película completa/i, "").replace(/- Serie completa/i, "").replace(/\(\d{4}\)/g, "").trim();
    const yearMatch = content.match(/<span class="tag">(\d{4})<\/span>/);
    const year = yearMatch ? yearMatch[1] : "";
    const slug = itemUrl.split("/").filter(Boolean).pop();
    results.push({ title, url: itemUrl, slug, year, type: isMovie ? "movie" : "tv" });
  }
  return results;
}
async function getEpisodeUrl(serieSlug, season, episode) {
  const serieUrl = `${HOST}/serie/${serieSlug}`;
  console.log(`[EntrePeliculas] Fetching serie page: ${serieUrl}`);
  const html = await fetchPage(serieUrl);
  if (!html) return null;
  const clean = html.replace(/\n|\r|\t|\s{2}/g, "");
  const seasonTabPattern = /id="season-tab-(\d+)"[^>]*>\s*Temporada\s*(\d+)\s*<\/button>/g;
  let seasonIdx = null;
  for (const m of clean.matchAll(seasonTabPattern)) {
    if (parseInt(m[2]) === parseInt(season)) {
      seasonIdx = m[1];
      break;
    }
  }
  if (seasonIdx === null) {
    console.log(`[EntrePeliculas] Season ${season} tab not found`);
    return null;
  }
  const seasonBlockRx = new RegExp('id="season-' + seasonIdx + '"([\\s\\S]*?)</div></div>');
  const seasonBlock = clean.match(seasonBlockRx);
  if (!seasonBlock) {
    console.log(`[EntrePeliculas] Season block ${seasonIdx} not found in HTML`);
    return null;
  }
  const epCards = [...seasonBlock[0].matchAll(/<div class="episode-card">[\s\S]*?href="([^"]+)"[\s\S]*?<div>([\s\S]*?)<\/div>[\s\S]*?<\/a>/g)];
  for (const ep of epCards) {
    const epHref = ep[1];
    const epLabel = ep[2].replace(/Episodio\s*/i, "").trim();
    if (parseInt(epLabel) === parseInt(episode)) {
      let epUrl = epHref.startsWith("http") ? epHref : HOST + epHref;
      console.log(`[EntrePeliculas] Matched S${season}E${episode}: ${epUrl}`);
      return epUrl;
    }
  }
  console.log(`[EntrePeliculas] Episode ${episode} not found in season ${season}`);
  return null;
}
async function getVidurlPage(vidurlPath) {
  const url = HOST + vidurlPath;
  console.log(`[EntrePeliculas] Fetching vidurl: ${url}`);
  const html = await fetchPage(url);
  if (!html) return null;
  const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
  const bigScript = scripts.find((m) => m[1].length > 5e3);
  if (!bigScript) {
    console.log("[EntrePeliculas] No big inline script found");
    return null;
  }
  const s = bigScript[1];
  const challengeM = s.match(/const (?:POW_CHALLENGE|LINK_CHALLENGE)\s*=\s*'([^']+)'/);
  const difficultyM = s.match(/const (?:POW_DIFFICULTY|LINK_DIFFICULTY)\s*=\s*(\d+)/);
  const saltM = s.match(/const (?:POW_SALT|LINK_SALT)\s*=\s*'([^']+)'/);
  if (!challengeM || !saltM) {
    console.log("[EntrePeliculas] challenge/salt not found in script");
    return null;
  }
  const challenge = challengeM[1];
  const difficulty = difficultyM ? parseInt(difficultyM[1]) : 0;
  const salt = saltM[1];
  const dataLinkM = s.match(/(?:const|let)\s+dataLink\s*=\s*(\[[\s\S]*?\]);/);
  if (!dataLinkM) {
    console.log("[EntrePeliculas] dataLink not found");
    return null;
  }
  let dataLink;
  try {
    dataLink = JSON.parse(dataLinkM[1]);
  } catch (e) {
    console.log("[EntrePeliculas] dataLink JSON parse error:", e.message);
    return null;
  }
  return { challenge, difficulty, salt, dataLink };
}
async function solvePoW(challenge, difficulty, salt) {
  if (!difficulty || difficulty < 1) {
    console.log("[EntrePeliculas] Modo clave directa (sin PoW)");
    return sha256Bytes(challenge + salt);
  }
  const prefix = "0".repeat(difficulty);
  let nonce = 0;
  console.log(`[EntrePeliculas] Solving PoW (difficulty=${difficulty})...`);
  while (true) {
    const hash = sha256Hex(challenge + nonce);
    if (hash.startsWith(prefix)) {
      console.log(`[EntrePeliculas] PoW solved at nonce=${nonce}, hash=${hash.substring(0, 16)}...`);
      return sha256Bytes(challenge + nonce + salt);
    }
    nonce++;
    if (nonce > 2e6) {
      console.log("[EntrePeliculas] PoW solving timed out");
      return null;
    }
  }
}
function aesDecrypt(encryptedBase64, aesKeyWordArray) {
  try {
    const raw = b64ToLatin1(encryptedBase64);
    const iv = CryptoJS.enc.Latin1.parse(raw.slice(0, 16));
    const ciphertext = CryptoJS.enc.Latin1.parse(raw.slice(16));
    const dec = CryptoJS.AES.decrypt({ ciphertext }, aesKeyWordArray, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    const out = dec.toString(CryptoJS.enc.Utf8);
    return out || null;
  } catch (e) {
    return null;
  }
}
var MIRRORS = {
  STREAMWISH: [
    "hlswish",
    "streamwish",
    "hglink",
    "hglamioz",
    "audinifer",
    "embedwish",
    "awish",
    "dwish",
    "strwish",
    "wishembed",
    "wishfast",
    "hanerix",
    "sfastwish",
    "jodwish",
    "swhoi",
    "swdyu",
    "playerwish"
  ],
  VIDHIDE: [
    "vidhide",
    "minochinos",
    "vadisov",
    "vaiditv",
    "amusemre",
    "callistanise",
    "vhaudm",
    "mdfury",
    "dintezuvio",
    "acek-cdn",
    "vedonm",
    "vidhidepro",
    "vidhidevip",
    "masukestin",
    "filelions"
  ],
  FILEMOON: [
    "filemoon",
    "moonalu",
    "moonembed",
    "bysedikamoum",
    "r66nv9ed",
    "398fitus",
    "bysejikuar",
    "fmoon"
  ],
  VOE: [
    "voe.sx",
    "voe-sx",
    "voex.sx",
    "marissashare",
    "cloudwindow",
    "marissasharecareer"
  ],
  DOODSTREAM: [
    "doodstream",
    "dood.",
    "d000d",
    "d0000d",
    "doodapi",
    "d0o0d",
    "do0od",
    "dooodster",
    "do7go",
    "ds2play",
    "ds2video"
  ],
  STREAMTAPE: ["streamtape"]
};
function isMirror(url, group) {
  const u = (url || "").toLowerCase();
  return (MIRRORS[group] || []).some((m) => u.includes(m));
}
function unpackEval(payload, radix, symtab) {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const unbase = (str) => {
    let result = 0;
    for (let i = 0; i < str.length; i++) {
      const pos = chars.indexOf(str[i]);
      if (pos === -1) return NaN;
      result = result * radix + pos;
    }
    return result;
  };
  return payload.replace(/\b([0-9a-zA-Z]+)\b/g, (match) => {
    const idx = unbase(match);
    if (isNaN(idx) || idx >= symtab.length) return match;
    return symtab[idx] && symtab[idx] !== "" ? symtab[idx] : match;
  });
}
function evalUnpack(script) {
  try {
    const m = script.match(/eval\(function\(p,a,c,k,e,[a-z]\)\{[\s\S]*?\}\s*\('([\s\S]+?)',\s*(\d+),\s*(\d+),\s*'([\s\S]+?)'\.split\('\|'\)/);
    if (!m) return null;
    return unpackEval(m[1], parseInt(m[2]), m[4].split("|"));
  } catch {
    return null;
  }
}
function localAtob(input) {
  if (!input) return "";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let str = String(input).replace(/=+$/, "").replace(/[\s\n\r\t]/g, "");
  let output = "";
  if (str.length % 4 === 1) return "";
  for (let bc = 0, bs, buffer, idx = 0; buffer = str.charAt(idx++); ~buffer && (bs = bc % 4 ? bs * 64 + buffer : buffer, bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0) {
    buffer = chars.indexOf(buffer);
  }
  return output;
}
async function resolveStreamwish(embedUrl) {
  try {
    const rawId = embedUrl.split("/").pop().replace(/\.html$/, "");
    const mirrors = [
      `https://hanerix.com/e/${rawId}`,
      `https://embedwish.com/e/${rawId}`,
      `https://hglink.to/e/${rawId}`,
      `https://streamwish.to/e/${rawId}`,
      `https://awish.pro/e/${rawId}`,
      `https://strwish.com/e/${rawId}`,
      `https://wishfast.top/e/${rawId}`,
      `https://sfastwish.com/e/${rawId}`,
      embedUrl
    ];
    const result = await new Promise((resolve) => {
      let resolved = false;
      let pending = mirrors.length;
      mirrors.forEach(async (mirror) => {
        try {
          const mirrorOrigin = new URL(mirror).origin;
          const resp = await fetch(mirror, { headers: { "Referer": mirror, "User-Agent": USER_AGENT } });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const html = await resp.text();
          if (html.includes("__vite_is_modern_browser") || html.length < 500) throw new Error("SPA page");
          let m3u8Url = null;
          const hashMatch = html.match(/[0-9a-f]{32}/i);
          if (hashMatch) {
            const dlUrl = `${mirrorOrigin}/dl?op=view&file_code=${rawId}&hash=${hashMatch[0]}&embed=1&referer=&adb=1&hls4=1`;
            const dlResp = await fetch(dlUrl, { headers: { "User-Agent": USER_AGENT, "Referer": mirror, "X-Requested-With": "XMLHttpRequest" } });
            if (dlResp.ok) {
              const dlText = await dlResp.text();
              const m = dlText.match(/https?:\/\/[^\s"']+\.m3u8[^\s"']*/);
              if (m) m3u8Url = m[0];
            }
          }
          if (!m3u8Url) {
            const fileMatch = html.match(/file\s*:\s*["']([^"']+)["']/i);
            if (fileMatch) m3u8Url = fileMatch[1];
          }
          if (!m3u8Url) {
            const bare = html.match(/https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*/i);
            if (bare) m3u8Url = bare[0];
          }
          if (m3u8Url && !resolved) {
            resolved = true;
            m3u8Url = m3u8Url.replace(/\\/g, "");
            if (m3u8Url.startsWith("/")) m3u8Url = mirrorOrigin + m3u8Url;
            resolve({ url: m3u8Url, mirror });
          }
        } catch (e) {
        } finally {
          pending--;
          if (pending === 0 && !resolved) resolve(null);
        }
      });
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          resolve(null);
        }
      }, 5e3);
    });
    if (!result) return null;
    return {
      url: result.url,
      server: "StreamWish",
      quality: "1080p",
      headers: { "Referer": result.mirror, "Origin": new URL(result.mirror).origin, "User-Agent": USER_AGENT }
    };
  } catch (e) {
    return null;
  }
}
async function resolveVidhide(embedUrl) {
  try {
    const origin = new URL(embedUrl).origin;
    const res = await fetch(embedUrl, { headers: { "User-Agent": USER_AGENT, "Referer": `${origin}/` } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    let finalUrl = null;
    const packedMatch = html.match(/eval\(function\(p,a,c,k,e,[rd]\)[\s\S]*?\.split\('\|'\)[^\)]*\)\)/);
    if (packedMatch) {
      const unpacked = evalUnpack(packedMatch[0]);
      if (unpacked) {
        const hlsMatch = unpacked.match(/"hls[24]"\s*:\s*"([^"]+)"/);
        if (hlsMatch) finalUrl = hlsMatch[1];
        if (!finalUrl) {
          const m3 = unpacked.match(/https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*/i);
          if (m3) finalUrl = m3[0];
        }
      }
    }
    if (!finalUrl) {
      const rawMatch = html.match(/"hls[24]"\s*:\s*"([^"]+)"/) || html.match(/file\s*:\s*["']([^"']+)["']/i);
      if (rawMatch) finalUrl = rawMatch[1];
    }
    if (!finalUrl) return null;
    if (!finalUrl.startsWith("http")) finalUrl = origin + finalUrl;
    return { url: finalUrl, server: "VidHide", quality: "1080p", headers: { "User-Agent": USER_AGENT, "Referer": `${origin}/`, "Origin": origin } };
  } catch (e) {
    return null;
  }
}
async function resolveVoe(embedUrl) {
  try {
    let res = await fetch(embedUrl, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let html = await res.text();
    if (html.includes("window.location.href") && html.length < 2e3) {
      const rm = html.match(/window\.location\.href\s*=\s*['"]([^'"]+)['"]/i);
      if (rm) {
        const next = await fetch(rm[1], { headers: { "User-Agent": USER_AGENT } });
        if (next.ok) html = await next.text();
      }
    }
    const jsonMatch = html.match(/<script type="application\/json">([\s\S]*?)<\/script>/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[1].trim());
        let encText = Array.isArray(parsed) ? parsed[0] : parsed;
        if (typeof encText === "string") {
          let decoded = encText.replace(/[a-zA-Z]/g, (c) => {
            const code = c.charCodeAt(0);
            const limit = c <= "Z" ? 90 : 122;
            const shifted = code + 13;
            return String.fromCharCode(limit >= shifted ? shifted : shifted - 26);
          });
          for (const n of ["@$", "^^", "~@", "%?", "*~", "!!", "#&"]) decoded = decoded.split(n).join("");
          const b64_1 = localAtob(decoded);
          if (b64_1) {
            let shifted = "";
            for (let j = 0; j < b64_1.length; j++) shifted += String.fromCharCode(b64_1.charCodeAt(j) - 3);
            const reversed = shifted.split("").reverse().join("");
            const decrypted = localAtob(reversed);
            if (decrypted) {
              const data = JSON.parse(decrypted);
              if (data?.source) return { url: data.source, server: "VOE", quality: "1080p", headers: { "User-Agent": USER_AGENT, "Referer": embedUrl } };
            }
          }
        }
      } catch (ex) {
      }
    }
    const m3 = html.match(/["'](https?:\/\/[^"']+?\.m3u8[^"']*?)['"]/i);
    if (m3) return { url: m3[1], server: "VOE", quality: "1080p", headers: { "Referer": embedUrl, "User-Agent": USER_AGENT } };
  } catch (e) {
  }
  return null;
}
async function resolveVimeos(embedUrl) {
  try {
    console.log("[Vimeos] Resolviendo: " + embedUrl);
    const html = await fetch(embedUrl, {
      headers: { "User-Agent": USER_AGENT, "Referer": "https://vimeos.net/", "Accept": "text/html,application/xhtml+xml" }
    }).then((r) => r.text());
    let vimeoIdMatch = html.match(/vimeo\.com\/video\/(\d+)/i);
    if (!vimeoIdMatch) vimeoIdMatch = embedUrl.match(/\/(\d{7,10})/);
    if (vimeoIdMatch) {
      const configRes = await fetch("https://player.vimeo.com/video/" + vimeoIdMatch[1] + "/config", {
        headers: { "User-Agent": USER_AGENT, "Referer": embedUrl }
      });
      if (configRes.ok) {
        const config = await configRes.json();
        const hlsUrl = config?.request?.files?.hls?.cdns?.default?.url;
        if (hlsUrl) return { url: hlsUrl, server: "Vimeos", quality: "1080p", headers: { "User-Agent": USER_AGENT, "Referer": "https://player.vimeo.com/" } };
      }
    }
    const packMatch = html.match(/eval\(function\(p,a,c,k,e,[dr]\)\{[\s\S]+?\}\('([\s\S]+?)',(\d+),(\d+),'([\s\S]+?)'\.split\('\|'\)/);
    if (packMatch) {
      console.log("[Vimeos] Usando Unpacker...");
      const symtab = packMatch[4].split("|");
      const radix = parseInt(packMatch[2]);
      const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const unbase = (str) => {
        let r = 0;
        for (let i = 0; i < str.length; i++) r = r * radix + chars.indexOf(str[i]);
        return r;
      };
      const unpacked = packMatch[1].replace(/\b(\w+)\b/g, (m) => {
        const idx = unbase(m);
        return symtab[idx] && symtab[idx] !== "" ? symtab[idx] : m;
      });
      const m3u8Match = unpacked.match(/["']([^"']+\.m3u8[^"']*)['"]/i);
      if (m3u8Match) return { url: m3u8Match[1], server: "Vimeos", quality: "1080p", headers: { "User-Agent": USER_AGENT, "Referer": "https://vimeos.net/" } };
    }
  } catch (err) {
    console.log("[Vimeos] Error:", err.message);
  }
  return null;
}
async function resolveGoodstream(embedUrl) {
  try {
    console.log(`[GoodStream] Resolviendo: ${embedUrl}`);
    const response = await fetch(embedUrl, {
      headers: { "User-Agent": USER_AGENT, "Referer": "https://goodstream.one/", "Accept": "text/html,*/*" }
    });
    if (!response.ok) return null;
    const html = await response.text();
    const match = html.match(/file:\s*"([^"]+)"/);
    if (!match) return null;
    const videoUrl = match[1];
    const qm = videoUrl.match(/[_-](\d{3,4})p/i);
    return { url: videoUrl, server: "GoodStream", quality: qm ? `${qm[1]}p` : "1080p", headers: { "Referer": embedUrl, "Origin": "https://goodstream.one", "User-Agent": USER_AGENT } };
  } catch (err) {
    return null;
  }
}
function serverNameToResolver(servername, url) {
  const sn = (servername || "").toLowerCase();
  if (sn.includes("vidhide") || sn.includes("filelions") || sn.includes("vidhidepro")) return resolveVidhide(url);
  if (sn.includes("streamwish") || sn.includes("wish") || sn.includes("hanerix")) return resolveStreamwish(url);
  if (sn.includes("voe")) return resolveVoe(url);
  if (sn.includes("filemoon") || sn.includes("moon")) return null;
  if (sn.includes("vimeos")) return resolveVimeos(url);
  if (sn.includes("goodstream")) return resolveGoodstream(url);
  return null;
}
async function resolveEmbed(url) {
  if (isMirror(url, "STREAMWISH")) return resolveStreamwish(url);
  if (isMirror(url, "VIDHIDE")) return resolveVidhide(url);
  if (isMirror(url, "VOE")) return resolveVoe(url);
  if (isMirror(url, "FILEMOON")) return null;
  if (isMirror(url, "DOODSTREAM")) return null;
  if (isMirror(url, "STREAMTAPE")) return null;
  const u = url.toLowerCase();
  if (u.includes("vimeos.net") || u.includes("vimeos.cc") || u.includes("vimeos.zip")) return resolveVimeos(url);
  if (u.includes("goodstream.one") || u.includes("goodstream.co")) return resolveGoodstream(url);
  return null;
}
function buildVidurlPath(imdbId, type, season, episode) {
  if (!imdbId) return null;
  if (type === "movie") return `/vidurl/${imdbId}/`;
  const epNum = String(episode).padStart(2, "0");
  return `/vidurl/${imdbId}-${season}x${epNum}/`;
}
async function getStreams(id, type, season, episode) {
  console.log(`[EntrePeliculas] Resolving ID=${id}, Type=${type}, Season=${season}, Episode=${episode}`);
  const info = await getTMDBInfo(id, type);
  if (!info) {
    console.log("[EntrePeliculas] TMDB lookup failed");
    return [];
  }
  let vidurlPath = null;
  if (info.imdbId) {
    vidurlPath = buildVidurlPath(info.imdbId, type, season, episode);
    console.log(`[EntrePeliculas] IMDB ID: ${info.imdbId} \u2192 vidurl: ${vidurlPath}`);
  }
  let episodeUrl = null;
  if (!vidurlPath || type === "tv") {
    for (const title of info.titles) {
      const query = getSearchQuery(title);
      if (!query) continue;
      const results = await searchSite(query, type);
      if (!results.length) continue;
      const cleaned = cleanTitle(title);
      let match = results.find((r) => {
        const rt = cleanTitle(r.title);
        return rt.includes(cleaned) || cleaned.includes(rt);
      });
      if (!match && results.length > 0) match = results[0];
      if (!match) continue;
      console.log(`[EntrePeliculas] Matched: "${match.title}" (${match.url})`);
      if (type === "movie") {
        const movieHtml = await fetchPage(match.url);
        if (!movieHtml) break;
        const ifrMatch = movieHtml.replace(/\n|\r|\t|\s{2}/g, "").match(/iframe[^>]+src="([^"]+\/vidurl\/[^"]+)"/i);
        if (ifrMatch) {
          vidurlPath = ifrMatch[1].startsWith("http") ? new URL(ifrMatch[1]).pathname : ifrMatch[1];
          console.log(`[EntrePeliculas] Movie vidurl from HTML: ${vidurlPath}`);
        }
        break;
      }
      if (type === "tv") {
        episodeUrl = await getEpisodeUrl(match.slug, season, episode);
        if (!episodeUrl) break;
        const epHtml = await fetchPage(episodeUrl);
        if (!epHtml) break;
        const ifrMatch = epHtml.replace(/\n|\r|\t|\s{2}/g, "").match(/iframe[^>]+src="([^"]+\/vidurl\/[^"]+)"/i);
        if (ifrMatch) {
          vidurlPath = ifrMatch[1].startsWith("http") ? new URL(ifrMatch[1]).pathname : ifrMatch[1];
          console.log(`[EntrePeliculas] TV episode vidurl from HTML: ${vidurlPath}`);
        }
        break;
      }
    }
  }
  if (!vidurlPath && info.imdbId && type === "tv") {
    vidurlPath = buildVidurlPath(info.imdbId, type, season, episode);
  }
  if (!vidurlPath) {
    console.log("[EntrePeliculas] Could not determine vidurl path");
    return [];
  }
  const vidurlData = await getVidurlPage(vidurlPath);
  if (!vidurlData) {
    console.log("[EntrePeliculas] vidurl page extraction failed");
    return [];
  }
  const { challenge, difficulty, salt, dataLink } = vidurlData;
  const aesKey = await solvePoW(challenge, difficulty, salt);
  if (!aesKey) {
    console.log("[EntrePeliculas] PoW solving failed");
    return [];
  }
  const streams = [];
  for (const langBlock of dataLink) {
    const rawLang = (langBlock.video_language || "").toUpperCase();
    let lang = "Lat";
    if (rawLang === "ESP" || rawLang === "CAST") lang = "Esp";
    else if (rawLang === "SUB" || rawLang === "VOSE") lang = "Sub";
    else if (rawLang === "LAT") lang = "Lat";
    for (const embed of langBlock.sortedEmbeds || []) {
      if (!embed.link || embed.type !== "video") continue;
      const sn = (embed.servername || "").toLowerCase();
      if (sn.includes("filemoon") || sn.includes("1fichier") || sn.includes("fireload")) continue;
      const decryptedUrl = aesDecrypt(embed.link, aesKey);
      if (!decryptedUrl || !decryptedUrl.startsWith("http")) {
        console.log(`[EntrePeliculas] Decrypt failed for ${embed.servername}: ${embed.link.substring(0, 40)}`);
        continue;
      }
      console.log(`[EntrePeliculas] Decrypted ${embed.servername} [${lang}]: ${decryptedUrl.substring(0, 80)}`);
      let resolved = await resolveEmbed(decryptedUrl);
      if (!resolved) resolved = await serverNameToResolver(embed.servername, decryptedUrl);
      if (resolved && resolved.url) {
        streams.push({
          provider: "EntrePeliculasySeries",
          title: `${resolved.quality || "HD"} \xB7 ${lang} \xB7 ${resolved.server}`,
          url: resolved.url,
          quality: resolved.quality || "HD",
          isEmbed: false,
          headers: resolved.headers || { Referer: decryptedUrl }
        });
      } else {
        streams.push({
          provider: "EntrePeliculasySeries",
          title: `HD \xB7 ${lang} \xB7 ${embed.servername}`,
          url: decryptedUrl,
          quality: "HD",
          isEmbed: true,
          headers: { Referer: HOST + "/" }
        });
      }
    }
  }
  return streams;
}
var __filterPlayable = /* @__PURE__ */ (function() {
  return function(sources) {
    var arr = sources || [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i];
      if (s && s.isEmbed) continue;
      if (s) out.push(s);
    }
    return out;
  };
})();
module.exports = { getStreams };
(function() {
  var _og = module.exports.getStreams;
  if (typeof _og === "function" && !_og.__PLAYABLE_WRAPPED__) {
    var _w = function() {
      var r = _og.apply(null, arguments);
      return Promise.resolve(r).then(function(s) {
        return __filterPlayable(s || []);
      });
    };
    _w.__PLAYABLE_WRAPPED__ = true;
    module.exports.getStreams = _w;
  }
})();
(function() {
  var _nuvioOrig = module.exports.getStreams;
  if (typeof _nuvioOrig !== "function" || _nuvioOrig.__NO_EMBED__) return;
  var wrapped = function() {
    var args = arguments, self2 = this;
    return Promise.resolve(_nuvioOrig.apply(self2, args)).then(function(r) {
      return Array.isArray(r) ? r.filter(function(s) {
        return !(s && s.isEmbed === true);
      }) : r;
    });
  };
  wrapped.__NO_EMBED__ = true;
  module.exports.getStreams = wrapped;
})();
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
