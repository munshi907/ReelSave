'use strict';

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const YTDLP_BIN = process.env.YTDLP_PATH || path.join(__dirname, 'bin', process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp');
const FFMPEG_BIN = process.env.FFMPEG_PATH || path.join(__dirname, 'bin', process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');

const RESOLVE_TIMEOUT_MS = 60000;
const TOKEN_TTL_MS = 30 * 60 * 1000;
const BODY_LIMIT = 8 * 1024;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const PLATFORM_REFERER = {
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  youtube: 'https://www.youtube.com/',
  tiktok: 'https://www.tiktok.com/'
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

// Temporary media tokens: only URLs that our own extractor produced can be fetched,
// so the proxy can never be used to hit arbitrary hosts.
const store = new Map();

function issueToken(entry) {
  const token = crypto.randomBytes(18).toString('hex');
  store.set(token, Object.assign({ expires: Date.now() + TOKEN_TTL_MS }, entry));
  return token;
}

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.expires < now) store.delete(key);
  }
}, 60000).unref();

function normalizeUrl(raw) {
  if (typeof raw !== 'string') return null;
  const text = raw.trim();
  if (!text || text.length > 2048) return null;
  let parsed;
  try {
    parsed = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
  } catch (err) {
    return null;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
  if (parsed.username || parsed.password) return null;
  const host = parsed.hostname.toLowerCase();
  const match = (domain) => host === domain || host.endsWith('.' + domain);
  let platform = null;
  if (match('facebook.com') || match('fb.watch') || match('fb.me')) platform = 'facebook';
  else if (match('instagram.com') || match('instagr.am')) platform = 'instagram';
  else if (match('youtube.com') || match('youtu.be')) platform = 'youtube';
  else if (match('tiktok.com')) platform = 'tiktok';
  if (!platform) return null;
  parsed.protocol = 'https:';
  parsed.hash = '';
  return { url: parsed.toString(), platform: platform };
}

function isAllowedCdn(hostname) {
  const host = String(hostname || '').toLowerCase();
  const domains = [
    'fbcdn.net', 'fbsbx.com', 'facebook.com', 'fb.com', 'cdninstagram.com', 'instagram.com',
    'googlevideo.com', 'ytimg.com', 'ggpht.com', 'googleusercontent.com',
    'tiktokcdn.com', 'tiktokcdn-us.com', 'tiktokcdn-eu.com', 'tiktokv.com', 'tiktokv.us',
    'byteoversea.com', 'ibytedtos.com', 'tiktok.com'
  ];
  for (const domain of domains) {
    if (host === domain || host.endsWith('.' + domain)) return true;
  }
  return false;
}

function hostOf(url) {
  try {
    return new URL(url).hostname;
  } catch (err) {
    return '';
  }
}

function pathOf(url) {
  try {
    return new URL(url).pathname;
  } catch (err) {
    return '';
  }
}

function sendJson(res, status, payload) {
  if (res.headersSent) {
    res.end();
    return;
  }
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function fetchJson(url, timeoutMs) {
  return new Promise((resolve, reject) => {
    let request;
    try {
      request = https.get(url, {
        headers: { 'User-Agent': UA, 'Accept': 'application/json' },
        timeout: timeoutMs
      }, (upRes) => {
        if (upRes.statusCode !== 200) {
          upRes.resume();
          reject(new Error('HTTP ' + upRes.statusCode));
          return;
        }
        let body = '';
        upRes.setEncoding('utf8');
        upRes.on('data', (chunk) => {
          body += chunk;
          if (body.length > 2 * 1024 * 1024) {
            request.destroy();
            reject(new Error('too_large'));
          }
        });
        upRes.on('end', () => {
          try {
            resolve(JSON.parse(body));
          } catch (err) {
            reject(err);
          }
        });
        upRes.on('error', reject);
      });
      request.on('timeout', () => request.destroy(new Error('timeout')));
      request.on('error', (err) => reject(err.code === 'ETIMEDOUT' ? new Error('timeout') : err));
    } catch (err) {
      reject(err);
    }
  });
}

function runYtDlp(url) {
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(YTDLP_BIN, [
        '--dump-single-json',
        '--no-warnings',
        '--no-playlist',
        '--skip-download',
        '--no-progress',
        '--socket-timeout', '20',
        '--retries', '2',
        url
      ], { windowsHide: true });
    } catch (err) {
      reject({ code: 'server', detail: err.message });
      return;
    }

    let stdout = '';
    let stderr = '';
    let settled = false;

    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(value);
    };

    const timer = setTimeout(() => {
      try { child.kill(); } catch (err) {}
      finish(reject, { code: 'timeout' });
    }, RESOLVE_TIMEOUT_MS);

    child.stdout.on('data', (chunk) => { stdout += chunk.toString('utf8'); });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 8192) stderr += chunk.toString('utf8');
    });
    child.on('error', (err) => finish(reject, { code: 'server', detail: err.message }));
    child.on('close', (code) => {
      if (code !== 0) {
        finish(reject, { code: mapYtError(stderr), detail: stderr.slice(0, 500) });
        return;
      }
      try {
        finish(resolve, JSON.parse(stdout));
      } catch (err) {
        finish(reject, { code: 'server', detail: 'bad extractor output' });
      }
    });
  });
}

function mapYtError(stderr) {
  const text = (stderr || '').toLowerCase();
  if (/private|login|logged in|registered users|sign in|members[- ]only|not available in your/.test(text)) return 'private';
  if (/unsupported url|not a valid url|is not a facebook/.test(text)) return 'invalid';
  if (/unable to extract|no video|not found|404|does not exist|has been removed|no formats/.test(text)) return 'notfound';
  if (/403|forbidden|blocked|captcha|challenge/.test(text)) return 'blocked';
  if (/timed out|timeout/.test(text)) return 'timeout';
  return 'server';
}

// TikTok's website sits behind an anti-bot WAF that often blocks yt-dlp,
// so we try a public resolver API first and fall back to yt-dlp.
async function runTikwm(url) {
  const api = 'https://www.tikwm.com/api/?hd=1&url=' + encodeURIComponent(url);
  const payload = await fetchJson(api, 25000);
  const data = payload && payload.data;
  if (!payload || payload.code !== 0 || !data) {
    throw new Error('tikwm:' + ((payload && payload.msg) || 'failed'));
  }
  const play = typeof data.play === 'string' && /^https:\/\//i.test(data.play) ? data.play : '';
  const hdplay = typeof data.hdplay === 'string' && /^https:\/\//i.test(data.hdplay) ? data.hdplay : '';
  if (!play && !hdplay) throw new Error('tikwm:no video');
  if ((!play || isAllowedCdn(hostOf(play))) && (!hdplay || isAllowedCdn(hostOf(hdplay)))) {
    return data;
  }
  throw new Error('tikwm:unexpected host');
}

function tiktokInfo(data) {
  const author = data.author || {};
  return {
    id: data.id,
    title: data.title || '',
    uploader: author.unique_id || author.nickname || '',
    duration: data.duration,
    thumbnail: data.cover || data.origin_cover || ''
  };
}

function tiktokFormats(data) {
  const play = typeof data.play === 'string' && /^https:\/\//i.test(data.play) ? data.play : '';
  const hdplay = typeof data.hdplay === 'string' && /^https:\/\//i.test(data.hdplay) ? data.hdplay : '';
  const out = [];
  if (hdplay && hdplay !== play) {
    out.push({ label: 'HD', ext: 'mp4', url: hdplay, size: Number(data.hd_size) || 0 });
  }
  if (play) {
    out.push({ label: out.length ? 'SD' : 'HD', ext: 'mp4', url: play, size: Number(data.size) || 0 });
  }
  return out;
}

function stripTitleNoise(title, uploader) {
  let out = String(title || '').replace(/\s+/g, ' ').trim();
  out = out.replace(/^(?:\d[\d.,KkMm]*\s+(?:reactions?|shares?|comments?|views?|likes?)\s*(?:·\s*)?)+(\|\s*)?/i, '');
  if (uploader && out.toLowerCase().endsWith((' | ' + uploader).toLowerCase())) {
    out = out.slice(0, -(uploader.length + 3)).trim();
  }
  return out.replace(/^[\s|·-]+|[\s|·-]+$/g, '');
}

function slugify(text) {
  return String(text || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36)
    .replace(/-+$/g, '');
}

function formatDuration(seconds) {
  const total = Math.round(Number(seconds) || 0);
  if (!total) return '';
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
}

function tierLabel(height) {
  if (!height) return 'Video';
  if (height >= 2160) return '4K';
  if (height >= 1440) return '2K';
  if (height >= 1080) return 'Full HD';
  if (height >= 720) return 'HD';
  if (height >= 480) return 'SD';
  return height + 'p';
}

function codecScore(vcodec) {
  const codec = String(vcodec || '');
  if (/^avc1/.test(codec)) return 3;
  if (/^vp0?9/.test(codec)) return 2;
  if (/^av01/.test(codec)) return 1;
  return 0;
}

function pickSize(format) {
  const size = Number(format && (format.filesize || format.filesize_approx));
  return size > 0 ? size : 0;
}

// Collects the two highest-quality variants available: progressive files when the
// platform offers them, otherwise video-only + best m4a audio (merged with ffmpeg).
function collectFormats(info) {
  const list = Array.isArray(info.formats) ? info.formats : [];
  const usable = list.filter((f) => f && typeof f.url === 'string' && /^https:\/\//i.test(f.url) &&
    isAllowedCdn(hostOf(f.url)) && (!f.protocol || f.protocol === 'https'));

  const urlDims = new Map();
  const pathDims = new Map();
  for (const f of usable) {
    if (f.width && f.height) {
      const dims = { width: f.width, height: f.height };
      urlDims.set(f.url, dims);
      pathDims.set(pathOf(f.url), dims);
    }
  }

  const progressive = [];
  const videoOnly = [];
  const audioOnly = [];
  for (const f of usable) {
    if (f.vcodec === 'none' && f.acodec !== 'none') {
      if (/^m4a$/i.test(f.ext || '') && /^mp4a/i.test(f.acodec || '')) audioOnly.push(f);
      continue;
    }
    if (f.vcodec === 'none' || !f.vcodec && f.acodec === 'none') continue;
    if (f.acodec === 'none') {
      if (f.width && f.height && /^mp4$/i.test(f.ext || '')) videoOnly.push(f);
      continue;
    }
    progressive.push(f);
  }

  const heights = videoOnly.map((f) => Math.min(f.width, f.height)).filter(Boolean);
  const maxDash = heights.length ? Math.max.apply(null, heights) : 0;
  const minDash = heights.length ? Math.min.apply(null, heights) : 0;

  const candidates = [];
  const seenQ = new Set();

  for (const f of progressive) {
    let dims = (f.width && f.height) ? { width: f.width, height: f.height }
      : urlDims.get(f.url) || pathDims.get(pathOf(f.url)) || null;
    let inferred = false;
    if (!dims && f.format_id === 'hd' && maxDash) { dims = { height: maxDash }; inferred = true; }
    if (!dims && f.format_id === 'sd' && minDash) { dims = { height: minDash }; inferred = true; }
    const q = dims ? Math.min(dims.width || dims.height, dims.height || dims.width) : 0;
    candidates.push({
      kind: 'progressive',
      q,
      width: inferred ? null : (dims ? dims.width || null : null),
      height: inferred ? dims.height : (dims ? dims.height || null : null),
      tbr: Number(f.tbr) || 0,
      format: f
    });
  }

  if (audioOnly.length) {
    audioOnly.sort((a, b) => (Number(b.tbr) || 0) - (Number(a.tbr) || 0) || pickSize(b) - pickSize(a));
    const audio = audioOnly[0];
    const byQ = new Map();
    for (const f of videoOnly) {
      const q = Math.min(f.width, f.height);
      if (!byQ.has(q)) byQ.set(q, []);
      byQ.get(q).push(f);
    }
    for (const [q, group] of byQ) {
      group.sort((a, b) => codecScore(b.vcodec) - codecScore(a.vcodec) || (Number(b.tbr) || 0) - (Number(a.tbr) || 0));
      const video = group[0];
      candidates.push({
        kind: 'merged',
        q,
        width: video.width,
        height: video.height,
        tbr: Number(video.tbr) || 0,
        video,
        audio,
        format: video
      });
    }
  }

  const progressiveQs = new Set(candidates.filter((c) => c.kind === 'progressive').map((c) => c.q));
  const ranked = candidates.filter((c) => {
    if (c.kind === 'merged' && progressiveQs.has(c.q)) return false;
    if (c.q && seenQ.has(c.q)) return false;
    if (c.q) seenQ.add(c.q);
    return true;
  });

  ranked.sort((a, b) => b.q - a.q || (a.kind === 'progressive' ? 0 : 1) - (b.kind === 'progressive' ? 0 : 1) || b.tbr - a.tbr);

  const top = ranked.slice(0, 2);
  const previewEntry = ranked.find((c) => c.kind === 'progressive') || ranked[ranked.length - 1] || null;
  return { top, previewEntry };
}

function probeSize(url, referer) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (value) => {
      if (done) return;
      done = true;
      resolve(value);
    };
    let request;
    try {
      request = https.request(new URL(url), {
        method: 'GET',
        headers: {
          'User-Agent': UA,
          'Referer': referer || PLATFORM_REFERER.facebook,
          'Accept': '*/*',
          'Range': 'bytes=0-0'
        },
        timeout: 5000
      }, (upRes) => {
        let size = null;
        const range = upRes.headers['content-range'];
        if (range) {
          const match = /\/(\d+)\s*$/.exec(range);
          if (match) size = Number(match[1]) || null;
        } else if (upRes.headers['content-length']) {
          const len = Number(upRes.headers['content-length']);
          if (len > 1) size = len;
        }
        upRes.destroy();
        finish(size);
      });
      request.on('timeout', () => { request.destroy(); finish(null); });
      request.on('error', () => finish(null));
      request.end();
    } catch (err) {
      finish(null);
      return;
    }
    setTimeout(() => {
      try { request.destroy(); } catch (err) {}
      finish(null);
    }, 6000).unref();
  });
}

function entrySize(candidate, referer) {
  if (candidate.kind === 'merged') {
    const vs = pickSize(candidate.video);
    const as = pickSize(candidate.audio);
    if (vs && as) return Promise.resolve(vs + as);
    return Promise.all([
      vs ? Promise.resolve(vs) : probeSize(candidate.video.url, referer),
      as ? Promise.resolve(as) : probeSize(candidate.audio.url, referer)
    ]).then((sizes) => (sizes[0] && sizes[1] ? sizes[0] + sizes[1] : null));
  }
  const known = pickSize(candidate.format);
  return known ? Promise.resolve(known) : probeSize(candidate.format.url, referer);
}

async function handleResolve(req, res) {
  let rawBody;
  try {
    rawBody = await readBody(req, BODY_LIMIT);
  } catch (err) {
    return sendJson(res, 413, { ok: false, error: 'invalid' });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody || '{}');
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: 'invalid' });
  }

  const incoming = payload && typeof payload.url === 'string' ? payload.url.trim() : '';
  if (!incoming) return sendJson(res, 400, { ok: false, error: 'empty' });

  const normalized = normalizeUrl(incoming);
  if (!normalized) return sendJson(res, 400, { ok: false, error: 'invalid' });
  const url = normalized.url;
  const platform = normalized.platform;
  const referer = PLATFORM_REFERER[platform] || PLATFORM_REFERER.facebook;

  let info = null;
  let formatEntries = [];
  let previewUrl = null;
  let previewCandidate = null;

  if (platform === 'tiktok') {
    try {
      const tiktokData = await runTikwm(url);
      info = tiktokInfo(tiktokData);
      const tkFormats = tiktokFormats(tiktokData);
      const sizes = await Promise.all(tkFormats.map((f) => f.size ? Promise.resolve(f.size) : probeSize(f.url, referer)));
      formatEntries = tkFormats.map((f, i) => ({
        label: f.label,
        ext: f.ext,
        size: sizes[i] || null,
        width: null,
        height: null,
        merged: false,
        urls: [f.url]
      }));
      previewCandidate = { kind: 'progressive', format: { url: tiktokData.play || tiktokData.hdplay || formatEntries[0].urls[0] } };
    } catch (err) {
      info = null;
      formatEntries = [];
    }
  }

  if (!info) {
    try {
      info = await runYtDlp(url);
    } catch (err) {
      const code = (err && err.code) || 'server';
      const status = code === 'timeout' ? 504 : code === 'server' ? 502 : 422;
      console.warn('[resolve] failed', platform, code, err && err.detail ? String(err.detail).replace(/\s+/g, ' ').slice(0, 200) : '');
      return sendJson(res, status, { ok: false, error: code });
    }

    const collected = collectFormats(info);
    if (collected.top.length) {
      const sizes = await Promise.all(collected.top.map((c) => entrySize(c, referer)));
      formatEntries = collected.top.map((c, i) => ({
        label: tierLabel(c.q),
        ext: 'mp4',
        size: sizes[i] || null,
        width: c.width || null,
        height: c.height || null,
        merged: c.kind === 'merged',
        urls: c.kind === 'merged' ? [c.video.url, c.audio.url] : [c.format.url]
      }));
      if (collected.previewEntry) previewCandidate = collected.previewEntry;
    }
  }

  if (!formatEntries.length) return sendJson(res, 422, { ok: false, error: 'notfound' });

  const rawUploader = platform === 'facebook' ? (info.uploader || info.channel || '') : (info.channel || info.uploader || '');
  const uploader = String(rawUploader).trim().slice(0, 80);
  const titleSource = platform === 'youtube' || platform === 'tiktok'
    ? (info.title || info.description || '')
    : (info.description || info.title || info.fulltitle || '');
  let title = stripTitleNoise(titleSource, uploader);
  if (!title) title = 'Video';
  if (title.length > 160) title = title.slice(0, 159).trimEnd() + '…';

  const duration = Number(info.duration) || null;
  const durationText = formatDuration(duration);

  let thumbnail = null;
  if (typeof info.thumbnail === 'string' && /^https?:\/\//i.test(info.thumbnail)) {
    try {
      if (isAllowedCdn(new URL(info.thumbnail).hostname)) {
        const thumbToken = issueToken({
          kind: 'image',
          url: info.thumbnail,
          referer: referer,
          type: 'image/jpeg',
          filename: 'thumbnail.jpg'
        });
        thumbnail = '/api/thumb/' + thumbToken;
      }
    } catch (err) {}
  }

  const baseName = slugify(uploader) || 'video';
  const reelId = slugify(String(info.id || '')).slice(0, 20);

  const formats = [];
  for (const entry of formatEntries) {
    const labelSlug = slugify(entry.label) || 'video';
    const filename = 'reelsave-' + baseName + (reelId ? '-' + reelId : '') + '-' + labelSlug + '.mp4';
    let token;
    if (entry.merged) {
      token = issueToken({
        kind: 'merge',
        urls: entry.urls,
        referer: referer,
        type: 'video/mp4',
        filename: filename
      });
    } else {
      token = issueToken({
        kind: 'file',
        url: entry.urls[0],
        referer: referer,
        type: 'video/mp4',
        filename: filename
      });
    }
    const item = {
      id: labelSlug,
      label: entry.label,
      ext: 'mp4',
      size: entry.size || null,
      width: entry.width || null,
      height: entry.height || null,
      merged: !!entry.merged,
      url: '/api/file/' + token
    };
    formats.push(item);
  }
  if (previewCandidate) {
    const previewToken = previewCandidate.kind === 'merged'
      ? issueToken({ kind: 'merge', urls: [previewCandidate.video.url, previewCandidate.audio.url], referer: referer, type: 'video/mp4', filename: 'preview.mp4' })
      : issueToken({ kind: 'file', url: previewCandidate.format.url, referer: referer, type: 'video/mp4', filename: 'preview.mp4' });
    previewUrl = '/api/file/' + previewToken;
  }
  if (!previewUrl) previewUrl = formats[0].url;

  sendJson(res, 200, {
    ok: true,
    result: {
      platform: platform,
      title: title,
      uploader: uploader,
      duration: duration,
      durationText: durationText,
      thumbnail: thumbnail,
      preview: previewUrl,
      source: url,
      formats: formats
    }
  });
}

function handleMedia(req, res, token, inline) {
  const entry = store.get(token);
  if (!entry) return sendJson(res, 404, { ok: false, error: 'expired' });
  if (entry.expires < Date.now()) {
    store.delete(token);
    return sendJson(res, 404, { ok: false, error: 'expired' });
  }
  if (entry.kind === 'merge') return streamMerge(req, res, entry, inline);
  return streamFromUpstream(req, res, entry, inline, 0);
}

function isSafeUpstream(url) {
  try {
    const target = new URL(url);
    return /^https?:$/.test(target.protocol) && isAllowedCdn(target.hostname);
  } catch (err) {
    return false;
  }
}

// Pipes video-only + audio-only streams through ffmpeg and writes a fragmented MP4,
// so the user gets one MP4 file at the full source quality without temp files on disk.
function streamMerge(req, res, entry, inline) {
  const urls = Array.isArray(entry.urls) ? entry.urls : [];
  if (urls.length !== 2 || !urls.every(isSafeUpstream)) {
    return sendJson(res, 502, { ok: false, error: 'upstream' });
  }
  let ff;
  try {
    const args = ['-hide_banner', '-loglevel', 'error', '-nostdin'];
    for (const url of urls) {
      args.push('-user_agent', UA, '-referer', entry.referer || PLATFORM_REFERER.facebook, '-i', url);
    }
    args.push(
      '-map', '0:v:0', '-map', '1:a:0',
      '-c', 'copy',
      '-movflags', 'frag_keyframe+empty_moov+default_base_moof',
      '-f', 'mp4', 'pipe:1'
    );
    ff = spawn(FFMPEG_BIN, args, { windowsHide: true });
  } catch (err) {
    return sendJson(res, 502, { ok: false, error: 'server' });
  }

  let started = false;
  let stderr = '';
  let finished = false;

  const fail = () => {
    if (finished) return;
    finished = true;
    if (!res.headersSent) sendJson(res, 502, { ok: false, error: 'upstream' });
    else if (!res.writableEnded) res.end();
  };

  const begin = () => {
    if (started) return;
    started = true;
    res.writeHead(200, {
      'Content-Type': 'video/mp4',
      'Cache-Control': 'private, max-age=600',
      'Content-Disposition': (inline ? 'inline' : 'attachment') + '; filename="' + entry.filename.replace(/["\\\r\n]/g, '') + '"',
      'X-Content-Type-Options': 'nosniff'
    });
  };

  ff.stdout.once('data', (chunk) => {
    begin();
    res.write(chunk);
    ff.stdout.pipe(res);
  });
  ff.stderr.on('data', (chunk) => {
    if (stderr.length < 4096) stderr += chunk.toString('utf8');
  });
  ff.on('error', fail);
  ff.on('close', (code) => {
    if (finished) return;
    if (!started) {
      console.warn('[merge] ffmpeg failed', code, stderr.replace(/\s+/g, ' ').slice(0, 240));
      fail();
      return;
    }
    finished = true;
    if (!res.writableEnded) res.end();
  });
  res.on('close', () => {
    if (!res.writableEnded && !finished) {
      try { ff.kill(); } catch (err) {}
    }
  });
}

function streamFromUpstream(req, res, entry, inline, depth) {
  let target;
  try {
    target = new URL(entry.url);
  } catch (err) {
    return sendJson(res, 502, { ok: false, error: 'upstream' });
  }
  if (!/^https?:$/.test(target.protocol) || !isAllowedCdn(target.hostname)) {
    return sendJson(res, 502, { ok: false, error: 'upstream' });
  }

  const headers = {
    'User-Agent': UA,
    'Accept': '*/*',
    'Accept-Language': 'en-US,en;q=0.9',
    'Referer': entry.referer || PLATFORM_REFERER.facebook
  };
  if (req.headers.range) headers.Range = req.headers.range;

  const lib = target.protocol === 'http:' ? http : https;
  const upstream = lib.request(target, { method: 'GET', headers, timeout: 30000 }, (upRes) => {
    const status = upRes.statusCode || 502;

    if (status >= 300 && status < 400 && upRes.headers.location && depth < 4) {
      upRes.resume();
      try {
        entry.url = new URL(upRes.headers.location, target).toString();
      } catch (err) {
        return sendJson(res, 502, { ok: false, error: 'upstream' });
      }
      streamFromUpstream(req, res, entry, inline, depth + 1);
      return;
    }

    if (status !== 200 && status !== 206) {
      upRes.resume();
      return sendJson(res, 502, { ok: false, error: 'upstream' });
    }

    const out = {};
    out['Content-Type'] = upRes.headers['content-type'] || entry.type || 'application/octet-stream';
    if (upRes.headers['content-length']) out['Content-Length'] = upRes.headers['content-length'];
    if (upRes.headers['accept-ranges']) out['Accept-Ranges'] = upRes.headers['accept-ranges'];
    if (upRes.headers['content-range']) out['Content-Range'] = upRes.headers['content-range'];
    if (upRes.headers['last-modified']) out['Last-Modified'] = upRes.headers['last-modified'];
    if (upRes.headers['etag']) out['ETag'] = upRes.headers['etag'];
    out['Cache-Control'] = 'private, max-age=600';
    out['Content-Disposition'] = (inline ? 'inline' : 'attachment') + '; filename="' + entry.filename.replace(/["\\\r\n]/g, '') + '"';
    out['X-Content-Type-Options'] = 'nosniff';

    res.writeHead(status, out);
    upRes.pipe(res);
    upRes.on('error', () => res.destroy());
  });

  upstream.on('timeout', () => upstream.destroy(new Error('upstream timeout')));
  upstream.on('error', () => {
    if (!res.headersSent) sendJson(res, 502, { ok: false, error: 'upstream' });
    else res.destroy();
  });
  res.on('close', () => {
    if (!res.writableEnded) upstream.destroy();
  });
  upstream.end();
}

function serveStatic(req, res, pathname) {
  let relative;
  try {
    relative = decodeURIComponent(pathname);
  } catch (err) {
    return sendText(res, 400, 'Bad request');
  }
  if (relative === '/') relative = '/index.html';
  const filePath = path.normalize(path.join(PUBLIC_DIR, relative));
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return sendText(res, 403, 'Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) return sendText(res, 404, 'Not found');
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).on('error', () => res.destroy()).pipe(res);
  });
}

function sendText(res, status, text) {
  if (res.headersSent) return res.end();
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': Buffer.byteLength(text) });
  res.end(text);
}

const server = http.createServer((req, res) => {
  let pathname;
  let searchParams;
  try {
    const parsed = new URL(req.url, 'http://localhost');
    pathname = parsed.pathname;
    searchParams = parsed.searchParams;
  } catch (err) {
    return sendText(res, 400, 'Bad request');
  }

  if (pathname === '/api/resolve') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'method' });
    return handleResolve(req, res);
  }
  if (pathname.startsWith('/api/file/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false, error: 'method' });
    return handleMedia(req, res, pathname.slice('/api/file/'.length), searchParams.has('inline'));
  }
  if (pathname.startsWith('/api/thumb/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false, error: 'method' });
    return handleMedia(req, res, pathname.slice('/api/thumb/'.length), true);
  }
  if (pathname === '/api/health') return sendJson(res, 200, { ok: true, uptime: Math.round(process.uptime()) });
  if (pathname === '/favicon.ico') return serveStatic(req, res, '/favicon.svg');
  if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res, pathname);
  return sendText(res, 405, 'Method not allowed');
});

let port = PORT;
let attempts = 0;

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE' && !process.env.PORT && attempts < 20) {
    attempts += 1;
    port += 1;
    setTimeout(() => server.listen(port, HOST), 50);
    return;
  }
  console.error('Server error:', err.message || err);
  process.exit(1);
});

server.listen(port, HOST, () => {
  console.log('');
  console.log('  ReelSave is running');
  console.log('  Open in your browser:  http://localhost:' + port);
  console.log('  Press Ctrl+C to stop.');
  console.log('');
  if (process.argv.indexOf('--open') !== -1 && process.platform === 'win32') {
    try {
      spawn('cmd', ['/c', 'start', '', 'http://localhost:' + port], { windowsHide: true, detached: true, stdio: 'ignore' }).unref();
    } catch (err) {}
  }
});
