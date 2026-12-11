# المصدر المفتوح ورخص التشغيل / Source & Licenses

## المشغّل (ScummVM) — GPL v3
ألعاب «Beneath a Steel Sky» و«Flight of the Amazon Queen» و«Drascula» و«DreamWeb» و«Soltys» و«Nippon Safes, Inc.» تعمل عبر محرك ScummVM المبني للمتصفح (WebAssembly).

- **مصدر المحرك بالضبط (المصدر المقابل الكامل):** https://github.com/scummvm/scummvm/tree/0f7a44f1061b19842f1dfcf5a4afbea7d39a087f — الرخصة GPLv3: https://github.com/scummvm/scummvm/blob/0f7a44f1061b19842f1dfcf5a4afbea7d39a087f/COPYING
- **سكربتات ومدخلات البناء بالضبط** (بما فيها emscripten 6.0.13 وإعدادات configure والمكتبات): https://github.com/chkuendig/scummvm-demo/tree/8097061c25f2223a96ccd931f0eea43eea0da679 — خطوات البناء في `.github/workflows/main.yml`، والنسخة المبنية مسجلة في `build-info.json`.
- **تعديلاتنا الوحيدة:**
  1. ملف `scummvm.html` في هذا المستودع — محمّل ملفات (fetch/XHR shim لفك ضغط scummvm.wasm.gz وتجميع أجزاء Packet.001 وخريطة روابط الملفات) ورابط «رجوع للمكتبة». الملف كما هو مستضاف هنا يشكّل المصدر الكامل لهذا التعديل.
  2. مقطع مضاف في مقدمة ملف التشغيل `10-10-scummvm.js` (الملف المبني من المصدر أعلاه): شيفرة `24-scummvm-shim-prepend.js` الموجودة في هذا المستودع حرفيًا — وهي خريطة الروابط نفسها + تجاوز fetch/XHR/Worker ليعمل تحميل الإضافات داخل خيط Web Worker. طريقة التطبيق: إلصاق محتوى `24-scummvm-shim-prepend.js` كما هو في أول ملف `scummvm.js` الناتج عن البناء، ثم رفعه بالاسم المرقّم `10-10-scummvm.js`. ملفات بيانات الألعاب الأصلية لم تُمسّ ولم تُعدَّل (مطابقة بايت-ببايت للحزم الرسمية، انظر أدناه).

## بيانات الألعاب (مرخّصة Freeware من أصحابها)
- **Beneath a Steel Sky** © Revolution Software — الحزمة الرسمية `games/bass/official.zip` (BASS-Floppy-1.3.zip، مطابقة sha256 لموقع ScummVM الرسمي). البند 1 من readme.txt المرفق يجيز التوزيع المجاني على أي وسيط مع بقاء الترخيص والإشعارات.
- **Flight of the Amazon Queen** © Revolution Software — الحزمة الرسمية `games/fotaq/official.zip` (FOTAQ_Floppy.zip، مطابقة sha256 لموقع ScummVM الرسمي). نفس البند 1 أعلاه.
- **Drascula: The Vampire Strikes Back** © Alcachofa Soft — ملفات اللعبة المستضافة هنا مطابقة بايت-ببايت للحزمة الرسمية (بما فيها مقاطع الصوت ogg الأصلية غير المعدّلة وملف readme.txt). التنزيل الرسمي: https://www.scummvm.org/games/#games-drascula:drascula — البند 1 يجيز التوزيع المجاني على أي وسيط مع بقاء الترخيص والإشعارات.
- **DreamWeb** © Creative Reality / Empire Interactive — الحزمة الرسمية `games/dreamweb/152-official.zip` (مطابقة sha256 لموقع ScummVM الرسمي). ملف license.txt المرفق بالحزمة يجيز صراحة توزيع اللعبة مجاناً على أي وسيط مع بقاء الترخيص وإشعارات الحقوق مرفقة.
- **Soltys** © LK Avalon — الحزمة الرسمية `games/soltys/79-soltys.zip` (soltys-en-v1.0.zip، مطابقة sha256 لموقع ScummVM الرسمي). البند 1 من license.txt المرفق يجيز صراحة التوزيع المجاني على أي وسيط مع بقاء الترخيص والإشعارات.
- **Nippon Safes, Inc.** © Dynabyte — الحزمة الرسمية `games/nippon/80-nippon.zip` (nippon-1.0.zip، مطابقة sha256 لموقع ScummVM الرسمي). البند 1 من readme.txt المرفق يجيز صراحة التوزيع المجاني على أي وسيط مع بقاء الترخيص والإشعارات.
- **Bio Menace** © Apogee Software / 3D Realms — نسخة مجانية كاملة (Freeware) بترخيص رسمي من Apogee/3D Realms (ديسمبر 2005). الحزمة الرسمية `games/biomenace/2-official.zip`؛ البند 5 من readme.txt المرفق يجيز رفع وتحميل النسخة الكاملة بشرط توزيع جميع الملفات كما صدرت، والبند 6 يمنع بيعها أو الربح منها. تعمل داخل المتصفح عبر مشغّل js-dos (DOSBox المبني للويب) المحمَّل من شبكته الرسمية v8.js-dos.com.
