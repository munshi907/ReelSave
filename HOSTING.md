# ReelSave — সাইটটি অনলাইনে (পাবলিশ) কীভাবে দেবেন

এই ফাইলটিতে ধাপে ধাপে বাংলায় লেখা আছে — কী লাগবে, কোথায় খরচ কত, আর কীভাবে আপলোড করে লাইভ করবেন।

---

## ১. প্রথমে বুঝে নিন: কী লাগবে, কী লাগবে না

| প্রশ্ন | উত্তর |
|---|---|
| শুধু ডোমেইন কিনলেই হবে? | **না।** ডোমেইন হলো শুধু নাম/ঠিকানা (যেমন `reelsave.com`)। সাইট চালাতে **হোস্টিং** লাগবে। |
| কেমন হোস্টিং লাগবে? | **Node.js চালানো যায় এমন হোস্টিং** (VPS বা Docker/Node সাপোর্টওয়ালা ক্লাউড হোস্টিং)। কারণ ভিডিও খুঁজে আনা, জোড়া দেওয়া (ffmpeg) আর পাঠানো — সব আমাদের `server.js` সার্ভারই করে। |
| সাধারণ শেয়ার্ড হোস্টিং (cPanel) বা GitHub Pages/Netlify-তে চলবে? | **না।** ওগুলো শুধু স্ট্যাটিক ফাইল (HTML/CSS) দেখায়, Node সার্ভার চালাতে পারে না। |
| ডোমেইন কি বাধ্যতামূলক? | **না।** হোস্টিং কোম্পানি ফ্রি সাবডোমেইন দেয় (যেমন `reelsave-abc.onrender.com`)। চাইলে পরে নিজের ডোমেইন জুড়ে দেওয়া যায়। |
| খরচ কত? | নিচের টেবিল দেখুন। শুরুতে **ফ্রিতে টেস্ট** করা যায়, পাবলিক ব্যবহারের জন্য মাসে আনুমানিক **$5–7 (হোস্টিং)** + ডোমেইন চাইলে **বছরে $8–12**। |

### খরচের মোটামুটি হিসাব

| অপশন | খরচ | সুবিধা | অসুবিধা |
|---|---|---|---|
| **Render (Free)** | $0 | সবচেয়ে সহজ, কার্ড লাগে না | ১৫ মিনিট কেউ না ঢুকলে ঘুমিয়ে পড়ে; পরেরবার খুলতে ~৫০ সেকেন্ড; মাসে ১০০ GB ব্যান্ডউইথ |
| **Render (Starter)** | ~$7/মাস | ঘুমায় না | — |
| **Railway** | ~$5/মাস (Hobby) | খুব সহজ, অটো ডিপ্লয় | ব্যবহার অনুযায়ী বিল |
| **নিজের VPS** (Ubuntu) | $4–6/মাস | পুরো নিয়ন্ত্রণ, সস্তা ব্যান্ডউইথ | নিজে সেটআপ করতে হয় (SSH, Nginx/Caddy) |
| **ডোমেইন** | $8–12/বছর (.com) | নিজের নাম | না নিলেও চলে |

> ⚠️ সব ভিডিও আপনার সার্ভারের ভেতর দিয়ে যায়। একটা 4K ভিডিও ৭০০ MB পর্যন্ত হতে পারে। তাই ফ্রি প্ল্যানে শুধু টেস্ট করুন; অনেক মানুষ ব্যবহার করলে ব্যান্ডউইথ/খরচ বাড়বে।

---

## ২. কোন ফাইলগুলো আপলোড করবেন

`reelsave-publish.zip` ফাইলটি খুলুন। এর ভেতরে থাকবে:

```
server.js          ← সার্ভার (API + ভিডিও পাঠানো + ffmpeg জোড়া)
package.json
public/            ← ওয়েবসাইট (index.html, styles.css, app.js, favicon.svg)
Dockerfile         ← সার্ভারে Node + ffmpeg + yt-dlp বসিয়ে নেয়
.dockerignore
HOSTING.md         ← এই গাইড
README.md
```

**`bin/` ফোল্ডারটি (yt-dlp.exe, ffmpeg.exe) আপলোড করবেন না** — ওগুলো শুধু Windows-এর জন্য; Linux সার্ভারে চলে না। Dockerfile নিজেই সার্ভারে Linux-এর ffmpeg আর yt-dlp বসিয়ে নেয়। (GitHub-এ ১০০ MB-র বড় ফাইলও আপলোড হয় না, তাই bin/ বাদ দেওয়াই ঠিক।)

আপনার কম্পিউটারে আগের মতোই `start.bat` দিয়ে লোকালে চালাতে চাইলে `bin/` ফোল্ডারসহ পুরো `reels-downloader` ফোল্ডারটি রেখে দিন — কিছুই নষ্ট হয়নি।

---

## ৩. পদ্ধতি A — Render (সবচেয়ে সহজ, শুরু করার জন্য সেরা)

### ধাপ ১: GitHub-এ ফাইল তুলুন (ফ্রি)
1. https://github.com সাইন আপ করুন → **New repository** → নাম দিন `reelsave` → Public → **Create repository**।
2. পেজে **uploading an existing file** লিংকে চাপুন।
3. `reelsave-publish.zip` খুলে ভেতরের সব ফাইল ও `public` ফোল্ডার টেনে এনে ছাড়ুন → **Commit changes**।
   - ফোন/ব্রাউজারে ফোল্ডার টানতে অসুবিধা হলে: আগে `public` ফোল্ডারের ৪টি ফাইল আপলোড করুন, তারপর বাকিগুলো। (GitHub "Add file → Upload files"-এ ফোল্ডারও টেনে ছাড়া যায়।)

### ধাপ ২: Render-এ ডিপ্লয়
1. https://render.com → **Get Started** → **GitHub** দিয়ে সাইন আপ/লগইন (কার্ড লাগে না)।
2. **New +** → **Web Service** → আপনার `reelsave` রিপোজিটরি বাছুন → **Connect**।
3. সেটিংস:
   - **Language / Runtime:** `Docker` (Dockerfile আছে, নিজে থেকেই ধরে ফেলবে)
   - **Instance Type:** `Free`
   - আর কিছু বদলাতে হবে না (PORT, HOST, yt-dlp, ffmpeg — সব Dockerfile-এ সেট করা আছে)।
4. **Create Web Service** → ২–৫ মিনিট অপেক্ষা করুন → উপরে লিংক পাবেন, যেমন
   `https://reelsave-xxxx.onrender.com` — এটাই আপনার লাইভ সাইট!

> ফ্রি প্ল্যানে ১৫ মিনিট কেউ না ঢুকলে সার্ভার ঘুমিয়ে পড়ে; পরেরবার প্রথম লোডে ৩০–৬০ সেকেন্ড লাগে। এটা সমস্যা হলে Starter ($7/মাস) নিন।

### ধাপ ৩ (ঐচ্ছিক): নিজের ডোমেইন জুড়ুন
1. ডোমেইন কিনুন (নিচের ৬ নম্বর দেখুন)।
2. Render ড্যাশবোর্ড → আপনার সার্ভিস → **Settings → Custom Domains → Add Custom Domain** → `www.reelsave.com` বা `reelsave.com` লিখুন।
3. Render যে **CNAME** (বা A) রেকর্ড দেখাবে, সেটি ডোমেইন কোম্পানির DNS প্যানেলে বসান।
4. ৫–৩০ মিনিটে লাইভ + HTTPS (🔒) অটো হয়ে যাবে।

---

## ৪. পদ্ধতি B — Railway (Render-এর বিকল্প)

1. https://railway.app → **Login with GitHub**।
2. **New Project → Deploy from GitHub repo** → `reelsave` বাছুন।
3. Railway `Dockerfile` দেখে নিজেই বিল্ড করবে। শেষ হলে **Settings → Networking → Generate Domain** → লিংক পাবেন।
4. খরচ: Hobby প্ল্যানে ~$5/মাস (শুরুতে ট্রায়াল ক্রেডিট থাকে)।
5. ডোমেইন: একই জায়গায় **Custom Domain** → দেখানো CNAME/A রেকর্ড ডোমেইনের DNS-এ বসান।

---

## ৪.১ Netlify দিয়ে করা যাবে?

**সরাসরি পুরো সাইট না** — Netlify চলে স্ট্যাটিক ফাইল আর ছোট serverless function দিয়ে। আমাদের সার্ভারের দরকার দীর্ঘসময় চলা Node প্রসেস, ৩০ MB+ এর yt-dlp, ১০০ MB+ এর ffmpeg দিয়ে ভিডিও+অডিও জোড়া দেওয়া, আর মিনিটখানেক ধরে বড় ভিডিও স্ট্রিম করা — Netlify Function-এর সাইজ, ১০ সেকেন্ডের টাইমআউট ও স্টেটলেস মেমোরিতে এগুলো সম্ভব নয়। তাই শুধু Netlify দিয়ে ডাউনলোডার চলবে না।

**তবে হাইব্রিড উপায়ে Netlify ব্যবহার করা যায়** — Netlify-তে থাকবে শুধু ওয়েবসাইটের ফ্রন্টএন্ড (`public/` ফোল্ডার) আর আপনার ডোমেইন; আসল সার্ভার চলবে Render/Railway/VPS-এ:

1. আগে পদ্ধতি A/B অনুযায়ী Render/Railway-তে সার্ভার তুলে লিংক নিন, যেমন `https://reelsave-xxxx.onrender.com`।
2. `netlify.toml` ফাইলটি খুলে `YOUR-APP-URL`-এর জায়গায় ওই লিংক বসান।
3. Netlify → **Add new site → Deploy manually** → `public` ফোল্ডার আর `netlify.toml` টেনে ছাড়ুন (অথবা GitHub রিপো কানেক্ট করুন)।
4. Netlify `/api/...` কলগুলো নিজেই আপনার সার্ভারে পাঠাবে; ব্রাউজারে সাইট খুলবে `https://your-site.netlify.app` বা আপনার ডোমেইনে।

> ⚠️ বড় ভিডিও (বিশেষত 4K) Netlify প্রক্সির ভেতর দিয়ে যাওয়ার সময় মাঝপথে কেটে যেতে পারে — Netlify-র প্রক্সির সময়/সাইজ সীমার কারণে। নির্ভরযোগ্য উপায় চাইলে ডোমেইন সরাসরি Render/Railway/VPS-এর সাথে জুড়ুন (Custom Domain), মাঝখানে Netlify রাখবেন না।

---

## ৫. পদ্ধতি C — নিজের VPS (সস্তা ও স্বাধীন, একটু টেকনিক্যাল)

Ubuntu 24.04 VPS নিন (Hetzner CX22 ~$4/মাস, DigitalOcean ~$6/মাস, Contabo, বা বাংলাদেশি প্রোভাইডারের VPS)। তারপর SSH-তে ঢুকে (`ssh root@আপনার-IP`) এই কমান্ডগুলো:

```bash
apt update
apt install -y ffmpeg nginx git curl

# Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# yt-dlp (Linux বাইনারি)
curl -fsSL https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux -o /usr/local/bin/yt-dlp
chmod +x /usr/local/bin/yt-dlp

# অ্যাপের ফাইল
mkdir -p /opt/reelsave && cd /opt/reelsave
# রিপোজিটরি থেকে ক্লোন করুন, অথবা আপনার কম্পিউটার থেকে ফাইল কপি করুন:
# git clone https://github.com/আপনার-নাম/reelsave.git .
```

**সার্ভিস বানান** — `nano /etc/systemd/system/reelsave.service` খুলে লিখুন:

```ini
[Unit]
Description=ReelSave
After=network.target

[Service]
WorkingDirectory=/opt/reelsave
ExecStart=/usr/bin/node server.js
Environment=HOST=0.0.0.0
Environment=PORT=3000
Environment=YTDLP_PATH=/usr/local/bin/yt-dlp
Environment=FFMPEG_PATH=/usr/bin/ffmpeg
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
systemctl enable --now reelsave
systemctl status reelsave      # চালু আছে কিনা দেখুন
```

**ডোমেইন + HTTPS** (Caddy সবচেয়ে সহজ — সার্টিফিকেট নিজেই বানায়):

```bash
apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
apt update && apt install -y caddy
```

`/etc/caddy/Caddyfile`-এ লিখুন:

```
reelsave.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

```bash
systemctl reload caddy
```

- ডোমেইনের DNS-এ একটি **A রেকর্ড**: `@` → আপনার VPS-এর IP (আর `www` → একই IP)।
- ডোমেইন ছাড়া টেস্ট করতে চাইলে `http://আপনার-IP` দিয়েও `server.js` সোজাসুজি (পোর্ট 3000) দেখা যাবে — তখন `ufw allow 3000` লাগবে।

---

## ৬. ডোমেইন কোথা থেকে, কীভাবে

- **কেনার জায়গা:** Namecheap, Porkbun, Cloudflare Registrar, GoDaddy।
- **দাম:** `.com` বছরে ~$9–12; `.xyz` / `.online` প্রথম বছরে $1–3 (নবায়ন দাম পরে দেখে নিন)।
- **কী করবেন:** কিনে নিলে ডোমেইন কোম্পানির **DNS / Manage DNS** প্যানেলে গিয়ে:
  - Render/Railway-তে হোস্ট হলে → হোস্ট যে **CNAME** (বা A) দেয় সেটি বসান
  - VPS-এ হোস্ট হলে → **A** রেকর্ড, Value = VPS-এর IP
- DNS বদলালে ছড়াতে ৫ মিনিট থেকে কয়েক ঘণ্টা লাগতে পারে।

---

## ৭. পাবলিশের পর যত্ন নেওয়া

- **আপনার সাইট লাইভ কিনা দেখুন:** `https://আপনার-ঠিকানা/api/health` খুললে `{"ok":true,...}` দেখাবে।
- **yt-dlp পুরনো হয়ে গেলে** (Platform বদলালে মাঝে মাঝে ভিডিও না আসতে পারে):
  - Render: ড্যাশবোর্ড → **Manual Deploy → Clear build cache & deploy** (নতুন yt-dlp নামবে)
  - Railway: **Redeploy** (Docker লেয়ার নতুন করে বানাবে)
  - VPS: উপরের `curl ... yt-dlp_linux` কমান্ডটি আবার চালান → `systemctl restart reelsave`
- **TikTok:** প্রথমে একটি পাবলিক রিজলভার (tikwm) ব্যবহার হয়; ওটা সাময়িক বন্ধ থাকলে yt-dlp-এর মাধ্যমে চেষ্টা হয়।
- **বড় 4K ভিডিও** জোড়া দিতে সার্ভারে সময় লাগতে পারে; হোস্টিংয়ের টাইমআউট/ব্যান্ডউইথের দিকে খেয়াল রাখুন।
- **নিরাপত্তা/আইনি:** শুধু নিজের বা অনুমতি আছে এমন ভিডিও ডাউনলোডের কথা সাইটে লেখা আছে; ডোমেইন-ভিত্তিক ব্যবহার বাড়লে হোস্টের শর্তাবলিও দেখে নিন।

---

## ৮. সহজ চেকলিস্ট (Render পথ)

- [ ] `reelsave-publish.zip` খুলেছি
- [ ] GitHub-এ `reelsave` রিপো বানিয়ে ফাইলগুলো আপলোড করেছি
- [ ] Render → New Web Service → Docker → Free → Deploy করেছি
- [ ] `https://...onrender.com` লিংকে সাইট খুলেছে, একটা লিংক পেস্ট করে ভিডিও নেমেছে
- [ ] (চাইলে) ডোমেইন কিনে Custom Domain + CNAME বসিয়েছি
