(function () {
  'use strict';

  var I18N = {
    en: {
      'meta.title': 'ReelSave — Video Downloader for Facebook, Instagram, YouTube & TikTok',
      'a11y.skip': 'Skip to downloader',
      'a11y.lang': 'Language',
      'a11y.platforms': 'Supported platforms',
      'nav.download': 'Downloader',
      'nav.how': 'How to use',
      'nav.features': 'Features',
      'nav.faq': 'FAQ',

      'hero.pill': 'Free · No sign-up · Up to 4K quality',
      'hero.title': 'Free <span class="hl">Video</span> Downloader',
      'hero.sub': 'Save videos from Facebook, Instagram, YouTube and TikTok in the highest quality — free, fast and without any app.',
      'hero.placeholder': 'Paste a Facebook, Instagram, YouTube or TikTok link…',
      'hero.inputAria': 'Video link',
      'hero.pasteAria': 'Paste link',
      'hero.button': 'Download',
      'hero.loading': 'Fetching video…',
      'hero.hint': 'Works with Facebook reels & videos, Instagram reels & posts, YouTube videos & Shorts and TikTok videos. No login needed.',

      'result.previewAria': 'Video preview',
      'result.note': 'Tip: the first button is the highest quality available for this video. If nothing happens after a few seconds, tap the button again.',
      'result.download': 'Download',
      'result.starting': 'Download starting…',

      'err.empty': 'Please paste a video link first.',
      'err.invalid': "That doesn't look like a Facebook, Instagram, YouTube or TikTok link. Copy the video link from the app and try again.",
      'err.private': "This video is private or needs a login, so it can't be downloaded.",
      'err.notfound': 'No video was found at this link. Check that the video is public and the whole link was copied.',
      'err.timeout': 'The server took too long to respond. Please try again in a moment.',
      'err.blocked': 'The platform temporarily blocked this request. Please try again in a moment.',
      'err.server': 'Something went wrong while fetching the video. Please try again.',
      'err.network': "Couldn't reach the server. Check your internet connection and try again.",
      'err.expired': 'This download link has expired. Please search the video again.',
      'err.upstream': "The platform didn't send the video. Please try again in a moment.",
      'paste.fail': "Couldn't read the clipboard — press and hold in the box and paste manually.",

      'how.title': 'How to download a video',
      'how.sub': 'Three easy steps — done in under a minute.',
      'how.s1t': 'Copy the video link',
      'how.s1d': 'Open Facebook, Instagram, YouTube or TikTok, find the video you want, tap Share and choose Copy link.',
      'how.s2t': 'Paste it above',
      'how.s2d': 'Paste the copied link into the box at the top of this page and tap Download.',
      'how.s3t': 'Pick quality & save',
      'how.s3d': 'Wait a few seconds, then choose one of the two highest qualities available. The MP4 downloads to your device.',

      'features.title': 'Why use ReelSave?',
      'features.sub': 'The simple, fast way to save videos from four platforms in original quality.',
      'features.f1t': 'Fast',
      'features.f1d': 'Most links are ready in under 10 seconds — no queues, no waiting rooms.',
      'features.f2t': 'Highest quality',
      'features.f2d': 'Full-quality video and audio streams are merged automatically — up to 4K, with nothing lost.',
      'features.f3t': 'Free & private',
      'features.f3d': 'No sign-up, unlimited downloads, and nothing is stored on our side.',

      'about.title': 'What is ReelSave?',
      'about.p': 'ReelSave is a free online video downloader for Facebook, Instagram, YouTube and TikTok. Paste a link and it finds the original video with sound in the best quality the platform offers — up to 4K — and saves it to your device as an MP4 file, so you can watch it offline, keep a backup or share it wherever you like.',
      'about.l1': 'Highest quality — up to 4K, Full HD, HD or SD, whatever the platform provides',
      'about.l2': 'Picture and sound together in one MP4 file, at full source quality',
      'about.l3': 'Preview the video before you download it',
      'about.l4': 'No app, plugin or account required',
      'about.l5': 'Facebook, Instagram, YouTube and TikTok links all work',
      'about.l6': 'Download links are temporary and never kept permanently',

      'faq.title': 'Frequently asked questions',
      'faq.sub': 'Everything you need to know before downloading your first video.',
      'faq.q1': 'How do I download a video with ReelSave?',
      'faq.a1': 'Open the app where the video is (Facebook, Instagram, YouTube or TikTok), tap Share on the video and choose Copy link. Paste the link into the box at the top of this page, tap Download, wait a few seconds, then choose one of the two qualities shown. The video is saved as an MP4 file on your device.',
      'faq.q2': 'Is ReelSave really free?',
      'faq.a2': 'Yes. ReelSave is completely free. There is no sign-up, no hidden fees and no limit on how many videos you can save.',
      'faq.q3': 'Do I need to install an app or extension?',
      'faq.a3': 'No. Everything works in your browser — Chrome, Safari, Firefox, Edge, Opera or any other browser on Android, iPhone, tablet or computer.',
      'faq.q4': 'Can I download private videos?',
      'faq.a4': 'No. ReelSave can only download public videos. If a video is private, friends-only or needs a login, it cannot be opened and cannot be downloaded.',
      'faq.q5': 'Does the downloaded video include sound?',
      'faq.a5': 'Yes. Every file is a complete MP4 with picture and sound together. ReelSave always offers the two highest qualities available for that video (up to 4K). When the best quality comes as separate video and audio streams, our server merges them automatically so nothing is lost.',
      'faq.q6': 'Why does a download take a few seconds to start?',
      'faq.a6': 'Our server first has to fetch the video from the platform and create a temporary download link. That usually takes 3–10 seconds. The download speed then depends on your internet connection.',
      'faq.q7': 'Is it legal to download videos?',
      'faq.a7': "Downloading a video you own, or one you have permission to save, is generally fine. Videos made by other people are their copyrighted work — don't re-upload or use them commercially without permission.",
      'faq.q8': "The link doesn't work. What should I do?",
      'faq.a8': 'Make sure the whole link was copied (for example facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… or tiktok.com/@user/video/…). Open the video in its app once, copy the link again and paste it here. Videos that need a login or have been deleted cannot be downloaded.',

      'footer.desc': 'Free video downloader for Facebook, Instagram, YouTube and TikTok. Paste a link, choose the highest quality and save the MP4 to your device.',
      'footer.col1': 'Tool',
      'footer.col2': 'Info',
      'footer.about': 'About ReelSave',
      'footer.legal': 'Usage & copyright',
      'footer.disclaimer': 'ReelSave is an independent tool and is not affiliated with Facebook, Instagram, YouTube or TikTok. Please download only videos you own or have permission to save.',
      'footer.rights': 'All rights reserved.'
    },

    bn: {
      'meta.title': 'ReelSave — Facebook, Instagram, YouTube ও TikTok ভিডিও ডাউনলোডার',
      'a11y.skip': 'ডাউনলোডারে যান',
      'a11y.lang': 'ভাষা',
      'a11y.platforms': 'সমর্থিত প্ল্যাটফর্ম',
      'nav.download': 'ডাউনলোডার',
      'nav.how': 'কীভাবে ব্যবহার করবেন',
      'nav.features': 'ফিচার',
      'nav.faq': 'প্রশ্নোত্তর',

      'hero.pill': 'ফ্রি · সাইন-আপ লাগে না · 4K পর্যন্ত কোয়ালিটি',
      'hero.title': 'ফ্রি <span class="hl">ভিডিও</span> ডাউনলোডার',
      'hero.sub': 'Facebook, Instagram, YouTube ও TikTok থেকে সবচেয়ে ভালো কোয়ালিটিতে ভিডিও সেভ করুন — ফ্রি, দ্রুত, কোনো অ্যাপ ছাড়াই।',
      'hero.placeholder': 'Facebook, Instagram, YouTube বা TikTok লিংক এখানে পেস্ট করুন…',
      'hero.inputAria': 'ভিডিওর লিংক',
      'hero.pasteAria': 'লিংক পেস্ট করুন',
      'hero.button': 'ডাউনলোড',
      'hero.loading': 'ভিডিও খোঁজা হচ্ছে…',
      'hero.hint': 'Facebook রিল ও ভিডিও, Instagram রিল ও পোস্ট, YouTube ভিডিও ও Shorts এবং TikTok ভিডিও — সব লিংক কাজ করে। লগইন লাগে না।',

      'result.previewAria': 'ভিডিওর প্রিভিউ',
      'result.note': 'টিপস: প্রথম বাটনটিই এই ভিডিওর সবচেয়ে ভালো কোয়ালিটি। কয়েক সেকেন্ডেও শুরু না হলে বাটনে আবার চাপুন।',
      'result.download': 'ডাউনলোড',
      'result.starting': 'ডাউনলোড শুরু হচ্ছে…',

      'err.empty': 'আগে একটি ভিডিওর লিংক পেস্ট করুন।',
      'err.invalid': 'এটি Facebook, Instagram, YouTube বা TikTok-এর লিংক মনে হচ্ছে না। অ্যাপ থেকে ভিডিওর লিংক কপি করে আবার চেষ্টা করুন।',
      'err.private': 'এই ভিডিওটি প্রাইভেট বা লগইন লাগে, তাই ডাউনলোড করা যাবে না।',
      'err.notfound': 'এই লিংকে কোনো ভিডিও পাওয়া যায়নি। ভিডিওটি পাবলিক এবং লিংকটি সম্পূর্ণ কিনা দেখুন।',
      'err.timeout': 'সার্ভার অনেক সময় নিচ্ছে। একটু পরে আবার চেষ্টা করুন।',
      'err.blocked': 'প্ল্যাটফর্মটি সাময়িকভাবে অনুরোধটি আটকে দিয়েছে। একটু পরে আবার চেষ্টা করুন।',
      'err.server': 'ভিডিও আনতে গিয়ে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      'err.network': 'সার্ভারে পৌঁছানো যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
      'err.expired': 'ডাউনলোডের সময় শেষ হয়ে গেছে। ভিডিওটি আবার খুঁজুন।',
      'err.upstream': 'প্ল্যাটফর্মটি ভিডিওটি পাঠাতে পারেনি। একটু পরে আবার চেষ্টা করুন।',
      'paste.fail': 'ক্লিপবোর্ড পড়া গেল না — বক্সে চেপে ধরে Paste করুন।',

      'how.title': 'ভিডিও কীভাবে ডাউনলোড করবেন',
      'how.sub': 'মাত্র তিনটি সহজ ধাপ — এক মিনিটেরও কম সময়।',
      'how.s1t': 'ভিডিওর লিংক কপি করুন',
      'how.s1d': 'Facebook, Instagram, YouTube বা TikTok খুলে পছন্দের ভিডিওটি বের করুন, Share বাটনে চাপুন এবং Copy link বেছে নিন।',
      'how.s2t': 'উপরে পেস্ট করুন',
      'how.s2d': 'কপি করা লিংকটি এই পেজের উপরের বক্সে পেস্ট করে Download বাটনে চাপুন।',
      'how.s3t': 'কোয়ালিটি বেছে সেভ করুন',
      'how.s3d': 'কয়েক সেকেন্ড অপেক্ষা করে সবচেয়ে ভালো দুটি কোয়ালিটির একটি বেছে নিন। MP4 ফাইলটি ডিভাইসে ডাউনলোড হয়ে যাবে।',

      'features.title': 'কেন ReelSave ব্যবহার করবেন?',
      'features.sub': 'চারটি প্ল্যাটফর্ম থেকে অরিজিনাল কোয়ালিটিতে ভিডিও সেভ করার সহজ ও দ্রুত উপায়।',
      'features.f1t': 'দ্রুত',
      'features.f1d': 'বেশিরভাগ লিংক ১০ সেকেন্ডের মধ্যেই তৈরি হয়ে যায় — লাইনে দাঁড়াতে হয় না।',
      'features.f2t': 'সর্বোচ্চ কোয়ালিটি',
      'features.f2d': 'ফুল-কোয়ালিটির ভিডিও ও অডিও স্ট্রিম স্বয়ংক্রিয়ভাবে জোড়া হয় — 4K পর্যন্ত, কিছুই কমে না।',
      'features.f3t': 'ফ্রি ও নিরাপদ',
      'features.f3d': 'কোনো সাইন-আপ নেই, আনলিমিটেড ডাউনলোড — আপনার কিছুই আমাদের কাছে সেভ হয় না।',

      'about.title': 'ReelSave কী?',
      'about.p': 'ReelSave হলো Facebook, Instagram, YouTube ও TikTok-এর জন্য একটি ফ্রি অনলাইন ভিডিও ডাউনলোডার। আপনি শুধু একটি লিংক পেস্ট করবেন, আর এটি শব্দসহ অরিজিনাল ভিডিওটি প্ল্যাটফর্মে থাকা সবচেয়ে ভালো কোয়ালিটিতে (4K পর্যন্ত) খুঁজে এনে MP4 ফাইল হিসেবে আপনার ডিভাইসে সেভ করবে — যাতে অফলাইনে দেখতে, ব্যাকআপ রাখতে বা যেখানে খুশি শেয়ার করতে পারেন।',
      'about.l1': 'সর্বোচ্চ কোয়ালিটি — 4K, Full HD, HD বা SD, প্ল্যাটফর্মে যা-ই থাকুক',
      'about.l2': 'একটি MP4 ফাইলেই ফুল কোয়ালিটিতে ছবি ও শব্দ',
      'about.l3': 'ডাউনলোডের আগে ভিডিওর প্রিভিউ দেখুন',
      'about.l4': 'কোনো অ্যাপ, প্লাগইন বা অ্যাকাউন্ট লাগে না',
      'about.l5': 'Facebook, Instagram, YouTube ও TikTok — সব লিংকই চলে',
      'about.l6': 'ডাউনলোড লিংক সাময়িক — স্থায়ীভাবে কিছুই রাখা হয় না',

      'faq.title': 'সাধারণ প্রশ্নোত্তর',
      'faq.sub': 'প্রথম ভিডিও ডাউনলোড করার আগে যা জানা দরকার।',
      'faq.q1': 'ReelSave দিয়ে ভিডিও কীভাবে ডাউনলোড করব?',
      'faq.a1': 'যে অ্যাপে ভিডিওটি আছে (Facebook, Instagram, YouTube বা TikTok) সেটি খুলে ভিডিওর Share বাটনে চাপুন এবং Copy link বেছে নিন। লিংকটি এই পেজের উপরের বক্সে পেস্ট করে Download বাটনে চাপুন, কয়েক সেকেন্ড অপেক্ষা করুন, তারপর দেখানো দুটি কোয়ালিটির একটি বেছে নিন। ভিডিওটি MP4 ফাইল হিসেবে আপনার ডিভাইসে সেভ হবে।',
      'faq.q2': 'ReelSave কি সত্যিই ফ্রি?',
      'faq.a2': 'হ্যাঁ। ReelSave সম্পূর্ণ ফ্রি। কোনো সাইন-আপ নেই, লুকানো খরচ নেই এবং কতগুলো ভিডিও সেভ করবেন তার কোনো সীমা নেই।',
      'faq.q3': 'কোনো অ্যাপ বা এক্সটেনশন ইনস্টল করতে হবে?',
      'faq.a3': 'না। সবকিছু আপনার ব্রাউজারেই চলে — Android, iPhone, ট্যাব বা কম্পিউটারের যেকোনো ব্রাউজারে (Chrome, Safari, Firefox, Edge, Opera)।',
      'faq.q4': 'প্রাইভেট ভিডিও ডাউনলোড করা যায়?',
      'faq.a4': 'না। ReelSave শুধু পাবলিক ভিডিও ডাউনলোড করতে পারে। ভিডিওটি প্রাইভেট, শুধু বন্ধুদের জন্য বা লগইন লাগলে সেটি খোলে না এবং ডাউনলোডও করা যায় না।',
      'faq.q5': 'ডাউনলোড করা ভিডিওতে শব্দ থাকে?',
      'faq.a5': 'হ্যাঁ। প্রতিটি ফাইল ছবি ও শব্দসহ সম্পূর্ণ MP4। ReelSave সবসময় ওই ভিডিওর জন্য থাকা সবচেয়ে ভালো দুটি কোয়ালিটি দেখায় (4K পর্যন্ত)। সেরা কোয়ালিটি আলাদা ভিডিও ও অডিও স্ট্রিমে এলে আমাদের সার্ভার সেগুলো স্বয়ংক্রিয়ভাবে জোড়া দেয়, তাই কিছুই কমে না।',
      'faq.q6': 'ডাউনলোড শুরু হতে কয়েক সেকেন্ড লাগে কেন?',
      'faq.a6': 'আমাদের সার্ভারকে প্রথমে প্ল্যাটফর্ম থেকে ভিডিওটি এনে একটি সাময়িক ডাউনলোড লিংক তৈরি করতে হয়। এতে সাধারণত ৩–১০ সেকেন্ড লাগে। এরপর ডাউনলোডের গতি নির্ভর করে আপনার ইন্টারনেট সংযোগের উপর।',
      'faq.q7': 'ভিডিও ডাউনলোড করা কি বৈধ?',
      'faq.a7': 'নিজের ভিডিও বা যেটি সেভ করার অনুমতি আছে সেটি ডাউনলোড করা সাধারণত সমস্যার নয়। অন্যের বানানো ভিডিও তাদের কপিরাইটকৃত কাজ — অনুমতি ছাড়া সেগুলো আবার আপলোড বা কমার্শিয়াল ব্যবহার করবেন না।',
      'faq.q8': 'লিংক কাজ করছে না — কী করব?',
      'faq.a8': 'লিংকটি সম্পূর্ণ কপি হয়েছে কিনা দেখুন (যেমন facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… বা tiktok.com/@user/video/…)। অ্যাপে ভিডিওটি একবার খুলে আবার লিংক কপি করে এখানে পেস্ট করুন। যেসব ভিডিওতে লগইন লাগে বা ডিলিট হয়ে গেছে, সেগুলো ডাউনলোড করা যায় না।',

      'footer.desc': 'Facebook, Instagram, YouTube ও TikTok-এর জন্য ফ্রি ভিডিও ডাউনলোডার। লিংক পেস্ট করুন, সর্বোচ্চ কোয়ালিটি বেছে নিন, MP4 ফাইলটি ডিভাইসে সেভ করুন।',
      'footer.col1': 'টুল',
      'footer.col2': 'তথ্য',
      'footer.about': 'ReelSave সম্পর্কে',
      'footer.legal': 'ব্যবহার ও কপিরাইট',
      'footer.disclaimer': 'ReelSave একটি স্বতন্ত্র টুল — Facebook, Instagram, YouTube বা TikTok-এর সাথে এর কোনো সম্পর্ক নেই। শুধু নিজের বা অনুমতি আছে এমন ভিডিও ডাউনলোড করুন।',
      'footer.rights': 'সর্বস্বত্ব সংরক্ষিত।'
    },

    hi: {
      'meta.title': 'ReelSave — Facebook, Instagram, YouTube और TikTok वीडियो डाउनलोडर',
      'a11y.skip': 'डाउनलोडर पर जाएँ',
      'a11y.lang': 'भाषा',
      'a11y.platforms': 'समर्थित प्लेटफ़ॉर्म',
      'nav.download': 'डाउनलोडर',
      'nav.how': 'कैसे उपयोग करें',
      'nav.features': 'फ़ीचर्स',
      'nav.faq': 'सवाल-जवाब',

      'hero.pill': 'मुफ़्त · साइन-अप नहीं · 4K तक क्वालिटी',
      'hero.title': 'फ़्री <span class="hl">वीडियो</span> डाउनलोडर',
      'hero.sub': 'Facebook, Instagram, YouTube और TikTok से सबसे अच्छी क्वालिटी में वीडियो सेव करें — मुफ़्त, तेज़ और बिना किसी ऐप के।',
      'hero.placeholder': 'Facebook, Instagram, YouTube या TikTok लिंक यहाँ पेस्ट करें…',
      'hero.inputAria': 'वीडियो लिंक',
      'hero.pasteAria': 'लिंक पेस्ट करें',
      'hero.button': 'डाउनलोड',
      'hero.loading': 'वीडियो ढूँढ़ा जा रहा है…',
      'hero.hint': 'Facebook रील्स और वीडियो, Instagram रील्स और पोस्ट, YouTube वीडियो और Shorts तथा TikTok वीडियो — सभी लिंक काम करते हैं। लॉगिन की ज़रूरत नहीं।',

      'result.previewAria': 'वीडियो प्रीव्यू',
      'result.note': 'टिप: पहला बटन ही इस वीडियो की सबसे अच्छी क्वालिटी है। कुछ सेकंड बाद भी कुछ न हो तो बटन पर फिर से टैप करें।',
      'result.download': 'डाउनलोड',
      'result.starting': 'डाउनलोड शुरू हो रहा है…',

      'err.empty': 'पहले वीडियो का लिंक पेस्ट करें।',
      'err.invalid': 'यह Facebook, Instagram, YouTube या TikTok का लिंक नहीं लगता। ऐप से वीडियो का लिंक कॉपी करके फिर से कोशिश करें।',
      'err.private': 'यह वीडियो प्राइवेट है या लॉगिन माँगता है, इसलिए इसे डाउनलोड नहीं किया जा सकता।',
      'err.notfound': 'इस लिंक पर कोई वीडियो नहीं मिला। देखें कि वीडियो पब्लिक है और पूरा लिंक कॉपी हुआ है।',
      'err.timeout': 'सर्वर ने बहुत समय लिया। थोड़ी देर बाद फिर कोशिश करें।',
      'err.blocked': 'प्लेटफ़ॉर्म ने अस्थायी रूप से यह अनुरोध रोक दिया है। थोड़ी देर बाद फिर कोशिश करें।',
      'err.server': 'वीडियो लाते समय कुछ गड़बड़ हो गई। फिर कोशिश करें।',
      'err.network': 'सर्वर से संपर्क नहीं हो सका। इंटरनेट कनेक्शन जाँचकर फिर कोशिश करें।',
      'err.expired': 'यह डाउनलोड लिंक खत्म हो गया है। वीडियो फिर से खोजें।',
      'err.upstream': 'प्लेटफ़ॉर्म ने वीडियो नहीं भेजा। थोड़ी देर बाद फिर कोशिश करें।',
      'paste.fail': 'क्लिपबोर्ड नहीं पढ़ा जा सका — बॉक्स में दबाकर रखें और खुद पेस्ट करें।',

      'how.title': 'वीडियो कैसे डाउनलोड करें',
      'how.sub': 'तीन आसान कदम — एक मिनट से भी कम में।',
      'how.s1t': 'वीडियो का लिंक कॉपी करें',
      'how.s1d': 'Facebook, Instagram, YouTube या TikTok खोलें, मनचाहा वीडियो ढूँढ़ें, Share दबाएँ और Copy link चुनें।',
      'how.s2t': 'ऊपर पेस्ट करें',
      'how.s2d': 'कॉपी किया लिंक इस पेज के ऊपर वाले बॉक्स में पेस्ट करें और Download दबाएँ।',
      'how.s3t': 'क्वालिटी चुनें और सेव करें',
      'how.s3d': 'कुछ सेकंड रुकें, फिर मिल रही दो सबसे अच्छी क्वालिटी में से एक चुनें। MP4 फ़ाइल आपके डिवाइस पर डाउनलोड हो जाएगी।',

      'features.title': 'ReelSave क्यों इस्तेमाल करें?',
      'features.sub': 'चार प्लेटफ़ॉर्म से ओरिजिनल क्वालिटी में वीडियो सेव करने का आसान और तेज़ तरीका।',
      'features.f1t': 'तेज़',
      'features.f1d': 'ज़्यादातर लिंक 10 सेकंड से कम में तैयार — कोई कतार नहीं, कोई इंतज़ार नहीं।',
      'features.f2t': 'सबसे अच्छी क्वालिटी',
      'features.f2d': 'फुल-क्वालिटी वीडियो और ऑडियो स्ट्रीम अपने-आप जुड़ जाते हैं — 4K तक, कुछ भी कम नहीं होता।',
      'features.f3t': 'मुफ़्त और प्राइवेट',
      'features.f3d': 'कोई साइन-अप नहीं, अनलिमिटेड डाउनलोड, और हमारी तरफ कुछ भी सेव नहीं होता।',

      'about.title': 'ReelSave क्या है?',
      'about.p': 'ReelSave Facebook, Instagram, YouTube और TikTok के लिए एक मुफ़्त ऑनलाइन वीडियो डाउनलोडर है। लिंक पेस्ट करें और यह आवाज़ के साथ ओरिजिनल वीडियो को प्लेटफ़ॉर्म की सबसे अच्छी क्वालिटी (4K तक) में ढूँढ़कर MP4 फ़ाइल के रूप में आपके डिवाइस पर सेव कर देता है — ऑफ़लाइन देखने, बैकअप रखने या कहीं भी शेयर करने के लिए।',
      'about.l1': 'सबसे अच्छी क्वालिटी — 4K, Full HD, HD या SD, प्लेटफ़ॉर्म पर जो भी हो',
      'about.l2': 'एक MP4 फ़ाइल में फुल क्वालिटी में तस्वीर और आवाज़',
      'about.l3': 'डाउनलोड से पहले वीडियो का प्रीव्यू देखें',
      'about.l4': 'कोई ऐप, प्लगइन या अकाउंट नहीं चाहिए',
      'about.l5': 'Facebook, Instagram, YouTube और TikTok — सभी लिंक चलते हैं',
      'about.l6': 'डाउनलोड लिंक अस्थायी होते हैं, कुछ भी हमेशा के लिए नहीं रखा जाता',

      'faq.title': 'आम सवाल-जवाब',
      'faq.sub': 'पहला वीडियो डाउनलोड करने से पहले जो जानना ज़रूरी है।',
      'faq.q1': 'ReelSave से वीडियो कैसे डाउनलोड करें?',
      'faq.a1': 'जिस ऐप में वीडियो है (Facebook, Instagram, YouTube या TikTok) उसे खोलें, वीडियो पर Share दबाएँ और Copy link चुनें। लिंक को इस पेज के ऊपर वाले बॉक्स में पेस्ट करें, Download दबाएँ, कुछ सेकंड रुकें और दिखाई गई दो क्वालिटी में से एक चुनें। वीडियो MP4 फ़ाइल के रूप में आपके डिवाइस पर सेव हो जाएगा।',
      'faq.q2': 'क्या ReelSave सच में मुफ़्त है?',
      'faq.a2': 'हाँ। ReelSave पूरी तरह मुफ़्त है। कोई साइन-अप नहीं, कोई छिपा शुल्क नहीं और कितने वीडियो सेव करेंगे इसकी कोई सीमा नहीं।',
      'faq.q3': 'क्या कोई ऐप या एक्सटेंशन इंस्टॉल करना होगा?',
      'faq.a3': 'नहीं। सब कुछ आपके ब्राउज़र में चलता है — Android, iPhone, टैबलेट या कंप्यूटर के किसी भी ब्राउज़र (Chrome, Safari, Firefox, Edge, Opera) में।',
      'faq.q4': 'क्या प्राइवेट वीडियो डाउनलोड हो सकते हैं?',
      'faq.a4': 'नहीं। ReelSave केवल पब्लिक वीडियो डाउनलोड कर सकता है। वीडियो प्राइवेट, दोस्तों-तक सीमित या लॉगिन वाला हो तो वह खुलता नहीं और डाउनलोड भी नहीं हो सकता।',
      'faq.q5': 'क्या डाउनलोड किए वीडियो में आवाज़ होती है?',
      'faq.a5': 'हाँ। हर फ़ाइल तस्वीर और आवाज़ के साथ पूरी MP4 होती है। ReelSave हमेशा उस वीडियो की दो सबसे अच्छी क्वालिटी दिखाता है (4K तक)। सबसे अच्छी क्वालिटी अलग वीडियो और ऑडियो स्ट्रीम में मिले तो हमारा सर्वर उन्हें अपने-आप जोड़ देता है, इसलिए कुछ कम नहीं होता।',
      'faq.q6': 'डाउनलोड शुरू होने में कुछ सेकंड क्यों लगते हैं?',
      'faq.a6': 'हमारे सर्वर को पहले प्लेटफ़ॉर्म से वीडियो लाकर एक अस्थायी डाउनलोड लिंक बनाना होता है। इसमें आमतौर पर 3–10 सेकंड लगते हैं। इसके बाद डाउनलोड की गति आपके इंटरनेट पर निर्भर करती है।',
      'faq.q7': 'क्या वीडियो डाउनलोड करना कानूनी है?',
      'faq.a7': 'अपना वीडियो या जिसे सेव करने की अनुमति हो उसे डाउनलोड करना आमतौर पर ठीक है। दूसरों के बनाए वीडियो उनका कॉपीराइट काम है — बिना अनुमति उन्हें दोबारा अपलोड या कमर्शियल इस्तेमाल न करें।',
      'faq.q8': 'लिंक काम नहीं कर रहा, क्या करें?',
      'faq.a8': 'देखें कि पूरा लिंक कॉपी हुआ है (जैसे facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… या tiktok.com/@user/video/…)। ऐप में वीडियो एक बार खोलकर लिंक फिर कॉपी करें और यहाँ पेस्ट करें। जिन वीडियो में लॉगिन चाहिए या जो हट गए हैं, वे डाउनलोड नहीं हो सकते।',

      'footer.desc': 'Facebook, Instagram, YouTube और TikTok के लिए मुफ़्त वीडियो डाउनलोडर। लिंक पेस्ट करें, सबसे अच्छी क्वालिटी चुनें और MP4 फ़ाइल डिवाइस पर सेव करें।',
      'footer.col1': 'टूल',
      'footer.col2': 'जानकारी',
      'footer.about': 'ReelSave के बारे में',
      'footer.legal': 'उपयोग और कॉपीराइट',
      'footer.disclaimer': 'ReelSave एक स्वतंत्र टूल है और Facebook, Instagram, YouTube या TikTok से इसका कोई संबंध नहीं है। कृपया केवल अपने या अनुमति वाले वीडियो ही डाउनलोड करें।',
      'footer.rights': 'सर्वाधिकार सुरक्षित।'
    },

    es: {
      'meta.title': 'ReelSave — Descargador de videos de Facebook, Instagram, YouTube y TikTok',
      'a11y.skip': 'Ir al descargador',
      'a11y.lang': 'Idioma',
      'a11y.platforms': 'Plataformas compatibles',
      'nav.download': 'Descargador',
      'nav.how': 'Cómo usar',
      'nav.features': 'Funciones',
      'nav.faq': 'Preguntas frecuentes',

      'hero.pill': 'Gratis · Sin registro · Hasta 4K',
      'hero.title': 'Descargador de <span class="hl">videos</span> gratis',
      'hero.sub': 'Guarda videos de Facebook, Instagram, YouTube y TikTok en la máxima calidad: gratis, rápido y sin instalar ninguna app.',
      'hero.placeholder': 'Pega un enlace de Facebook, Instagram, YouTube o TikTok…',
      'hero.inputAria': 'Enlace del video',
      'hero.pasteAria': 'Pegar enlace',
      'hero.button': 'Descargar',
      'hero.loading': 'Buscando el video…',
      'hero.hint': 'Funciona con reels y videos de Facebook, reels y publicaciones de Instagram, videos y Shorts de YouTube y videos de TikTok. Sin iniciar sesión.',

      'result.previewAria': 'Vista previa del video',
      'result.note': 'Consejo: el primer botón es la máxima calidad disponible para este video. Si no pasa nada en unos segundos, pulsa el botón otra vez.',
      'result.download': 'Descargar',
      'result.starting': 'Iniciando descarga…',

      'err.empty': 'Primero pega el enlace de un video.',
      'err.invalid': 'Ese enlace no parece de Facebook, Instagram, YouTube ni TikTok. Copia el enlace del video desde la app e inténtalo de nuevo.',
      'err.private': 'Este video es privado o requiere iniciar sesión, así que no se puede descargar.',
      'err.notfound': 'No se encontró ningún video en este enlace. Comprueba que el video es público y que copiaste el enlace completo.',
      'err.timeout': 'El servidor tardó demasiado en responder. Inténtalo de nuevo en un momento.',
      'err.blocked': 'La plataforma bloqueó temporalmente esta solicitud. Inténtalo de nuevo en un momento.',
      'err.server': 'Algo salió mal al obtener el video. Inténtalo de nuevo.',
      'err.network': 'No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.',
      'err.expired': 'Este enlace de descarga ha caducado. Busca el video de nuevo.',
      'err.upstream': 'La plataforma no envió el video. Inténtalo de nuevo en un momento.',
      'paste.fail': 'No se pudo leer el portapapeles: mantén pulsado en el cuadro y pega manualmente.',

      'how.title': 'Cómo descargar un video',
      'how.sub': 'Tres pasos sencillos: listo en menos de un minuto.',
      'how.s1t': 'Copia el enlace del video',
      'how.s1d': 'Abre Facebook, Instagram, YouTube o TikTok, encuentra el video que quieres, pulsa Compartir y elige Copiar enlace.',
      'how.s2t': 'Pégalo arriba',
      'how.s2d': 'Pega el enlace en el cuadro de la parte superior de esta página y pulsa Descargar.',
      'how.s3t': 'Elige la calidad y guarda',
      'how.s3d': 'Espera unos segundos y elige una de las dos calidades más altas disponibles. El MP4 se descarga en tu dispositivo.',

      'features.title': '¿Por qué usar ReelSave?',
      'features.sub': 'La forma fácil y rápida de guardar videos de cuatro plataformas en calidad original.',
      'features.f1t': 'Rápido',
      'features.f1d': 'La mayoría de enlaces están listos en menos de 10 segundos: sin colas ni esperas.',
      'features.f2t': 'Máxima calidad',
      'features.f2d': 'Las pistas de video y audio de máxima calidad se combinan automáticamente: hasta 4K, sin perder nada.',
      'features.f3t': 'Gratis y privado',
      'features.f3d': 'Sin registro, descargas ilimitadas y no guardamos nada.',

      'about.title': '¿Qué es ReelSave?',
      'about.p': 'ReelSave es un descargador de videos online gratuito para Facebook, Instagram, YouTube y TikTok. Pega un enlace y encuentra el video original con sonido en la mejor calidad que ofrece la plataforma (hasta 4K) y lo guarda en tu dispositivo como archivo MP4, para verlo sin conexión, hacer una copia o compartirlo donde quieras.',
      'about.l1': 'Máxima calidad: 4K, Full HD, HD o SD, según lo que ofrezca la plataforma',
      'about.l2': 'Imagen y sonido juntos en un solo archivo MP4, a máxima calidad',
      'about.l3': 'Previsualiza el video antes de descargarlo',
      'about.l4': 'Sin app, extensión ni cuenta',
      'about.l5': 'Funciona con enlaces de Facebook, Instagram, YouTube y TikTok',
      'about.l6': 'Los enlaces de descarga son temporales y nunca se guardan',

      'faq.title': 'Preguntas frecuentes',
      'faq.sub': 'Todo lo que necesitas saber antes de descargar tu primer video.',
      'faq.q1': '¿Cómo descargo un video con ReelSave?',
      'faq.a1': 'Abre la app donde está el video (Facebook, Instagram, YouTube o TikTok), pulsa Compartir y elige Copiar enlace. Pega el enlace en el cuadro de arriba, pulsa Descargar, espera unos segundos y elige una de las dos calidades mostradas. El video se guarda como archivo MP4 en tu dispositivo.',
      'faq.q2': '¿ReelSave es realmente gratis?',
      'faq.a2': 'Sí. ReelSave es totalmente gratis. No hay registro, ni cargos ocultos, ni límite de descargas.',
      'faq.q3': '¿Necesito instalar una app o extensión?',
      'faq.a3': 'No. Todo funciona en tu navegador: Chrome, Safari, Firefox, Edge, Opera o cualquier otro en Android, iPhone, tablet u ordenador.',
      'faq.q4': '¿Puedo descargar videos privados?',
      'faq.a4': 'No. ReelSave solo descarga videos públicos. Si un video es privado, solo para amigos o requiere iniciar sesión, no se puede abrir ni descargar.',
      'faq.q5': '¿El video descargado incluye sonido?',
      'faq.a5': 'Sí. Cada archivo es un MP4 completo con imagen y sonido. ReelSave siempre ofrece las dos calidades más altas disponibles para ese video (hasta 4K). Cuando la mejor calidad viene en pistas separadas de video y audio, nuestro servidor las combina automáticamente para no perder nada.',
      'faq.q6': '¿Por qué la descarga tarda unos segundos en empezar?',
      'faq.a6': 'Nuestro servidor primero obtiene el video de la plataforma y crea un enlace de descarga temporal. Eso suele tardar entre 3 y 10 segundos. La velocidad de descarga depende luego de tu conexión a internet.',
      'faq.q7': '¿Es legal descargar videos?',
      'faq.a7': 'Descargar un video propio o uno que tienes permiso para guardar suele estar bien. Los videos de otras personas son su obra protegida por derechos de autor: no los vuelvas a subir ni los uses comercialmente sin permiso.',
      'faq.q8': 'El enlace no funciona. ¿Qué hago?',
      'faq.a8': 'Asegúrate de haber copiado el enlace completo (por ejemplo facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… o tiktok.com/@user/video/…). Abre el video una vez en su app, copia el enlace de nuevo y pégalo aquí. Los videos que requieren iniciar sesión o han sido eliminados no se pueden descargar.',

      'footer.desc': 'Descargador de videos gratis para Facebook, Instagram, YouTube y TikTok. Pega un enlace, elige la máxima calidad y guarda el MP4 en tu dispositivo.',
      'footer.col1': 'Herramienta',
      'footer.col2': 'Información',
      'footer.about': 'Acerca de ReelSave',
      'footer.legal': 'Uso y derechos de autor',
      'footer.disclaimer': 'ReelSave es una herramienta independiente y no está afiliada a Facebook, Instagram, YouTube ni TikTok. Descarga solo videos propios o para los que tengas permiso.',
      'footer.rights': 'Todos los derechos reservados.'
    },

    pt: {
      'meta.title': 'ReelSave — Baixador de vídeos do Facebook, Instagram, YouTube e TikTok',
      'a11y.skip': 'Ir para o baixador',
      'a11y.lang': 'Idioma',
      'a11y.platforms': 'Plataformas compatíveis',
      'nav.download': 'Baixador',
      'nav.how': 'Como usar',
      'nav.features': 'Recursos',
      'nav.faq': 'Perguntas frequentes',

      'hero.pill': 'Grátis · Sem cadastro · Até 4K',
      'hero.title': 'Baixador de <span class="hl">vídeos</span> grátis',
      'hero.sub': 'Salve vídeos do Facebook, Instagram, YouTube e TikTok na melhor qualidade — grátis, rápido e sem instalar nenhum app.',
      'hero.placeholder': 'Cole um link do Facebook, Instagram, YouTube ou TikTok…',
      'hero.inputAria': 'Link do vídeo',
      'hero.pasteAria': 'Colar link',
      'hero.button': 'Baixar',
      'hero.loading': 'Buscando o vídeo…',
      'hero.hint': 'Funciona com reels e vídeos do Facebook, reels e publicações do Instagram, vídeos e Shorts do YouTube e vídeos do TikTok. Sem login.',

      'result.previewAria': 'Prévia do vídeo',
      'result.note': 'Dica: o primeiro botão é a melhor qualidade disponível para este vídeo. Se nada acontecer em alguns segundos, toque no botão novamente.',
      'result.download': 'Baixar',
      'result.starting': 'Iniciando o download…',

      'err.empty': 'Cole primeiro o link de um vídeo.',
      'err.invalid': 'Esse link não parece ser do Facebook, Instagram, YouTube ou TikTok. Copie o link do vídeo no app e tente novamente.',
      'err.private': 'Este vídeo é privado ou exige login, por isso não pode ser baixado.',
      'err.notfound': 'Nenhum vídeo foi encontrado neste link. Verifique se o vídeo é público e se o link foi copiado por completo.',
      'err.timeout': 'O servidor demorou muito para responder. Tente novamente em instantes.',
      'err.blocked': 'A plataforma bloqueou temporariamente esta solicitação. Tente novamente em instantes.',
      'err.server': 'Algo deu errado ao buscar o vídeo. Tente novamente.',
      'err.network': 'Não foi possível conectar ao servidor. Verifique sua internet e tente novamente.',
      'err.expired': 'Este link de download expirou. Pesquise o vídeo novamente.',
      'err.upstream': 'A plataforma não enviou o vídeo. Tente novamente em instantes.',
      'paste.fail': 'Não foi possível ler a área de transferência — toque e segure na caixa e cole manualmente.',

      'how.title': 'Como baixar um vídeo',
      'how.sub': 'Três passos simples — pronto em menos de um minuto.',
      'how.s1t': 'Copie o link do vídeo',
      'how.s1d': 'Abra o Facebook, Instagram, YouTube ou TikTok, encontre o vídeo que deseja, toque em Compartilhar e escolha Copiar link.',
      'how.s2t': 'Cole acima',
      'how.s2d': 'Cole o link na caixa no topo desta página e toque em Baixar.',
      'how.s3t': 'Escolha a qualidade e salve',
      'how.s3d': 'Aguarde alguns segundos e escolha uma das duas melhores qualidades disponíveis. O MP4 é baixado no seu dispositivo.',

      'features.title': 'Por que usar o ReelSave?',
      'features.sub': 'O jeito simples e rápido de salvar vídeos de quatro plataformas em qualidade original.',
      'features.f1t': 'Rápido',
      'features.f1d': 'A maioria dos links fica pronta em menos de 10 segundos — sem filas nem espera.',
      'features.f2t': 'Melhor qualidade',
      'features.f2d': 'As faixas de vídeo e áudio em qualidade máxima são unidas automaticamente — até 4K, sem perder nada.',
      'features.f3t': 'Grátis e privado',
      'features.f3d': 'Sem cadastro, downloads ilimitados e nada é armazenado do nosso lado.',

      'about.title': 'O que é o ReelSave?',
      'about.p': 'O ReelSave é um baixador de vídeos online grátis para Facebook, Instagram, YouTube e TikTok. Cole um link e ele encontra o vídeo original com som na melhor qualidade que a plataforma oferece — até 4K — e salva no seu dispositivo como arquivo MP4, para assistir offline, guardar uma cópia ou compartilhar onde quiser.',
      'about.l1': 'Melhor qualidade — até 4K, Full HD, HD ou SD, conforme a plataforma oferece',
      'about.l2': 'Imagem e som juntos em um único MP4, na qualidade máxima da fonte',
      'about.l3': 'Assista à prévia do vídeo antes de baixar',
      'about.l4': 'Sem app, extensão ou conta',
      'about.l5': 'Links do Facebook, Instagram, YouTube e TikTok funcionam',
      'about.l6': 'Os links de download são temporários e nunca ficam salvos',

      'faq.title': 'Perguntas frequentes',
      'faq.sub': 'Tudo o que você precisa saber antes de baixar seu primeiro vídeo.',
      'faq.q1': 'Como baixo um vídeo com o ReelSave?',
      'faq.a1': 'Abra o app onde está o vídeo (Facebook, Instagram, YouTube ou TikTok), toque em Compartilhar e escolha Copiar link. Cole o link na caixa no topo da página, toque em Baixar, aguarde alguns segundos e escolha uma das duas qualidades exibidas. O vídeo é salvo como MP4 no seu dispositivo.',
      'faq.q2': 'O ReelSave é realmente grátis?',
      'faq.a2': 'Sim. O ReelSave é totalmente grátis. Não há cadastro, taxas escondidas nem limite de vídeos.',
      'faq.q3': 'Preciso instalar um app ou extensão?',
      'faq.a3': 'Não. Tudo funciona no seu navegador — Chrome, Safari, Firefox, Edge, Opera ou qualquer outro no Android, iPhone, tablet ou computador.',
      'faq.q4': 'Posso baixar vídeos privados?',
      'faq.a4': 'Não. O ReelSave só baixa vídeos públicos. Se o vídeo for privado, só para amigos ou exigir login, não é possível abrir nem baixar.',
      'faq.q5': 'O vídeo baixado tem som?',
      'faq.a5': 'Sim. Todo arquivo é um MP4 completo com imagem e som. O ReelSave sempre oferece as duas melhores qualidades disponíveis para aquele vídeo (até 4K). Quando a melhor qualidade vem em faixas separadas de vídeo e áudio, nosso servidor as une automaticamente para não perder nada.',
      'faq.q6': 'Por que o download demora alguns segundos para começar?',
      'faq.a6': 'Nosso servidor primeiro busca o vídeo na plataforma e cria um link de download temporário. Isso costuma levar de 3 a 10 segundos. Depois, a velocidade depende da sua internet.',
      'faq.q7': 'É legal baixar vídeos?',
      'faq.a7': 'Baixar um vídeo seu ou um que você tem permissão para salvar costuma ser tranquilo. Vídeos de outras pessoas são obras protegidas por direitos autorais — não republique nem use comercialmente sem permissão.',
      'faq.q8': 'O link não funciona. O que fazer?',
      'faq.a8': 'Verifique se o link inteiro foi copiado (por exemplo facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… ou tiktok.com/@user/video/…). Abra o vídeo uma vez no app, copie o link de novo e cole aqui. Vídeos que exigem login ou foram apagados não podem ser baixados.',

      'footer.desc': 'Baixador de vídeos grátis para Facebook, Instagram, YouTube e TikTok. Cole um link, escolha a melhor qualidade e salve o MP4 no seu dispositivo.',
      'footer.col1': 'Ferramenta',
      'footer.col2': 'Informações',
      'footer.about': 'Sobre o ReelSave',
      'footer.legal': 'Uso e direitos autorais',
      'footer.disclaimer': 'O ReelSave é uma ferramenta independente e não tem vínculo com Facebook, Instagram, YouTube ou TikTok. Baixe apenas vídeos próprios ou para os quais você tem permissão.',
      'footer.rights': 'Todos os direitos reservados.'
    },

    fr: {
      'meta.title': 'ReelSave — Téléchargeur de vidéos Facebook, Instagram, YouTube et TikTok',
      'a11y.skip': 'Aller au téléchargeur',
      'a11y.lang': 'Langue',
      'a11y.platforms': 'Plateformes prises en charge',
      'nav.download': 'Téléchargeur',
      'nav.how': 'Comment utiliser',
      'nav.features': 'Fonctionnalités',
      'nav.faq': 'FAQ',

      'hero.pill': 'Gratuit · Sans inscription · Jusqu’à 4K',
      'hero.title': 'Téléchargeur de <span class="hl">vidéos</span> gratuit',
      'hero.sub': 'Enregistrez des vidéos de Facebook, Instagram, YouTube et TikTok dans la meilleure qualité — gratuit, rapide et sans application.',
      'hero.placeholder': 'Collez un lien Facebook, Instagram, YouTube ou TikTok…',
      'hero.inputAria': 'Lien de la vidéo',
      'hero.pasteAria': 'Coller le lien',
      'hero.button': 'Télécharger',
      'hero.loading': 'Recherche de la vidéo…',
      'hero.hint': 'Fonctionne avec les reels et vidéos Facebook, les reels et publications Instagram, les vidéos et Shorts YouTube et les vidéos TikTok. Aucune connexion requise.',

      'result.previewAria': 'Aperçu de la vidéo',
      'result.note': 'Astuce : le premier bouton correspond à la meilleure qualité disponible pour cette vidéo. Si rien ne se passe après quelques secondes, appuyez de nouveau sur le bouton.',
      'result.download': 'Télécharger',
      'result.starting': 'Téléchargement en cours…',

      'err.empty': 'Collez d’abord le lien d’une vidéo.',
      'err.invalid': 'Ce lien ne semble pas venir de Facebook, Instagram, YouTube ou TikTok. Copiez le lien de la vidéo depuis l’application et réessayez.',
      'err.private': 'Cette vidéo est privée ou nécessite une connexion, elle ne peut donc pas être téléchargée.',
      'err.notfound': 'Aucune vidéo trouvée à cette adresse. Vérifiez que la vidéo est publique et que le lien a été copié en entier.',
      'err.timeout': 'Le serveur a mis trop de temps à répondre. Réessayez dans un instant.',
      'err.blocked': 'La plateforme a temporairement bloqué cette demande. Réessayez dans un instant.',
      'err.server': 'Une erreur s’est produite lors de la récupération de la vidéo. Veuillez réessayer.',
      'err.network': 'Impossible de joindre le serveur. Vérifiez votre connexion Internet et réessayez.',
      'err.expired': 'Ce lien de téléchargement a expiré. Recherchez la vidéo de nouveau.',
      'err.upstream': 'La plateforme n’a pas envoyé la vidéo. Réessayez dans un instant.',
      'paste.fail': 'Impossible de lire le presse-papiers — appuyez longuement dans le champ et collez manuellement.',

      'how.title': 'Comment télécharger une vidéo',
      'how.sub': 'Trois étapes simples — moins d’une minute.',
      'how.s1t': 'Copiez le lien de la vidéo',
      'how.s1d': 'Ouvrez Facebook, Instagram, YouTube ou TikTok, trouvez la vidéo souhaitée, appuyez sur Partager et choisissez Copier le lien.',
      'how.s2t': 'Collez-le ci-dessus',
      'how.s2d': 'Collez le lien dans le champ en haut de cette page et appuyez sur Télécharger.',
      'how.s3t': 'Choisissez la qualité et enregistrez',
      'how.s3d': 'Patientez quelques secondes, puis choisissez l’une des deux meilleures qualités disponibles. Le fichier MP4 est téléchargé sur votre appareil.',

      'features.title': 'Pourquoi utiliser ReelSave ?',
      'features.sub': 'Le moyen simple et rapide d’enregistrer des vidéos de quatre plateformes en qualité d’origine.',
      'features.f1t': 'Rapide',
      'features.f1d': 'La plupart des liens sont prêts en moins de 10 secondes — sans file d’attente.',
      'features.f2t': 'Meilleure qualité',
      'features.f2d': 'Les flux vidéo et audio en pleine qualité sont fusionnés automatiquement — jusqu’à 4K, sans aucune perte.',
      'features.f3t': 'Gratuit et privé',
      'features.f3d': 'Sans inscription, téléchargements illimités et rien n’est conservé de notre côté.',

      'about.title': 'Qu’est-ce que ReelSave ?',
      'about.p': 'ReelSave est un téléchargeur de vidéos en ligne gratuit pour Facebook, Instagram, YouTube et TikTok. Collez un lien : il retrouve la vidéo d’origine avec le son dans la meilleure qualité proposée par la plateforme — jusqu’à 4K — et l’enregistre sur votre appareil en fichier MP4, pour la regarder hors ligne, en garder une copie ou la partager où vous voulez.',
      'about.l1': 'Meilleure qualité — 4K, Full HD, HD ou SD, selon ce que propose la plateforme',
      'about.l2': 'Image et son réunis dans un seul MP4, à la qualité maximale',
      'about.l3': 'Prévisualisez la vidéo avant de la télécharger',
      'about.l4': 'Aucune application, extension ni compte requis',
      'about.l5': 'Les liens Facebook, Instagram, YouTube et TikTok fonctionnent tous',
      'about.l6': 'Les liens de téléchargement sont temporaires et jamais conservés',

      'faq.title': 'Questions fréquentes',
      'faq.sub': 'Tout ce qu’il faut savoir avant de télécharger votre première vidéo.',
      'faq.q1': 'Comment télécharger une vidéo avec ReelSave ?',
      'faq.a1': 'Ouvrez l’application où se trouve la vidéo (Facebook, Instagram, YouTube ou TikTok), appuyez sur Partager et choisissez Copier le lien. Collez le lien dans le champ en haut de la page, appuyez sur Télécharger, patientez quelques secondes puis choisissez l’une des deux qualités proposées. La vidéo est enregistrée en MP4 sur votre appareil.',
      'faq.q2': 'ReelSave est-il vraiment gratuit ?',
      'faq.a2': 'Oui. ReelSave est entièrement gratuit. Pas d’inscription, pas de frais cachés et aucune limite de téléchargements.',
      'faq.q3': 'Dois-je installer une application ou une extension ?',
      'faq.a3': 'Non. Tout fonctionne dans votre navigateur — Chrome, Safari, Firefox, Edge, Opera ou tout autre, sur Android, iPhone, tablette ou ordinateur.',
      'faq.q4': 'Puis-je télécharger des vidéos privées ?',
      'faq.a4': 'Non. ReelSave ne télécharge que les vidéos publiques. Si une vidéo est privée, réservée aux amis ou nécessite une connexion, elle ne peut être ni ouverte ni téléchargée.',
      'faq.q5': 'La vidéo téléchargée contient-elle le son ?',
      'faq.a5': 'Oui. Chaque fichier est un MP4 complet avec image et son. ReelSave propose toujours les deux meilleures qualités disponibles pour cette vidéo (jusqu’à 4K). Lorsque la meilleure qualité se présente en flux vidéo et audio séparés, notre serveur les fusionne automatiquement pour ne rien perdre.',
      'faq.q6': 'Pourquoi le téléchargement met-il quelques secondes à démarrer ?',
      'faq.a6': 'Notre serveur doit d’abord récupérer la vidéo depuis la plateforme et créer un lien de téléchargement temporaire. Cela prend généralement 3 à 10 secondes. La vitesse dépend ensuite de votre connexion Internet.',
      'faq.q7': 'Est-il légal de télécharger des vidéos ?',
      'faq.a7': 'Télécharger une vidéo qui vous appartient ou que vous avez le droit d’enregistrer est généralement acceptable. Les vidéos d’autres personnes sont leur œuvre protégée par le droit d’auteur — ne les republiez pas et ne les utilisez pas commercialement sans autorisation.',
      'faq.q8': 'Le lien ne fonctionne pas. Que faire ?',
      'faq.a8': 'Vérifiez que le lien a été copié en entier (par exemple facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… ou tiktok.com/@user/video/…). Ouvrez la vidéo une fois dans son application, copiez à nouveau le lien et collez-le ici. Les vidéos nécessitant une connexion ou supprimées ne peuvent pas être téléchargées.',

      'footer.desc': 'Téléchargeur de vidéos gratuit pour Facebook, Instagram, YouTube et TikTok. Collez un lien, choisissez la meilleure qualité et enregistrez le MP4 sur votre appareil.',
      'footer.col1': 'Outil',
      'footer.col2': 'Infos',
      'footer.about': 'À propos de ReelSave',
      'footer.legal': 'Utilisation et droits d’auteur',
      'footer.disclaimer': 'ReelSave est un outil indépendant, sans lien avec Facebook, Instagram, YouTube ou TikTok. Ne téléchargez que des vidéos qui vous appartiennent ou pour lesquelles vous avez une autorisation.',
      'footer.rights': 'Tous droits réservés.'
    },

    de: {
      'meta.title': 'ReelSave — Video-Downloader für Facebook, Instagram, YouTube & TikTok',
      'a11y.skip': 'Zum Downloader springen',
      'a11y.lang': 'Sprache',
      'a11y.platforms': 'Unterstützte Plattformen',
      'nav.download': 'Downloader',
      'nav.how': 'Anleitung',
      'nav.features': 'Funktionen',
      'nav.faq': 'FAQ',

      'hero.pill': 'Kostenlos · Ohne Anmeldung · Bis 4K',
      'hero.title': 'Kostenloser <span class="hl">Video</span>-Downloader',
      'hero.sub': 'Speichere Videos von Facebook, Instagram, YouTube und TikTok in höchster Qualität – kostenlos, schnell und ohne App.',
      'hero.placeholder': 'Facebook-, Instagram-, YouTube- oder TikTok-Link einfügen…',
      'hero.inputAria': 'Video-Link',
      'hero.pasteAria': 'Link einfügen',
      'hero.button': 'Herunterladen',
      'hero.loading': 'Video wird gesucht…',
      'hero.hint': 'Funktioniert mit Facebook-Reels und -Videos, Instagram-Reels und -Beiträgen, YouTube-Videos und Shorts sowie TikTok-Videos. Keine Anmeldung nötig.',

      'result.previewAria': 'Vorschau des Videos',
      'result.note': 'Tipp: Die erste Schaltfläche bietet die höchste verfügbare Qualität für dieses Video. Passiert nach ein paar Sekunden nichts, tippe erneut auf die Schaltfläche.',
      'result.download': 'Herunterladen',
      'result.starting': 'Download wird gestartet…',

      'err.empty': 'Bitte füge zuerst einen Video-Link ein.',
      'err.invalid': 'Das sieht nicht nach einem Facebook-, Instagram-, YouTube- oder TikTok-Link aus. Kopiere den Video-Link aus der App und versuche es erneut.',
      'err.private': 'Dieses Video ist privat oder erfordert eine Anmeldung und kann daher nicht heruntergeladen werden.',
      'err.notfound': 'Unter diesem Link wurde kein Video gefunden. Prüfe, ob das Video öffentlich ist und der Link vollständig kopiert wurde.',
      'err.timeout': 'Der Server hat zu lange gebraucht. Bitte versuche es gleich noch einmal.',
      'err.blocked': 'Die Plattform hat diese Anfrage vorübergehend blockiert. Bitte versuche es gleich noch einmal.',
      'err.server': 'Beim Abrufen des Videos ist etwas schiefgelaufen. Bitte versuche es erneut.',
      'err.network': 'Der Server ist nicht erreichbar. Prüfe deine Internetverbindung und versuche es erneut.',
      'err.expired': 'Dieser Download-Link ist abgelaufen. Bitte suche das Video erneut.',
      'err.upstream': 'Die Plattform hat das Video nicht gesendet. Bitte versuche es gleich noch einmal.',
      'paste.fail': 'Zwischenablage konnte nicht gelesen werden – halte im Feld gedrückt und füge manuell ein.',

      'how.title': 'So lädst du ein Video herunter',
      'how.sub': 'Drei einfache Schritte – in weniger als einer Minute erledigt.',
      'how.s1t': 'Video-Link kopieren',
      'how.s1d': 'Öffne Facebook, Instagram, YouTube oder TikTok, suche das gewünschte Video, tippe auf Teilen und wähle Link kopieren.',
      'how.s2t': 'Oben einfügen',
      'how.s2d': 'Füge den kopierten Link in das Feld oben auf dieser Seite ein und tippe auf Herunterladen.',
      'how.s3t': 'Qualität wählen und speichern',
      'how.s3d': 'Warte ein paar Sekunden und wähle eine der zwei höchsten verfügbaren Qualitäten. Die MP4-Datei wird auf dein Gerät heruntergeladen.',

      'features.title': 'Warum ReelSave?',
      'features.sub': 'Der einfache, schnelle Weg, Videos von vier Plattformen in Originalqualität zu speichern.',
      'features.f1t': 'Schnell',
      'features.f1d': 'Die meisten Links sind in unter 10 Sekunden bereit – ohne Warteschlange.',
      'features.f2t': 'Höchste Qualität',
      'features.f2d': 'Video- und Audiospuren in voller Qualität werden automatisch zusammengeführt – bis 4K, ohne Verlust.',
      'features.f3t': 'Kostenlos & privat',
      'features.f3d': 'Keine Anmeldung, unbegrenzte Downloads und bei uns wird nichts gespeichert.',

      'about.title': 'Was ist ReelSave?',
      'about.p': 'ReelSave ist ein kostenloser Online-Video-Downloader für Facebook, Instagram, YouTube und TikTok. Füge einen Link ein – ReelSave findet das Originalvideo mit Ton in der besten Qualität, die die Plattform bietet (bis 4K), und speichert es als MP4-Datei auf deinem Gerät, damit du es offline ansehen, sichern oder teilen kannst.',
      'about.l1': 'Höchste Qualität – bis 4K, Full HD, HD oder SD, je nach Plattform',
      'about.l2': 'Bild und Ton in einer MP4-Datei, in voller Quellqualität',
      'about.l3': 'Video vor dem Herunterladen ansehen',
      'about.l4': 'Keine App, kein Plugin, kein Konto nötig',
      'about.l5': 'Links von Facebook, Instagram, YouTube und TikTok funktionieren',
      'about.l6': 'Download-Links sind temporär und werden nie dauerhaft gespeichert',

      'faq.title': 'Häufige Fragen',
      'faq.sub': 'Alles Wichtige, bevor du dein erstes Video herunterlädst.',
      'faq.q1': 'Wie lade ich mit ReelSave ein Video herunter?',
      'faq.a1': 'Öffne die App mit dem Video (Facebook, Instagram, YouTube oder TikTok), tippe auf Teilen und wähle Link kopieren. Füge den Link in das Feld oben auf dieser Seite ein, tippe auf Herunterladen, warte ein paar Sekunden und wähle eine der zwei angezeigten Qualitäten. Das Video wird als MP4-Datei auf deinem Gerät gespeichert.',
      'faq.q2': 'Ist ReelSave wirklich kostenlos?',
      'faq.a2': 'Ja. ReelSave ist völlig kostenlos. Keine Anmeldung, keine versteckten Kosten und kein Limit für Downloads.',
      'faq.q3': 'Muss ich eine App oder Erweiterung installieren?',
      'faq.a3': 'Nein. Alles läuft in deinem Browser – Chrome, Safari, Firefox, Edge, Opera oder jeder andere auf Android, iPhone, Tablet oder Computer.',
      'faq.q4': 'Kann ich private Videos herunterladen?',
      'faq.a4': 'Nein. ReelSave lädt nur öffentliche Videos herunter. Private Videos, Freunde-only-Inhalte oder Videos mit Login-Anforderung lassen sich weder öffnen noch herunterladen.',
      'faq.q5': 'Enthält das heruntergeladene Video Ton?',
      'faq.a5': 'Ja. Jede Datei ist ein vollständiges MP4 mit Bild und Ton. ReelSave zeigt immer die zwei höchsten verfügbaren Qualitäten für dieses Video (bis 4K). Wenn die beste Qualität in getrennten Video- und Audiospuren vorliegt, führt unser Server sie automatisch zusammen – so geht nichts verloren.',
      'faq.q6': 'Warum dauert es ein paar Sekunden, bis der Download startet?',
      'faq.a6': 'Unser Server muss das Video zuerst von der Plattform abrufen und einen temporären Download-Link erstellen. Das dauert meist 3–10 Sekunden. Die Download-Geschwindigkeit hängt dann von deiner Internetverbindung ab.',
      'faq.q7': 'Ist es legal, Videos herunterzuladen?',
      'faq.a7': 'Ein eigenes Video oder eines, das du speichern darfst, herunterzuladen ist in der Regel in Ordnung. Videos anderer sind deren urheberrechtlich geschützte Werke – lade sie ohne Erlaubnis nicht erneut hoch und nutze sie nicht kommerziell.',
      'faq.q8': 'Der Link funktioniert nicht. Was tun?',
      'faq.a8': 'Prüfe, ob der Link vollständig kopiert wurde (zum Beispiel facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… oder tiktok.com/@user/video/…). Öffne das Video einmal in seiner App, kopiere den Link erneut und füge ihn hier ein. Videos, die einen Login erfordern oder gelöscht wurden, können nicht heruntergeladen werden.',

      'footer.desc': 'Kostenloser Video-Downloader für Facebook, Instagram, YouTube und TikTok. Link einfügen, höchste Qualität wählen und die MP4-Datei speichern.',
      'footer.col1': 'Tool',
      'footer.col2': 'Infos',
      'footer.about': 'Über ReelSave',
      'footer.legal': 'Nutzung & Urheberrecht',
      'footer.disclaimer': 'ReelSave ist ein unabhängiges Tool und steht in keiner Verbindung zu Facebook, Instagram, YouTube oder TikTok. Lade nur Videos herunter, die dir gehören oder für die du eine Erlaubnis hast.',
      'footer.rights': 'Alle Rechte vorbehalten.'
    },

    ru: {
      'meta.title': 'ReelSave — скачивание видео из Facebook, Instagram, YouTube и TikTok',
      'a11y.skip': 'Перейти к загрузчику',
      'a11y.lang': 'Язык',
      'a11y.platforms': 'Поддерживаемые платформы',
      'nav.download': 'Загрузчик',
      'nav.how': 'Как пользоваться',
      'nav.features': 'Возможности',
      'nav.faq': 'Вопросы',

      'hero.pill': 'Бесплатно · Без регистрации · До 4K',
      'hero.title': 'Бесплатный <span class="hl">загрузчик</span> видео',
      'hero.sub': 'Скачивайте видео из Facebook, Instagram, YouTube и TikTok в максимальном качестве — бесплатно, быстро и без приложений.',
      'hero.placeholder': 'Вставьте ссылку Facebook, Instagram, YouTube или TikTok…',
      'hero.inputAria': 'Ссылка на видео',
      'hero.pasteAria': 'Вставить ссылку',
      'hero.button': 'Скачать',
      'hero.loading': 'Ищем видео…',
      'hero.hint': 'Поддерживаются ролики и видео Facebook, ролики и посты Instagram, видео и Shorts YouTube, а также видео TikTok. Вход не нужен.',

      'result.previewAria': 'Предпросмотр видео',
      'result.note': 'Совет: первая кнопка — максимальное доступное качество этого видео. Если через несколько секунд ничего не произошло, нажмите кнопку ещё раз.',
      'result.download': 'Скачать',
      'result.starting': 'Загрузка начинается…',

      'err.empty': 'Сначала вставьте ссылку на видео.',
      'err.invalid': 'Это не похоже на ссылку Facebook, Instagram, YouTube или TikTok. Скопируйте ссылку на видео в приложении и попробуйте снова.',
      'err.private': 'Это видео приватное или требует входа, поэтому его нельзя скачать.',
      'err.notfound': 'По этой ссылке видео не найдено. Проверьте, что видео публичное, а ссылка скопирована полностью.',
      'err.timeout': 'Сервер слишком долго отвечает. Попробуйте ещё раз через минуту.',
      'err.blocked': 'Платформа временно заблокировала запрос. Попробуйте ещё раз через минуту.',
      'err.server': 'При получении видео что-то пошло не так. Попробуйте ещё раз.',
      'err.network': 'Не удалось связаться с сервером. Проверьте подключение к интернету и попробуйте снова.',
      'err.expired': 'Срок действия ссылки истёк. Найдите видео ещё раз.',
      'err.upstream': 'Платформа не отправила видео. Попробуйте ещё раз через минуту.',
      'paste.fail': 'Не удалось прочитать буфер обмена — нажмите и удерживайте в поле и вставьте вручную.',

      'how.title': 'Как скачать видео',
      'how.sub': 'Три простых шага — меньше минуты.',
      'how.s1t': 'Скопируйте ссылку на видео',
      'how.s1d': 'Откройте Facebook, Instagram, YouTube или TikTok, найдите нужное видео, нажмите «Поделиться» и выберите «Скопировать ссылку».',
      'how.s2t': 'Вставьте её выше',
      'how.s2d': 'Вставьте ссылку в поле вверху страницы и нажмите «Скачать».',
      'how.s3t': 'Выберите качество и сохраните',
      'how.s3d': 'Подождите несколько секунд и выберите одно из двух лучших доступных качеств. MP4-файл скачается на устройство.',

      'features.title': 'Почему ReelSave?',
      'features.sub': 'Простой и быстрый способ сохранять видео с четырёх платформ в оригинальном качестве.',
      'features.f1t': 'Быстро',
      'features.f1d': 'Большинство ссылок готовы менее чем за 10 секунд — без очередей и ожидания.',
      'features.f2t': 'Максимальное качество',
      'features.f2d': 'Видео- и аудиопотоки полного качества объединяются автоматически — до 4K, без потерь.',
      'features.f3t': 'Бесплатно и приватно',
      'features.f3d': 'Без регистрации, скачивания без ограничений, и у нас ничего не хранится.',

      'about.title': 'Что такое ReelSave?',
      'about.p': 'ReelSave — бесплатный онлайн-загрузчик видео для Facebook, Instagram, YouTube и TikTok. Вставьте ссылку — сервис найдёт оригинальное видео со звуком в лучшем качестве, которое предлагает платформа (до 4K), и сохранит его на вашем устройстве в формате MP4, чтобы смотреть офлайн, хранить копию или делиться.',
      'about.l1': 'Максимальное качество — 4K, Full HD, HD или SD, что даёт платформа',
      'about.l2': 'Картинка и звук в одном MP4-файле максимального качества',
      'about.l3': 'Предпросмотр видео перед скачиванием',
      'about.l4': 'Без приложений, расширений и аккаунтов',
      'about.l5': 'Работают ссылки Facebook, Instagram, YouTube и TikTok',
      'about.l6': 'Ссылки для скачивания временные и нигде не хранятся',

      'faq.title': 'Частые вопросы',
      'faq.sub': 'Всё, что нужно знать перед скачиванием первого видео.',
      'faq.q1': 'Как скачать видео с помощью ReelSave?',
      'faq.a1': 'Откройте приложение с видео (Facebook, Instagram, YouTube или TikTok), нажмите «Поделиться» и выберите «Скопировать ссылку». Вставьте ссылку в поле вверху страницы, нажмите «Скачать», подождите несколько секунд и выберите одно из двух показанных качеств. Видео сохранится как MP4-файл на вашем устройстве.',
      'faq.q2': 'ReelSave действительно бесплатный?',
      'faq.a2': 'Да. ReelSave полностью бесплатен: без регистрации, скрытых платежей и ограничений.',
      'faq.q3': 'Нужно ли устанавливать приложение или расширение?',
      'faq.a3': 'Нет. Всё работает в браузере — Chrome, Safari, Firefox, Edge, Opera или любом другом на Android, iPhone, планшете или компьютере.',
      'faq.q4': 'Можно ли скачать приватные видео?',
      'faq.a4': 'Нет. ReelSave скачивает только публичные видео. Приватные, доступные только друзьям или требующие входа видео открыть и скачать нельзя.',
      'faq.q5': 'В скачанном видео есть звук?',
      'faq.a5': 'Да. Каждый файл — полноценный MP4 с картинкой и звуком. ReelSave всегда показывает два лучших доступных качества для этого видео (до 4K). Если лучшее качество доступно отдельными видеопотоком и аудиопотоком, наш сервер объединяет их автоматически, так что ничего не теряется.',
      'faq.q6': 'Почему загрузка начинается не сразу?',
      'faq.a6': 'Серверу сначала нужно получить видео с платформы и создать временную ссылку для скачивания. Обычно это занимает 3–10 секунд. Дальше скорость зависит от вашего интернета.',
      'faq.q7': 'Законно ли скачивать видео?',
      'faq.a7': 'Скачивать собственное видео или видео, на которое у вас есть разрешение, обычно можно. Видео других авторов защищены авторским правом — не выкладывайте их заново и не используйте в коммерческих целях без разрешения.',
      'faq.q8': 'Ссылка не работает. Что делать?',
      'faq.a8': 'Убедитесь, что ссылка скопирована целиком (например, facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… или tiktok.com/@user/video/…). Откройте видео в приложении ещё раз, скопируйте ссылку заново и вставьте сюда. Видео, требующие входа, и удалённые видео скачать нельзя.',

      'footer.desc': 'Бесплатный загрузчик видео для Facebook, Instagram, YouTube и TikTok. Вставьте ссылку, выберите лучшее качество и сохраните MP4 на устройство.',
      'footer.col1': 'Инструмент',
      'footer.col2': 'Информация',
      'footer.about': 'О ReelSave',
      'footer.legal': 'Использование и авторские права',
      'footer.disclaimer': 'ReelSave — независимый сервис, не связанный с Facebook, Instagram, YouTube или TikTok. Скачивайте только свои видео или видео, на которые у вас есть разрешение.',
      'footer.rights': 'Все права защищены.'
    },

    ar: {
      'meta.title': 'ReelSave — تحميل فيديوهات Facebook وInstagram وYouTube وTikTok',
      'a11y.skip': 'الانتقال إلى أداة التحميل',
      'a11y.lang': 'اللغة',
      'a11y.platforms': 'المنصات المدعومة',
      'nav.download': 'أداة التحميل',
      'nav.how': 'طريقة الاستخدام',
      'nav.features': 'المميزات',
      'nav.faq': 'الأسئلة الشائعة',

      'hero.pill': 'مجاني · بدون تسجيل · بجودة تصل إلى 4K',
      'hero.title': 'أداة <span class="hl">تحميل</span> الفيديوهات مجانًا',
      'hero.sub': 'احفظ فيديوهات Facebook وInstagram وYouTube وTikTok بأعلى جودة — مجانًا وبسرعة وبدون أي تطبيق.',
      'hero.placeholder': 'الصق رابط Facebook أو Instagram أو YouTube أو TikTok…',
      'hero.inputAria': 'رابط الفيديو',
      'hero.pasteAria': 'لصق الرابط',
      'hero.button': 'تحميل',
      'hero.loading': 'جارٍ البحث عن الفيديو…',
      'hero.hint': 'يعمل مع ريلز وفيديوهات Facebook، وريلز ومنشورات Instagram، وفيديوهات وShorts YouTube، وفيديوهات TikTok. لا حاجة لتسجيل الدخول.',

      'result.previewAria': 'معاينة الفيديو',
      'result.note': 'نصيحة: الزر الأول يعطي أعلى جودة متاحة لهذا الفيديو. إذا لم يحدث شيء بعد بضع ثوانٍ، اضغط الزر مرة أخرى.',
      'result.download': 'تحميل',
      'result.starting': 'جارٍ بدء التحميل…',

      'err.empty': 'الصق رابط فيديو أولًا.',
      'err.invalid': 'يبدو أن هذا الرابط ليس من Facebook أو Instagram أو YouTube أو TikTok. انسخ رابط الفيديو من التطبيق وحاول مرة أخرى.',
      'err.private': 'هذا الفيديو خاص أو يتطلب تسجيل الدخول، لذلك لا يمكن تحميله.',
      'err.notfound': 'لم يتم العثور على فيديو في هذا الرابط. تأكد أن الفيديو عام وأن الرابط منسوخ بالكامل.',
      'err.timeout': 'استغرق الخادم وقتًا طويلًا للرد. حاول مرة أخرى بعد قليل.',
      'err.blocked': 'حجبت المنصة هذا الطلب مؤقتًا. حاول مرة أخرى بعد قليل.',
      'err.server': 'حدث خطأ أثناء جلب الفيديو. حاول مرة أخرى.',
      'err.network': 'تعذّر الوصول إلى الخادم. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.',
      'err.expired': 'انتهت صلاحية رابط التحميل. ابحث عن الفيديو مرة أخرى.',
      'err.upstream': 'لم ترسل المنصة الفيديو. حاول مرة أخرى بعد قليل.',
      'paste.fail': 'تعذّرت قراءة الحافظة — اضغط مطولًا داخل الحقل والصق يدويًا.',

      'how.title': 'كيف تحمّل فيديو',
      'how.sub': 'ثلاث خطوات سهلة — أقل من دقيقة.',
      'how.s1t': 'انسخ رابط الفيديو',
      'how.s1d': 'افتح Facebook أو Instagram أو YouTube أو TikTok، واعثر على الفيديو المطلوب، واضغط مشاركة واختر نسخ الرابط.',
      'how.s2t': 'الصقه في الأعلى',
      'how.s2d': 'الصق الرابط في الحقل أعلى الصفحة واضغط تحميل.',
      'how.s3t': 'اختر الجودة واحفظ',
      'how.s3d': 'انتظر بضع ثوانٍ ثم اختر إحدى أعلى جودتين متاحتين. سيتم تنزيل ملف MP4 على جهازك.',

      'features.title': 'لماذا ReelSave؟',
      'features.sub': 'الطريقة البسيطة والسريعة لحفظ الفيديوهات من أربع منصات بالجودة الأصلية.',
      'features.f1t': 'سريع',
      'features.f1d': 'معظم الروابط جاهزة خلال أقل من 10 ثوانٍ — بلا طوابير أو انتظار.',
      'features.f2t': 'أعلى جودة',
      'features.f2d': 'يتم دمج مساري الفيديو والصوت بأقصى جودة تلقائيًا — حتى 4K دون أي خسارة.',
      'features.f3t': 'مجاني وخاص',
      'features.f3d': 'بدون تسجيل، وتحميلات غير محدودة، ولا نخزّن أي شيء.',

      'about.title': 'ما هو ReelSave؟',
      'about.p': 'ReelSave أداة مجانية لتحميل الفيديوهات من Facebook وInstagram وYouTube وTikTok. الصق الرابط وسيجد الفيديو الأصلي مع الصوت بأفضل جودة تقدمها المنصة — حتى 4K — ويحفظه على جهازك بصيغة MP4، لتشاهده دون اتصال أو تحتفظ بنسخة أو تشاركه حيث تشاء.',
      'about.l1': 'أعلى جودة — حتى 4K أو Full HD أو HD أو SD، حسب ما توفره المنصة',
      'about.l2': 'الصورة والصوت معًا في ملف MP4 واحد بأقصى جودة أصلية',
      'about.l3': 'عاين الفيديو قبل تحميله',
      'about.l4': 'بدون تطبيق أو إضافة أو حساب',
      'about.l5': 'تعمل روابط Facebook وInstagram وYouTube وTikTok جميعها',
      'about.l6': 'روابط التحميل مؤقتة ولا تُحفظ نهائيًا',

      'faq.title': 'الأسئلة الشائعة',
      'faq.sub': 'كل ما تحتاج إلى معرفته قبل تحميل أول فيديو.',
      'faq.q1': 'كيف أحمّل فيديو باستخدام ReelSave؟',
      'faq.a1': 'افتح التطبيق الذي يوجد به الفيديو (Facebook أو Instagram أو YouTube أو TikTok)، اضغط مشاركة واختر نسخ الرابط. الصق الرابط في الحقل أعلى الصفحة، اضغط تحميل، انتظر بضع ثوانٍ ثم اختر إحدى الجودتين المعروضتين. يُحفظ الفيديو كملف MP4 على جهازك.',
      'faq.q2': 'هل ReelSave مجاني حقًا؟',
      'faq.a2': 'نعم. ReelSave مجاني تمامًا: بلا تسجيل ولا رسوم خفية ولا حدود لعدد الفيديوهات.',
      'faq.q3': 'هل أحتاج إلى تثبيت تطبيق أو إضافة؟',
      'faq.a3': 'لا. كل شيء يعمل في متصفحك — Chrome أو Safari أو Firefox أو Edge أو Opera أو أي متصفح آخر على Android أو iPhone أو الجهاز اللوحي أو الكمبيوتر.',
      'faq.q4': 'هل يمكنني تحميل الفيديوهات الخاصة؟',
      'faq.a4': 'لا. يحمّل ReelSave الفيديوهات العامة فقط. إذا كان الفيديو خاصًا أو للأصدقاء فقط أو يتطلب تسجيل الدخول فلا يمكن فتحه ولا تحميله.',
      'faq.q5': 'هل يحتوي الفيديو المحمّل على الصوت؟',
      'faq.a5': 'نعم. كل ملف هو MP4 كامل بالصورة والصوت. يعرض ReelSave دائمًا أعلى جودتين متاحتين لهذا الفيديو (حتى 4K). وعندما تكون أفضل جودة على شكل مساري فيديو وصوت منفصلين، يدمجهما خادمنا تلقائيًا حتى لا يضيع شيء.',
      'faq.q6': 'لماذا يستغرق بدء التحميل بضع ثوانٍ؟',
      'faq.a6': 'على خادمنا أولًا جلب الفيديو من المنصة وإنشاء رابط تحميل مؤقت، وعادة ما يستغرق ذلك 3–10 ثوانٍ. بعدها تعتمد سرعة التحميل على اتصالك بالإنترنت.',
      'faq.q7': 'هل تحميل الفيديوهات قانوني؟',
      'faq.a7': 'تحميل فيديو تملكه أو لديك إذن بحفظه أمر مقبول عمومًا. أما فيديوهات الآخرين فهي أعمال محمية بحقوق النشر — لا تُعد نشرها ولا تستخدمها تجاريًا دون إذن.',
      'faq.q8': 'الرابط لا يعمل، ماذا أفعل؟',
      'faq.a8': 'تأكد من نسخ الرابط كاملًا (مثل facebook.com/reel/… أو fb.watch/… أو instagram.com/reel/… أو youtube.com/watch?v=… أو youtu.be/… أو tiktok.com/@user/video/…). افتح الفيديو مرة واحدة في تطبيقه وانسخ الرابط مجددًا والصقه هنا. الفيديوهات التي تتطلب تسجيل الدخول أو التي حُذفت لا يمكن تحميلها.',

      'footer.desc': 'أداة مجانية لتحميل الفيديوهات من Facebook وInstagram وYouTube وTikTok. الصق الرابط واختر أعلى جودة واحفظ ملف MP4 على جهازك.',
      'footer.col1': 'الأداة',
      'footer.col2': 'معلومات',
      'footer.about': 'عن ReelSave',
      'footer.legal': 'الاستخدام وحقوق النشر',
      'footer.disclaimer': 'ReelSave أداة مستقلة وليست تابعة لـ Facebook أو Instagram أو YouTube أو TikTok. يُرجى تحميل الفيديوهات التي تملكها أو لديك إذن بحفظها فقط.',
      'footer.rights': 'جميع الحقوق محفوظة.'
    },

    tr: {
      'meta.title': 'ReelSave — Facebook, Instagram, YouTube ve TikTok Video İndirici',
      'a11y.skip': 'İndiriciye geç',
      'a11y.lang': 'Dil',
      'a11y.platforms': 'Desteklenen platformlar',
      'nav.download': 'İndirici',
      'nav.how': 'Nasıl kullanılır',
      'nav.features': 'Özellikler',
      'nav.faq': 'SSS',

      'hero.pill': 'Ücretsiz · Kayıt yok · 4K’ya kadar kalite',
      'hero.title': 'Ücretsiz <span class="hl">Video</span> İndirici',
      'hero.sub': 'Facebook, Instagram, YouTube ve TikTok videolarını en yüksek kalitede kaydedin — ücretsiz, hızlı ve uygulamasız.',
      'hero.placeholder': 'Facebook, Instagram, YouTube veya TikTok bağlantısını yapıştırın…',
      'hero.inputAria': 'Video bağlantısı',
      'hero.pasteAria': 'Bağlantıyı yapıştır',
      'hero.button': 'İndir',
      'hero.loading': 'Video bulunuyor…',
      'hero.hint': 'Facebook reels ve videoları, Instagram reels ve gönderileri, YouTube videoları ve Shorts ile TikTok videolarıyla çalışır. Giriş gerekmez.',

      'result.previewAria': 'Video önizlemesi',
      'result.note': 'İpucu: İlk düğme bu video için mevcut en yüksek kalitedir. Birkaç saniye sonra bir şey olmazsa düğmeye tekrar dokunun.',
      'result.download': 'İndir',
      'result.starting': 'İndirme başlıyor…',

      'err.empty': 'Lütfen önce bir video bağlantısı yapıştırın.',
      'err.invalid': 'Bu, Facebook, Instagram, YouTube veya TikTok bağlantısına benzemiyor. Video bağlantısını uygulamadan kopyalayıp tekrar deneyin.',
      'err.private': 'Bu video gizli veya giriş gerektiriyor, bu yüzden indirilemez.',
      'err.notfound': 'Bu bağlantıda video bulunamadı. Videonun herkese açık ve bağlantının tamamen kopyalandığından emin olun.',
      'err.timeout': 'Sunucu çok uzun süre yanıt vermedi. Biraz sonra tekrar deneyin.',
      'err.blocked': 'Platform bu isteği geçici olarak engelledi. Biraz sonra tekrar deneyin.',
      'err.server': 'Video alınırken bir sorun oluştu. Lütfen tekrar deneyin.',
      'err.network': 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.',
      'err.expired': 'Bu indirme bağlantısının süresi doldu. Videoyu tekrar arayın.',
      'err.upstream': 'Platform videoyu göndermedi. Biraz sonra tekrar deneyin.',
      'paste.fail': 'Panoya erişilemedi — kutuda basılı tutup elle yapıştırın.',

      'how.title': 'Video nasıl indirilir',
      'how.sub': 'Üç kolay adım — bir dakikadan kısa sürede.',
      'how.s1t': 'Video bağlantısını kopyalayın',
      'how.s1d': 'Facebook, Instagram, YouTube veya TikTok’u açın, istediğiniz videoyu bulun, Paylaş’a dokunun ve Bağlantıyı kopyala’yı seçin.',
      'how.s2t': 'Yukarıya yapıştırın',
      'how.s2d': 'Kopyalanan bağlantıyı sayfanın üstündeki kutuya yapıştırıp İndir’e dokunun.',
      'how.s3t': 'Kaliteyi seçin ve kaydedin',
      'how.s3d': 'Birkaç saniye bekleyin, ardından mevcut en yüksek iki kaliteden birini seçin. MP4 dosyası cihazınıza indirilir.',

      'features.title': 'Neden ReelSave?',
      'features.sub': 'Dört platformdan videoları orijinal kalitede kaydetmenin kolay ve hızlı yolu.',
      'features.f1t': 'Hızlı',
      'features.f1d': 'Çoğu bağlantı 10 saniyeden kısa sürede hazır — kuyruk yok, bekleme yok.',
      'features.f2t': 'En yüksek kalite',
      'features.f2d': 'Tam kalitedeki video ve ses akışları otomatik olarak birleştirilir — 4K’ya kadar, hiçbir şey kaybolmadan.',
      'features.f3t': 'Ücretsiz ve gizli',
      'features.f3d': 'Kayıt yok, sınırsız indirme ve bizde hiçbir şey saklanmaz.',

      'about.title': 'ReelSave nedir?',
      'about.p': 'ReelSave; Facebook, Instagram, YouTube ve TikTok için ücretsiz bir çevrimiçi video indiricidir. Bir bağlantı yapıştırın; orijinal videoyu sesiyle birlikte platformun sunduğu en iyi kalitede (4K’ya kadar) bulur ve cihazınıza MP4 dosyası olarak kaydeder; böylece çevrimdışı izleyebilir, yedek tutabilir veya istediğiniz yerde paylaşabilirsiniz.',
      'about.l1': 'En yüksek kalite — 4K, Full HD, HD veya SD, platform ne sunuyorsa',
      'about.l2': 'Tam kaynak kalitede tek MP4 dosyasında görüntü ve ses',
      'about.l3': 'İndirmeden önce videoyu önizleyin',
      'about.l4': 'Uygulama, eklenti veya hesap gerekmez',
      'about.l5': 'Facebook, Instagram, YouTube ve TikTok bağlantılarının tümü çalışır',
      'about.l6': 'İndirme bağlantıları geçicidir, kalıcı olarak saklanmaz',

      'faq.title': 'Sık sorulan sorular',
      'faq.sub': 'İlk videonuzu indirmeden önce bilmeniz gereken her şey.',
      'faq.q1': 'ReelSave ile video nasıl indiririm?',
      'faq.a1': 'Videonun bulunduğu uygulamayı (Facebook, Instagram, YouTube veya TikTok) açın, videoda Paylaş’a dokunun ve Bağlantıyı kopyala’yı seçin. Bağlantıyı sayfanın üstündeki kutuya yapıştırın, İndir’e dokunun, birkaç saniye bekleyin ve gösterilen iki kaliteden birini seçin. Video cihazınıza MP4 dosyası olarak kaydedilir.',
      'faq.q2': 'ReelSave gerçekten ücretsiz mi?',
      'faq.a2': 'Evet. ReelSave tamamen ücretsizdir. Kayıt yok, gizli ücret yok ve indirme sınırı yok.',
      'faq.q3': 'Uygulama veya eklenti yüklemem gerekir mi?',
      'faq.a3': 'Hayır. Her şey tarayıcınızda çalışır — Android, iPhone, tablet veya bilgisayarda Chrome, Safari, Firefox, Edge, Opera ya da başka bir tarayıcı.',
      'faq.q4': 'Gizli videoları indirebilir miyim?',
      'faq.a4': 'Hayır. ReelSave yalnızca herkese açık videoları indirir. Video gizliyse, yalnızca arkadaşlara açıksa veya giriş gerekiyorsa açılamaz ve indirilemez.',
      'faq.q5': 'İndirilen videoda ses var mı?',
      'faq.a5': 'Evet. Her dosya görüntü ve ses içeren eksiksiz bir MP4’tür. ReelSave her zaman o video için mevcut en yüksek iki kaliteyi sunar (4K’ya kadar). En iyi kalite ayrı video ve ses akışları halindeyse sunucumuz bunları otomatik olarak birleştirir, böylece hiçbir şey kaybolmaz.',
      'faq.q6': 'İndirme neden birkaç saniye sonra başlıyor?',
      'faq.a6': 'Sunucumuz önce videoyu platformdan alıp geçici bir indirme bağlantısı oluşturmalıdır. Bu genellikle 3–10 saniye sürer. İndirme hızı daha sonra internet bağlantınıza bağlıdır.',
      'faq.q7': 'Video indirmek yasal mı?',
      'faq.a7': 'Kendi videonuzu veya kaydetme izniniz olan bir videoyu indirmek genellikle sorun değildir. Başkalarının videoları onların telif hakkıyla korunan eserleridir — izinsiz yeniden yüklemeyin veya ticari amaçla kullanmayın.',
      'faq.q8': 'Bağlantı çalışmıyor, ne yapmalıyım?',
      'faq.a8': 'Bağlantının tamamen kopyalandığından emin olun (örneğin facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/… veya tiktok.com/@user/video/…). Videoyu uygulamasında bir kez açın, bağlantıyı tekrar kopyalayıp buraya yapıştırın. Giriş gerektiren veya silinmiş videolar indirilemez.',

      'footer.desc': 'Facebook, Instagram, YouTube ve TikTok için ücretsiz video indirici. Bağlantıyı yapıştırın, en yüksek kaliteyi seçin ve MP4 dosyasını cihazınıza kaydedin.',
      'footer.col1': 'Araç',
      'footer.col2': 'Bilgi',
      'footer.about': 'ReelSave hakkında',
      'footer.legal': 'Kullanım ve telif',
      'footer.disclaimer': 'ReelSave bağımsız bir araçtır; Facebook, Instagram, YouTube veya TikTok ile bağlantılı değildir. Lütfen yalnızca size ait veya kaydetme izniniz olan videoları indirin.',
      'footer.rights': 'Tüm hakları saklıdır.'
    },

    id: {
      'meta.title': 'ReelSave — Pengunduh Video Facebook, Instagram, YouTube & TikTok',
      'a11y.skip': 'Langsung ke pengunduh',
      'a11y.lang': 'Bahasa',
      'a11y.platforms': 'Platform yang didukung',
      'nav.download': 'Pengunduh',
      'nav.how': 'Cara pakai',
      'nav.features': 'Fitur',
      'nav.faq': 'FAQ',

      'hero.pill': 'Gratis · Tanpa daftar · Kualitas hingga 4K',
      'hero.title': 'Pengunduh <span class="hl">Video</span> Gratis',
      'hero.sub': 'Simpan video dari Facebook, Instagram, YouTube, dan TikTok dengan kualitas tertinggi — gratis, cepat, tanpa aplikasi.',
      'hero.placeholder': 'Tempel tautan Facebook, Instagram, YouTube, atau TikTok…',
      'hero.inputAria': 'Tautan video',
      'hero.pasteAria': 'Tempel tautan',
      'hero.button': 'Unduh',
      'hero.loading': 'Mencari video…',
      'hero.hint': 'Bekerja dengan reels & video Facebook, reels & postingan Instagram, video & Shorts YouTube, dan video TikTok. Tanpa login.',

      'result.previewAria': 'Pratinjau video',
      'result.note': 'Tips: tombol pertama adalah kualitas tertinggi yang tersedia untuk video ini. Jika tidak ada yang terjadi setelah beberapa detik, ketuk tombolnya lagi.',
      'result.download': 'Unduh',
      'result.starting': 'Memulai unduhan…',

      'err.empty': 'Tempel tautan video terlebih dahulu.',
      'err.invalid': 'Tautan itu sepertinya bukan dari Facebook, Instagram, YouTube, atau TikTok. Salin tautan video dari aplikasinya lalu coba lagi.',
      'err.private': 'Video ini privat atau memerlukan login, jadi tidak bisa diunduh.',
      'err.notfound': 'Tidak ada video yang ditemukan di tautan ini. Pastikan video bersifat publik dan tautan disalin lengkap.',
      'err.timeout': 'Server terlalu lama merespons. Coba lagi sebentar lagi.',
      'err.blocked': 'Platform sementara memblokir permintaan ini. Coba lagi sebentar lagi.',
      'err.server': 'Terjadi kesalahan saat mengambil video. Coba lagi.',
      'err.network': 'Tidak dapat terhubung ke server. Periksa koneksi internet lalu coba lagi.',
      'err.expired': 'Tautan unduhan ini sudah kedaluwarsa. Cari videonya lagi.',
      'err.upstream': 'Platform tidak mengirim videonya. Coba lagi sebentar lagi.',
      'paste.fail': 'Tidak dapat membaca papan klip — tekan dan tahan di kotak lalu tempel manual.',

      'how.title': 'Cara mengunduh video',
      'how.sub': 'Tiga langkah mudah — selesai kurang dari satu menit.',
      'how.s1t': 'Salin tautan video',
      'how.s1d': 'Buka Facebook, Instagram, YouTube, atau TikTok, temukan video yang diinginkan, ketuk Bagikan lalu pilih Salin tautan.',
      'how.s2t': 'Tempel di atas',
      'how.s2d': 'Tempel tautan yang disalin ke kotak di bagian atas halaman ini lalu ketuk Unduh.',
      'how.s3t': 'Pilih kualitas & simpan',
      'how.s3d': 'Tunggu beberapa detik, lalu pilih salah satu dari dua kualitas tertinggi yang tersedia. File MP4 diunduh ke perangkat Anda.',

      'features.title': 'Mengapa ReelSave?',
      'features.sub': 'Cara sederhana dan cepat menyimpan video dari empat platform dalam kualitas asli.',
      'features.f1t': 'Cepat',
      'features.f1d': 'Sebagian besar tautan siap dalam waktu kurang dari 10 detik — tanpa antrean.',
      'features.f2t': 'Kualitas tertinggi',
      'features.f2d': 'Aliran video dan audio kualitas penuh digabung otomatis — hingga 4K, tanpa ada yang hilang.',
      'features.f3t': 'Gratis & privat',
      'features.f3d': 'Tanpa daftar, unduhan tanpa batas, dan tidak ada yang disimpan di sisi kami.',

      'about.title': 'Apa itu ReelSave?',
      'about.p': 'ReelSave adalah pengunduh video online gratis untuk Facebook, Instagram, YouTube, dan TikTok. Tempel tautan, dan ReelSave akan menemukan video asli lengkap dengan suara dalam kualitas terbaik yang ditawarkan platform — hingga 4K — lalu menyimpannya ke perangkat Anda sebagai file MP4, agar bisa ditonton offline, dijadikan cadangan, atau dibagikan.',
      'about.l1': 'Kualitas tertinggi — hingga 4K, Full HD, HD, atau SD, sesuai yang disediakan platform',
      'about.l2': 'Gambar dan suara dalam satu file MP4 dengan kualitas sumber penuh',
      'about.l3': 'Pratinjau video sebelum mengunduh',
      'about.l4': 'Tanpa aplikasi, ekstensi, atau akun',
      'about.l5': 'Tautan Facebook, Instagram, YouTube, dan TikTok semuanya bekerja',
      'about.l6': 'Tautan unduhan bersifat sementara dan tidak pernah disimpan permanen',

      'faq.title': 'Pertanyaan umum',
      'faq.sub': 'Semua yang perlu diketahui sebelum mengunduh video pertama Anda.',
      'faq.q1': 'Bagaimana cara mengunduh video dengan ReelSave?',
      'faq.a1': 'Buka aplikasi tempat video berada (Facebook, Instagram, YouTube, atau TikTok), ketuk Bagikan pada video lalu pilih Salin tautan. Tempel tautan di kotak atas halaman ini, ketuk Unduh, tunggu beberapa detik, lalu pilih salah satu dari dua kualitas yang ditampilkan. Video disimpan sebagai file MP4 di perangkat Anda.',
      'faq.q2': 'Apakah ReelSave benar-benar gratis?',
      'faq.a2': 'Ya. ReelSave sepenuhnya gratis. Tanpa pendaftaran, tanpa biaya tersembunyi, dan tanpa batas unduhan.',
      'faq.q3': 'Apakah saya perlu memasang aplikasi atau ekstensi?',
      'faq.a3': 'Tidak. Semuanya berjalan di browser Anda — Chrome, Safari, Firefox, Edge, Opera, atau browser lain di Android, iPhone, tablet, atau komputer.',
      'faq.q4': 'Bisakah saya mengunduh video privat?',
      'faq.a4': 'Tidak. ReelSave hanya mengunduh video publik. Jika video bersifat privat, hanya untuk teman, atau memerlukan login, video tidak dapat dibuka maupun diunduh.',
      'faq.q5': 'Apakah video yang diunduh menyertakan suara?',
      'faq.a5': 'Ya. Setiap file adalah MP4 lengkap dengan gambar dan suara. ReelSave selalu menawarkan dua kualitas tertinggi yang tersedia untuk video tersebut (hingga 4K). Jika kualitas terbaik tersedia sebagai aliran video dan audio terpisah, server kami menggabungkannya otomatis sehingga tidak ada yang hilang.',
      'faq.q6': 'Mengapa unduhan perlu beberapa detik untuk mulai?',
      'faq.a6': 'Server kami terlebih dahulu mengambil video dari platform dan membuat tautan unduhan sementara. Biasanya itu memerlukan 3–10 detik. Kecepatan unduhan kemudian bergantung pada koneksi internet Anda.',
      'faq.q7': 'Apakah mengunduh video itu legal?',
      'faq.a7': 'Mengunduh video milik sendiri atau yang Anda punya izin untuk menyimpannya umumnya tidak masalah. Video karya orang lain adalah karya berhak cipta mereka — jangan unggah ulang atau gunakan secara komersial tanpa izin.',
      'faq.q8': 'Tautan tidak berfungsi. Apa yang harus saya lakukan?',
      'faq.a8': 'Pastikan seluruh tautan tersalin (misalnya facebook.com/reel/…, fb.watch/…, instagram.com/reel/…, youtube.com/watch?v=…, youtu.be/…, atau tiktok.com/@user/video/…). Buka video sekali di aplikasinya, salin tautan lagi, lalu tempel di sini. Video yang memerlukan login atau telah dihapus tidak dapat diunduh.',

      'footer.desc': 'Pengunduh video gratis untuk Facebook, Instagram, YouTube, dan TikTok. Tempel tautan, pilih kualitas tertinggi, dan simpan MP4 ke perangkat Anda.',
      'footer.col1': 'Alat',
      'footer.col2': 'Info',
      'footer.about': 'Tentang ReelSave',
      'footer.legal': 'Penggunaan & hak cipta',
      'footer.disclaimer': 'ReelSave adalah alat independen dan tidak berafiliasi dengan Facebook, Instagram, YouTube, atau TikTok. Harap unduh hanya video milik Anda atau yang Anda punya izin untuk menyimpannya.',
      'footer.rights': 'Hak cipta dilindungi.'
    },

    zh: {
      'meta.title': 'ReelSave — Facebook、Instagram、YouTube 和 TikTok 视频下载器',
      'a11y.skip': '跳到下载器',
      'a11y.lang': '语言',
      'a11y.platforms': '支持的平台',
      'nav.download': '下载器',
      'nav.how': '使用方法',
      'nav.features': '功能',
      'nav.faq': '常见问题',

      'hero.pill': '免费 · 无需注册 · 最高 4K 画质',
      'hero.title': '免费<span class="hl">视频</span>下载器',
      'hero.sub': '以最高画质保存 Facebook、Instagram、YouTube 和 TikTok 的视频——免费、快速，无需安装任何应用。',
      'hero.placeholder': '粘贴 Facebook、Instagram、YouTube 或 TikTok 链接…',
      'hero.inputAria': '视频链接',
      'hero.pasteAria': '粘贴链接',
      'hero.button': '下载',
      'hero.loading': '正在查找视频…',
      'hero.hint': '支持 Facebook 短视频和视频、Instagram 短视频和帖子、YouTube 视频和 Shorts，以及 TikTok 视频。无需登录。',

      'result.previewAria': '视频预览',
      'result.note': '提示：第一个按钮是该视频可用的最高画质。如果几秒后没有反应，请再次点击按钮。',
      'result.download': '下载',
      'result.starting': '正在开始下载…',

      'err.empty': '请先粘贴视频链接。',
      'err.invalid': '这看起来不是 Facebook、Instagram、YouTube 或 TikTok 的链接。请从应用中复制视频链接后重试。',
      'err.private': '该视频是私密的或需要登录，无法下载。',
      'err.notfound': '该链接未找到视频。请确认视频是公开的，并且链接已完整复制。',
      'err.timeout': '服务器响应时间过长，请稍后再试。',
      'err.blocked': '平台暂时阻止了此请求，请稍后再试。',
      'err.server': '获取视频时出错，请重试。',
      'err.network': '无法连接服务器。请检查网络连接后重试。',
      'err.expired': '此下载链接已过期，请重新搜索视频。',
      'err.upstream': '平台没有返回视频，请稍后再试。',
      'paste.fail': '无法读取剪贴板——请在输入框内长按并手动粘贴。',

      'how.title': '如何下载视频',
      'how.sub': '三个简单步骤——不到一分钟即可完成。',
      'how.s1t': '复制视频链接',
      'how.s1d': '打开 Facebook、Instagram、YouTube 或 TikTok，找到想要的视频，点击“分享”并选择“复制链接”。',
      'how.s2t': '粘贴到上方',
      'how.s2d': '将复制的链接粘贴到本页顶部的输入框，然后点击“下载”。',
      'how.s3t': '选择画质并保存',
      'how.s3d': '等待几秒钟，然后选择提供的两种最高画质之一。MP4 文件将下载到你的设备。',

      'features.title': '为什么选择 ReelSave？',
      'features.sub': '简单快速地以原始画质保存来自四个平台的视频。',
      'features.f1t': '快速',
      'features.f1d': '大多数链接在 10 秒内即可就绪——无需排队等待。',
      'features.f2t': '最高画质',
      'features.f2d': '全画质的视频流和音频流会自动合并——最高可达 4K，画质无损。',
      'features.f3t': '免费且私密',
      'features.f3d': '无需注册，下载次数不限，我们不会保存任何内容。',

      'about.title': 'ReelSave 是什么？',
      'about.p': 'ReelSave 是一款免费的在线视频下载器，支持 Facebook、Instagram、YouTube 和 TikTok。粘贴链接后，它会找到带声音的原始视频，以平台提供的最高画质（最高 4K）保存为 MP4 文件到你的设备，方便离线观看、备份或随时分享。',
      'about.l1': '最高画质——4K、Full HD、HD 或 SD，取决于平台提供的画质',
      'about.l2': '完整原始画质的画面和声音合并在一个 MP4 文件中',
      'about.l3': '下载前可以先预览视频',
      'about.l4': '无需应用、插件或账号',
      'about.l5': 'Facebook、Instagram、YouTube 和 TikTok 链接均可使用',
      'about.l6': '下载链接是临时的，绝不会永久保存',

      'faq.title': '常见问题',
      'faq.sub': '下载第一个视频前你需要了解的一切。',
      'faq.q1': '如何使用 ReelSave 下载视频？',
      'faq.a1': '打开视频所在的应用（Facebook、Instagram、YouTube 或 TikTok），点击视频的“分享”并选择“复制链接”。将链接粘贴到本页顶部的输入框，点击“下载”，等待几秒钟，然后从显示的两个画质中选择一个。视频会以 MP4 文件保存到你的设备。',
      'faq.q2': 'ReelSave 真的免费吗？',
      'faq.a2': '是的。ReelSave 完全免费，无需注册，没有隐藏费用，下载次数也没有限制。',
      'faq.q3': '需要安装应用或扩展吗？',
      'faq.a3': '不需要。一切都在浏览器中运行——Chrome、Safari、Firefox、Edge、Opera 或 Android、iPhone、平板、电脑上的任何浏览器。',
      'faq.q4': '可以下载私密视频吗？',
      'faq.a4': '不可以。ReelSave 只能下载公开的视频。私密、仅好友可见或需要登录的视频无法打开，也无法下载。',
      'faq.q5': '下载的视频有声音吗？',
      'faq.a5': '有。每个文件都是带画面和声音的完整 MP4。ReelSave 始终提供该视频可用的两种最高画质（最高 4K）。当最高画质以单独的视频流和音频流提供时，我们的服务器会自动合并它们，所以画质不会有任何损失。',
      'faq.q6': '为什么下载需要等几秒才开始？',
      'faq.a6': '服务器需要先从平台获取视频并生成临时下载链接，这通常需要 3–10 秒。之后下载速度取决于你的网络连接。',
      'faq.q7': '下载视频合法吗？',
      'faq.a7': '下载自己的视频或获得授权保存的视频通常没有问题。他人的视频受版权保护——未经许可请勿重新上传或用于商业用途。',
      'faq.q8': '链接打不开怎么办？',
      'faq.a8': '请确认链接已完整复制（例如 facebook.com/reel/…、fb.watch/…、instagram.com/reel/…、youtube.com/watch?v=…、youtu.be/… 或 tiktok.com/@user/video/…）。在应用中打开一次视频，重新复制链接并粘贴到这里。需要登录或已被删除的视频无法下载。',

      'footer.desc': '适用于 Facebook、Instagram、YouTube 和 TikTok 的免费视频下载器。粘贴链接，选择最高画质，将 MP4 保存到你的设备。',
      'footer.col1': '工具',
      'footer.col2': '信息',
      'footer.about': '关于 ReelSave',
      'footer.legal': '使用与版权',
      'footer.disclaimer': 'ReelSave 是独立工具，与 Facebook、Instagram、YouTube 或 TikTok 没有任何关联。请只下载自己拥有或获得许可保存的视频。',
      'footer.rights': '版权所有。'
    },

    ja: {
      'meta.title': 'ReelSave — Facebook・Instagram・YouTube・TikTok 動画ダウンローダー',
      'a11y.skip': 'ダウンローダーへ移動',
      'a11y.lang': '言語',
      'a11y.platforms': '対応プラットフォーム',
      'nav.download': 'ダウンローダー',
      'nav.how': '使い方',
      'nav.features': '機能',
      'nav.faq': 'よくある質問',

      'hero.pill': '無料 · 登録不要 · 最大4K画質',
      'hero.title': '無料<span class="hl">動画</span>ダウンローダー',
      'hero.sub': 'Facebook、Instagram、YouTube、TikTok の動画を最高画質で保存 — 無料・高速・アプリ不要。',
      'hero.placeholder': 'Facebook・Instagram・YouTube・TikTok のリンクを貼り付け…',
      'hero.inputAria': '動画リンク',
      'hero.pasteAria': 'リンクを貼り付け',
      'hero.button': 'ダウンロード',
      'hero.loading': '動画を取得中…',
      'hero.hint': 'Facebook のリール・動画、Instagram のリール・投稿、YouTube の動画・Shorts、TikTok の動画に対応。ログイン不要です。',

      'result.previewAria': '動画プレビュー',
      'result.note': 'ヒント：1つ目のボタンがこの動画で利用可能な最高画質です。数秒経っても反応がない場合は、もう一度ボタンをタップしてください。',
      'result.download': 'ダウンロード',
      'result.starting': 'ダウンロードを開始しています…',

      'err.empty': 'まず動画のリンクを貼り付けてください。',
      'err.invalid': 'Facebook・Instagram・YouTube・TikTok のリンクではないようです。アプリから動画のリンクをコピーして、もう一度お試しください。',
      'err.private': 'この動画は非公開か、ログインが必要なためダウンロードできません。',
      'err.notfound': 'このリンクに動画は見つかりませんでした。動画が公開されているか、リンクがすべてコピーされているか確認してください。',
      'err.timeout': 'サーバーの応答に時間がかかりすぎました。しばらくしてからもう一度お試しください。',
      'err.blocked': 'プラットフォームが一時的にリクエストをブロックしました。しばらくしてからもう一度お試しください。',
      'err.server': '動画の取得中に問題が発生しました。もう一度お試しください。',
      'err.network': 'サーバーに接続できません。インターネット接続を確認してもう一度お試しください。',
      'err.expired': 'このダウンロードリンクは期限切れです。動画をもう一度検索してください。',
      'err.upstream': 'プラットフォームから動画が送信されませんでした。しばらくしてからもう一度お試しください。',
      'paste.fail': 'クリップボードを読み取れませんでした — 入力欄を長押しして手動で貼り付けてください。',

      'how.title': '動画のダウンロード方法',
      'how.sub': 'かんたん3ステップ — 1分以内で完了。',
      'how.s1t': '動画のリンクをコピー',
      'how.s1d': 'Facebook・Instagram・YouTube・TikTok を開き、保存したい動画を見つけて「共有」→「リンクをコピー」をタップします。',
      'how.s2t': '上に貼り付け',
      'how.s2d': 'コピーしたリンクをこのページ上部の欄に貼り付け、「ダウンロード」をタップします。',
      'how.s3t': '画質を選んで保存',
      'how.s3d': '数秒待ってから、表示された2つの最高画質のいずれかを選びます。MP4ファイルが端末に保存されます。',

      'features.title': 'ReelSave が選ばれる理由',
      'features.sub': '4つのプラットフォームの動画を元の画質のまま、かんたん・すばやく保存。',
      'features.f1t': '高速',
      'features.f1d': 'ほとんどのリンクは10秒以内に準備完了 — 待ち時間なし。',
      'features.f2t': '最高画質',
      'features.f2d': 'フル画質の映像と音声ストリームを自動で結合 — 最大4K、画質を落としません。',
      'features.f3t': '無料・プライバシー重視',
      'features.f3d': '登録不要、ダウンロードは無制限、当方では何も保存しません。',

      'about.title': 'ReelSave とは？',
      'about.p': 'ReelSave は Facebook・Instagram・YouTube・TikTok に対応した無料のオンライン動画ダウンローダーです。リンクを貼り付けるだけで、音声付きの元の動画をプラットフォームが提供する最高画質（最大4K）で見つけ出し、MP4ファイルとして端末に保存します。オフラインでの視聴やバックアップ、共有に便利です。',
      'about.l1': '最高画質 — 4K・Full HD・HD・SD など、プラットフォームが提供する画質そのまま',
      'about.l2': '元のフル画質で、映像と音声を1つのMP4に',
      'about.l3': 'ダウンロード前に動画をプレビュー',
      'about.l4': 'アプリ・拡張機能・アカウント不要',
      'about.l5': 'Facebook・Instagram・YouTube・TikTok のリンクすべてに対応',
      'about.l6': 'ダウンロードリンクは一時的なもので、永久に保存されません',

      'faq.title': 'よくある質問',
      'faq.sub': '最初の動画をダウンロードする前に知っておきたいこと。',
      'faq.q1': 'ReelSave で動画をダウンロードするには？',
      'faq.a1': '動画があるアプリ（Facebook・Instagram・YouTube・TikTok）を開き、動画の「共有」をタップして「リンクをコピー」を選びます。リンクをこのページ上部の欄に貼り付けて「ダウンロード」をタップし、数秒待ってから表示された2つの画質のどちらかを選びます。動画はMP4ファイルとして端末に保存されます。',
      'faq.q2': 'ReelSave は本当に無料ですか？',
      'faq.a2': 'はい。ReelSave は完全に無料です。登録も隠れた料金もなく、ダウンロード数に制限もありません。',
      'faq.q3': 'アプリや拡張機能のインストールは必要ですか？',
      'faq.a3': 'いいえ。すべてブラウザ上で動作します — Android・iPhone・タブレット・パソコンの Chrome、Safari、Firefox、Edge、Opera など。',
      'faq.q4': '非公開の動画はダウンロードできますか？',
      'faq.a4': 'いいえ。ReelSave は公開されている動画のみダウンロードできます。非公開・友だち限定・ログインが必要な動画は開くこともダウンロードすることもできません。',
      'faq.q5': 'ダウンロードした動画に音声は入っていますか？',
      'faq.a5': 'はい。すべてのファイルは映像と音声を含む完全なMP4です。ReelSave は常にその動画で利用可能な2つの最高画質（最大4K）を表示します。最高画質が映像と音声の別々のストリームで提供される場合、サーバーが自動で結合するので画質は失われません。',
      'faq.q6': 'ダウンロード開始まで数秒かかるのはなぜ？',
      'faq.a6': 'サーバーがまずプラットフォームから動画を取得し、一時的なダウンロードリンクを作成する必要があるためです。通常3〜10秒かかります。その後の速度はインターネット接続によって決まります。',
      'faq.q7': '動画のダウンロードは合法ですか？',
      'faq.a7': '自分が所有する動画や保存の許可がある動画のダウンロードは通常問題ありません。他人が作成した動画は著作物です — 許可なく再アップロードしたり商用利用したりしないでください。',
      'faq.q8': 'リンクが動作しません。どうすればいいですか？',
      'faq.a8': 'リンク全体がコピーされているか確認してください（例：facebook.com/reel/…、fb.watch/…、instagram.com/reel/…、youtube.com/watch?v=…、youtu.be/…、tiktok.com/@user/video/…）。アプリで動画をもう一度開いてリンクをコピーし直し、ここに貼り付けてください。ログインが必要な動画や削除された動画はダウンロードできません。',

      'footer.desc': 'Facebook・Instagram・YouTube・TikTok 対応の無料動画ダウンローダー。リンクを貼り付け、最高画質を選んでMP4を端末に保存。',
      'footer.col1': 'ツール',
      'footer.col2': '情報',
      'footer.about': 'ReelSave について',
      'footer.legal': '利用と著作権',
      'footer.disclaimer': 'ReelSave は独立したツールであり、Facebook・Instagram・YouTube・TikTok とは一切関係ありません。自分が所有する、または保存の許可がある動画のみダウンロードしてください。',
      'footer.rights': '無断転載を禁じます。'
    }
  };

  var LANG_KEY = 'reelsave_lang';
  var RTL = { ar: true };
  var lang = 'en';
  var busy = false;
  var currentResult = null;
  var previewSources = [];
  var previewIndex = 0;

  var SUPPORTED_HOSTS = ['facebook.com', 'fb.watch', 'fb.me', 'instagram.com', 'instagr.am', 'youtube.com', 'youtu.be', 'tiktok.com'];

  var PLATFORMS = {
    facebook: {
      name: 'Facebook', cls: 'p-facebook',
      icon: '<path d="M14 8.2h3V4.6h-3c-2.5 0-4.1 1.6-4.1 4.1v2.2H7.5V14h2.4v7h3.4v-7h2.5l.5-3.1h-3V9c0-.5.2-.8.7-.8z"/>'
    },
    instagram: {
      name: 'Instagram', cls: 'p-instagram',
      icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>'
    },
    youtube: {
      name: 'YouTube', cls: 'p-youtube',
      icon: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>'
    },
    tiktok: {
      name: 'TikTok', cls: 'p-tiktok',
      icon: '<path d="M16.6 3c.4 2.1 1.9 3.6 4 4v3c-1.5 0-2.9-.5-4-1.3V15a5.5 5.5 0 1 1-5.5-5.5c.4 0 .7 0 1 .1v3.1a2.5 2.5 0 1 0 1.8 2.4V3h2.7z"/>'
    }
  };

  function $(id) { return document.getElementById(id); }

  var input = $('urlInput');
  var form = $('dlForm');
  var pasteBtn = $('pasteBtn');
  var dlBtn = $('dlBtn');
  var dlBtnText = $('dlBtnText');
  var dlSpinner = $('dlSpinner');
  var alertBox = $('alert');
  var alertText = $('alertText');
  var resultBox = $('result');
  var previewVideo = $('previewVideo');
  var resTitle = $('resTitle');
  var resPlatform = $('resPlatform');
  var resPlatformText = $('resPlatformText');
  var resUploader = $('resUploader');
  var resUploaderText = $('resUploaderText');
  var resDuration = $('resDuration');
  var resDurationText = $('resDurationText');
  var dlOptions = $('dlOptions');
  var toastEl = $('toast');
  var nav = $('nav');
  var burger = $('burger');
  var langSelect = $('langSelect');
  var toastTimer = null;

  function dict() { return I18N[lang] || I18N.en; }

  function t(key) {
    if (dict()[key] !== undefined) return dict()[key];
    if (I18N.en[key] !== undefined) return I18N.en[key];
    return key;
  }

  function hasKey(key) { return dict()[key] !== undefined || I18N.en[key] !== undefined; }

  function applyLang(next, persist) {
    lang = I18N[next] ? next : 'en';
    if (persist !== false) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (err) {}
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.title = t('meta.title');

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (hasKey(key)) nodes[i].innerHTML = t(key);
    }
    var phNodes = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phNodes.length; j++) {
      var phKey = phNodes[j].getAttribute('data-i18n-ph');
      if (hasKey(phKey)) phNodes[j].setAttribute('placeholder', t(phKey));
    }
    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaKey = ariaNodes[k].getAttribute('data-i18n-aria');
      if (hasKey(ariaKey)) ariaNodes[k].setAttribute('aria-label', t(ariaKey));
    }

    if (pasteBtn) pasteBtn.title = t('hero.pasteAria');
    if (langSelect) langSelect.value = lang;
    dlBtnText.textContent = busy ? t('hero.loading') : t('hero.button');
    refreshResultLabels();
  }

  function refreshResultLabels() {
    var buttons = dlOptions.querySelectorAll('.dl-btn');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var label = btn.getAttribute('data-label') || '';
      var subText = btn.getAttribute('data-sub') || '';
      var main = btn.querySelector('.dl-main');
      var sub = btn.querySelector('.dl-sub');
      if (main) main.textContent = t('result.download') + ' ' + label;
      if (sub && subText) sub.textContent = subText;
      btn.setAttribute('aria-label', t('result.download') + ' ' + label);
    }
  }

  function formatBytes(bytes) {
    var n = Number(bytes) || 0;
    if (n <= 0) return '';
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    return Math.max(1, Math.round(n / 1024)) + ' KB';
  }

  function showAlert(message) {
    alertText.textContent = message;
    alertBox.hidden = false;
  }

  function hideAlert() {
    alertBox.hidden = true;
    alertText.textContent = '';
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    // force reflow so the transition runs when the toast is re-shown quickly
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
      setTimeout(function () { toastEl.hidden = true; }, 220);
    }, 2800);
  }

  function setBusy(state) {
    busy = state;
    dlBtn.disabled = state;
    dlSpinner.hidden = !state;
    dlBtnText.textContent = state ? t('hero.loading') : t('hero.button');
  }

  function isSupportedUrl(raw) {
    var text = String(raw || '').trim();
    if (!text) return false;
    try {
      var parsed = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
      var host = parsed.hostname.toLowerCase();
      for (var i = 0; i < SUPPORTED_HOSTS.length; i++) {
        var d = SUPPORTED_HOSTS[i];
        if (host === d || host.slice(-(d.length + 1)) === '.' + d) return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  }

  function downloadIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>';
  }

  function qualitySubText(fmt) {
    if (fmt.width && fmt.height) return fmt.width + '×' + fmt.height + ' · MP4';
    if (fmt.height) return fmt.height + 'p · MP4';
    return 'MP4';
  }

  function renderResult(result) {
    currentResult = result;

    var plat = result.platform && PLATFORMS[result.platform];
    if (plat) {
      resPlatformText.textContent = plat.name;
      resPlatform.className = 'meta-chip plat-chip ' + plat.cls;
      var platSvg = resPlatform.querySelector('svg');
      if (platSvg) platSvg.innerHTML = plat.icon;
      resPlatform.hidden = false;
    } else {
      resPlatform.hidden = true;
    }

    resTitle.textContent = result.title || 'Video';

    if (result.uploader) {
      resUploaderText.textContent = result.uploader;
      resUploader.hidden = false;
    } else {
      resUploader.hidden = true;
    }

    if (result.durationText) {
      resDurationText.textContent = result.durationText;
      resDuration.hidden = false;
    } else {
      resDuration.hidden = true;
    }

    dlOptions.textContent = '';
    var formats = result.formats || [];
    for (var i = 0; i < formats.length; i++) {
      var fmt = formats[i];
      var isPrimary = i === 0;
      var label = fmt.label || 'Video';
      var subText = qualitySubText(fmt);

      var link = document.createElement('a');
      link.className = 'dl-btn' + (isPrimary ? ' primary' : '');
      link.href = fmt.url;
      link.setAttribute('download', '');
      link.setAttribute('data-label', label);
      link.setAttribute('data-sub', subText);

      var icon = document.createElement('span');
      icon.className = 'dl-icon';
      icon.innerHTML = downloadIconSvg();

      var textWrap = document.createElement('span');
      textWrap.className = 'dl-text';
      var main = document.createElement('span');
      main.className = 'dl-main';
      main.textContent = t('result.download') + ' ' + label;
      textWrap.appendChild(main);
      var sub = document.createElement('span');
      sub.className = 'dl-sub';
      sub.textContent = subText;
      textWrap.appendChild(sub);

      link.appendChild(icon);
      link.appendChild(textWrap);

      var sizeText = formatBytes(fmt.size);
      if (sizeText) {
        var size = document.createElement('span');
        size.className = 'dl-size';
        size.textContent = sizeText;
        link.appendChild(size);
      }

      link.addEventListener('click', function () {
        showToast(t('result.starting'));
      });

      dlOptions.appendChild(link);
    }

    previewSources = [];
    if (result.preview) previewSources.push(result.preview);
    for (var p = 0; p < formats.length; p++) {
      if (previewSources.indexOf(formats[p].url) === -1) previewSources.push(formats[p].url);
    }
    previewIndex = 0;

    previewVideo.pause();
    previewVideo.removeAttribute('src');
    previewVideo.load();
    previewVideo.poster = result.thumbnail || '';
    if (previewSources.length) {
      previewVideo.src = previewSources[0] + '?inline=1';
      previewVideo.load();
    }

    resultBox.hidden = false;
    var rect = resultBox.getBoundingClientRect();
    if (rect.bottom > window.innerHeight || rect.top < 0) {
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function mapErrorCode(code) {
    var key = 'err.' + code;
    return hasKey(key) ? t(key) : t('err.server');
  }

  function resolve() {
    if (busy) return;
    var raw = input.value.trim();
    hideAlert();

    if (!raw) {
      showAlert(t('err.empty'));
      input.focus();
      return;
    }
    if (!isSupportedUrl(raw)) {
      showAlert(t('err.invalid'));
      input.focus();
      input.select();
      return;
    }

    setBusy(true);

    fetch('/api/resolve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: raw })
    })
      .then(function (response) {
        return response.json().catch(function () { return null; }).then(function (data) {
          return { ok: response.ok, data: data };
        });
      })
      .then(function (out) {
        if (!out.ok || !out.data || !out.data.ok) {
          var code = (out.data && out.data.error) || 'server';
          showAlert(mapErrorCode(code));
          return;
        }
        hideAlert();
        renderResult(out.data.result);
      })
      .catch(function () {
        showAlert(t('err.network'));
      })
      .then(function () {
        setBusy(false);
      });
  }

  // If the browser can't decode the preview stream (e.g. HEVC or VP9), try the next format for preview only.
  previewVideo.addEventListener('error', function () {
    if (!previewVideo.getAttribute('src')) return;
    if (previewIndex + 1 < previewSources.length) {
      previewIndex += 1;
      previewVideo.src = previewSources[previewIndex] + '?inline=1';
      previewVideo.load();
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    resolve();
  });

  input.addEventListener('input', function () {
    if (!alertBox.hidden) hideAlert();
  });

  pasteBtn.addEventListener('click', function () {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      input.focus();
      showToast(t('paste.fail'));
      return;
    }
    navigator.clipboard.readText()
      .then(function (text) {
        var value = String(text || '').trim();
        if (value) {
          input.value = value;
          hideAlert();
          input.focus();
        } else {
          showToast(t('paste.fail'));
        }
      })
      .catch(function () {
        input.focus();
        showToast(t('paste.fail'));
      });
  });

  // FAQ accordion
  var faqItems = document.querySelectorAll('.faq-item');
  for (var f = 0; f < faqItems.length; f++) {
    (function (item) {
      var button = item.querySelector('.faq-q');
      if (!button) return;
      button.addEventListener('click', function () {
        var willOpen = !item.classList.contains('open');
        for (var x = 0; x < faqItems.length; x++) {
          faqItems[x].classList.remove('open');
          var otherBtn = faqItems[x].querySelector('.faq-q');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
        if (willOpen) {
          item.classList.add('open');
          button.setAttribute('aria-expanded', 'true');
        }
      });
    })(faqItems[f]);
  }

  // Mobile menu
  function closeMenu() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var navLinks = nav.querySelectorAll('a');
  for (var n = 0; n < navLinks.length; n++) {
    navLinks[n].addEventListener('click', closeMenu);
  }
  document.addEventListener('click', function (event) {
    if (nav.classList.contains('is-open') && !nav.contains(event.target) && !burger.contains(event.target)) {
      closeMenu();
    }
  });

  // Language picker
  if (langSelect) {
    langSelect.addEventListener('change', function () {
      applyLang(langSelect.value);
      closeMenu();
    });
  }

  // Initial language: saved choice, otherwise browser language, otherwise English
  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && I18N[saved]) return saved;
    } catch (err) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || '').toLowerCase().split('-')[0];
      if (I18N[code]) return code;
    }
    return 'en';
  }
  applyLang(detectLang(), false);

  var yearEl = $('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
