# موقع Rose — دليل بسيط

موقع ثابت (HTML + CSS + JavaScript) كيخدم مباشرة على GitHub Pages، بلا سيرفر وبلا برامج.
اللغات: التركية والإنجليزية. كل النصوص كاتبدل من ملف واحد: `js/config.js`.

## الهيكل

```
index.html  memories.html  about.html  letter.html  proposal.html
styles/  main.css  animations.css  responsive.css
js/      config.js  main.js  gallery.js  letter.js  proposal.js
img/     hero/  gallery/  details/  flowers/  proposal/engagement-ring.svg
```

## 1) رفع الملفات من iPhone

1. افتح GitHub فـ **Safari** (أحسن من التطبيق) وادخل للريبو.
2. `Add file` ثم `Create new file`.
3. فخانة الاسم كتب المسار كامل، مثلا `styles/main.css`. ملي تكتب `/` كيتصايب الفولدر بوحدو.
4. لصق الكود كامل، ثم `Commit changes`.
5. عاود نفس الشي لكل ملف.

## 2) رفع الصور والفيديوهات

1. ادخل للفولدر لي بغيتي (مثلا `img/gallery`)، ولا صايبو بـ `Create new file` ثم كتب `img/gallery/.gitkeep`.
2. `Add file` ثم `Upload files` ثم اختار من الصور ديالك.
3. `Commit changes`.

الأسماء لي كيتسناها الموقع (كلها فـ `js/config.js`):

- `img/hero/dicle-hero.webp` (صورة الواجهة، عمودية والوجه واضح)
- `img/details/dicle-detail-01.webp` (صورة البورتريه فالصفحة الرئيسية)
- `img/flowers/red-rose.webp` (وردة حمراء)
- `img/gallery/dicle-01.webp` حتى `dicle-12.webp`
- `img/gallery/video-01.mp4` حتى `video-03.mp4`، ومع كل فيديو صورة غلاف `video-01.webp` إلخ

ملاحظات:

- **ما عندكش WebP؟** عادي تستعمل `.jpg`. غير بدل الامتداد فـ `js/config.js` (مثلا `dicle-01.jpg`).
- الرفع من المتصفح محدود بـ **25 MB للملف**. الأحسن الصور تكون حوالي 300–600 KB والفيديوهات قصيرة (10–20 ثانية) بصيغة MP4.
- `dicle-detail-02.webp` ما كيتستعملش دابا، ما تحتاجش ترفعو.

## 3) تبديل الصور المؤقتة

حتى تحط الصور، كيبانو لوحات بوردي وذهبي مكتوب عليها اسم الملف.
باش تبدلها: ارفع الصورة الحقيقية **بنفس الاسم** فنفس الفولدر. إلا كان الملف موجود، GitHub كيعوضو.

## 4) تعديل الرسالة

1. افتح `js/config.js` وضغط على أيقونة القلم.
2. لقى `letter:` (كاينة مرتين: وحدة فـ `en` ووحدة فـ `tr`).
3. بدل الجمل داخل `paragraphs`، وكذلك `greeting` و`signature`.
4. `Commit changes`.

## 5) تعديل المقترح

نفس الملف، لقى `proposal:` (فالإنجليزية والتركية): `question`, `subtitle`, `yes`, `think`, `celebrationMessage`, `celebrationSign`, `thinkMessage`.

## 6) تفعيل GitHub Pages

1. `Settings` ثم `Pages`.
2. `Source`: **Deploy from a branch**.
3. `Branch`: **main** و **/ (root)** ثم `Save`.
4. استنى دقيقة أو جوج، والرابط كيبان فنفس الصفحة: `https://USERNAME.github.io/REPO/`

## 7) الاختبار

افتح الرابط فـ iPhone وشوف:

- [ ] الصفحات الخمسة كيتفتحو والروابط بين الصفحات خدامة
- [ ] زر `TR | EN` كيبدل كل النصوص، واللغة كتبقى محفوظة
- [ ] الغاليري: الضغط كيفتح الصورة، والأسهم والـ swipe خدامين، والفيديوهات كيتشغلو
- [ ] المغلف كيتفتح والرسالة كتبان
- [ ] صفحة المقترح: الخاتم، البريق، السؤال، والزرين (**Yes** و **Let me think**)
- [ ] ما كاينش سكرول أفقي

إلا ما بانش التعديل: أعد تحميل الصفحة (أحيانا كتحتاج دقيقة)، ثم تأكد من اسم الملف والفولدر.

## الخصوصية

- الصفحات فيها `noindex` باش ما يبانوش فـ Google، ولكن أي واحد عندو الرابط يقدر يشوف الموقع والصور.
- الريبو Public. ما تشاركش الرابط مع حتى واحد، وتأكد أن صاحبة الصور موافقة.
- تقدر تمسح الريبو من `Settings` ثم `Delete this repository` فأي وقت.
