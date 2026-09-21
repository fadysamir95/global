# خطة الظهور الاستثنائي على جوجل — بعد الرفع (Post-Hosting SEO Plan)

> اتبع الخطوات بالترتيب. الأرقام بالترتيب: الجوجل بزنس أولاً، ثم بحث كونسول، ثم التحليلات.

---

## 0) أول خطوة: استبدال الدومين المؤقت

كل الملفات لسه فيها `https://www.global-fka.com/` — ده دومين مؤقت (placeholder).
بعد ما تشتري/تفعّل الدومين الحقيقي (مثلاً `global-fka.com`):

- استبدل `https://www.global-fka.com/` بـ الدومين الحقيقي في **كل** الملفات الآتية:
  - `index.html`, `about.html`, `contact.html`, `booking.html`, `parts.html`, `service.html`, `equipment.html`, `testimonial.html`, `thankyou.html`
  - صفحات الماركات الخمس: `grove-parts.html`, `linkbelt-parts.html`, `hyster-parts.html`, `tcm-parts.html`, `jcb-parts.html`
  - صفحات المعرفة والمقالات: `knowledge.html`, `clark-engine-overhaul.html`, `hydraulic-faults-loaders.html`, `genuine-vs-oem-parts.html`, `forklift-maintenance-schedule.html`, `jcb-genuine-parts-guide.html`, `heavy-equipment-maintenance-cost-egypt.html`
  - `sitemap.xml`, `robots.txt`
  - (الكومنت: نفس الاستبدال في `og:url`, `canonical`, `hreflang`, والـ JSON-LD)

> لو محتاج، أقدر أعمللك سكربت استبدال تلقائي في ثواني لما تجب اسم الدومين.

---

## 1) Google Business Profile — أقوى خطوة في مصر (قائمة الخرائط)

عند البحث عن "صيانة معدات ثقيلة في القاهرة" جوجل بيظهر **قائمة الخرائط** قبل النتائج.
المواقع اللي بتظهر فيها بتاخد 60–80% من النقرات — مفيش SEO تقني بيعمل كده.

1. ادخل على [business.google.com](https://business.google.com) → أنشئ حساب بالبريد `info@global-fka.com`.
2. اسم النشاط: **Global — Heavy Equipment Spare Parts & Maintenance** (أو "جلوبال لصيانة المعدات الثقيلة").
3. العنوان: 1 Mohamed Adly Kafafi St. — Saint Fatima Square — Heliopolis, Cairo.
4. رقم الهاتف: +20 122 524 4453 (متطابق مع الموقع).
5. التأكيد: بالكود في الرسائل أو على العنوان (بياخد 1–2 أسبوع في مصر).
6. بعد التأكيد: ارفع **صور الورشة والفرع** (10+ صور) + حدد الخدمات (Spare Parts, Maintenance, Repair).
7. **اطلب تقييمات** من كل عميل (الرابط اللي جوجل بيدهولك) — التقييمات = عامل الترتيب رقم 2 في الخرائط.
8. اربط موقعك من إعدادات "Website".

---

## 2) Google Search Console

1. ادخل [search.google.com/search-console](https://search.google.com/search-console) → أضف الموقع (طريقة Domain أفضل — بتغطي كل الصفحات).
2. اثبت الملكية (سجل DNS أو ملف HTML — لو محتاج أجهّزلك أي ملف، قوللي).
3. من "Sitemaps" ارفع: `sitemap.xml` → المفروض يظهر "Success" بـ **20 URL**.
4. من شريط الفحص (URL Inspection) اطلب فهرسة الصفحات ده واحدة واحدة (الأهم الأول):

```
https://www.global-fka.com/
https://www.global-fka.com/about.html
https://www.global-fka.com/service.html
https://www.global-fka.com/parts.html
https://www.global-fka.com/equipment.html
https://www.global-fka.com/booking.html
https://www.global-fka.com/contact.html
https://www.global-fka.com/testimonial.html
https://www.global-fka.com/grove-parts.html
https://www.global-fka.com/linkbelt-parts.html
https://www.global-fka.com/hyster-parts.html
https://www.global-fka.com/tcm-parts.html
https://www.global-fka.com/jcb-parts.html
https://www.global-fka.com/knowledge.html
https://www.global-fka.com/clark-engine-overhaul.html
https://www.global-fka.com/hydraulic-faults-loaders.html
https://www.global-fka.com/genuine-vs-oem-parts.html
https://www.global-fka.com/forklift-maintenance-schedule.html
https://www.global-fka.com/jcb-genuine-parts-guide.html
https://www.global-fka.com/heavy-equipment-maintenance-cost-egypt.html
```

---

## 3) Google Analytics 4 (عداد + تحويلات)

1. أنشئ خاصية GA4 على [analytics.google.com](https://analytics.google.com) → خد الـ `G-XXXXXXX`.
2. حط الـ tag قبل إغلاق `</head>` في كل الصفحات (أقدر أضيفه لك في دقايق لو بعتلي الـ ID).
3. فعّل "Enhanced Measurements" (عشان تفهم مسار المستخدم).
4. اعمل **تحويلات Conversion** للأحداث المهمة:
   - `generate_lead` (إرسال نماذج) — هتظبطها مع الـ GA4 tag.
   - `click-to-call` على أرقام التليفون.
   - `click_whatsapp` على زر الواتساب العائم.
   - > بعدها هتعرف بالظبط إيه الصفحات اللي بتجيب طلبات فعلية.

---

## 4) Bing Webmaster (مجاني وسهل — نص الزيارات تانية)

1. ادخل [bing.com/webmasters](https://www.bing.com/webmasters) → "Import from Google Search Console" (استيراد مباشر لو سجّلت عند جوجل).
2. ارفع نفس الـ `sitemap.xml`.
3. خلاص — بنج بيفهرس تلقائي بعدها.

---

## 5) دلائل الشركات المصرية + أول الروابط الخلفية (Backlinks)

- يلو بيدجز مصر، وموقع دليل الشركات (دليل الأعمال المصري)، وتليفون دليل النيل.
- مكتبة The Global Key؟ لا — الأهم: أي دليل مصري مجاني يسمح بـ (اسم + عنوان + لينك).
- موقعك هياخد أول روابط خلفية محلية = إشارة ثقة لجوجل.

---

## 6) تحقق من النتائج (بعد رفع يومين)

- **[Google Rich Results Test](https://search.google.com/test/rich-results)** — اختبر:
  - `service.html` → لازم يطلع `FAQPage` + `BreadcrumbList` + `Organization` (0 أخطاء).
  - `grove-parts.html` → `BreadcrumbList` (3 مستويات) + `Organization`.
  - `knowledge.html` → `BreadcrumbList` + `Organization`.
  - `clark-engine-overhaul.html` (وزيها المقالات التانية) → `Article` + `BreadcrumbList` + `Organization`.
  - `index.html` → `Organization` + `LocalBusiness` (0 أخطاء).
- **[PageSpeed Insights](https://pagespeed.web.dev)** — الهدف: 90+ موبايل (المشروع جاهز: صور مضغوطة + lazy loading).
- **Search Console → Performance** بعد 7 أيام: شوف الكلمات اللي جابت ظهور، واطلب فهرسة الصفحات الجديدة.

---

## 7) خطة محتوى (شهرية — الكلمات الاستفسارية)

أول 6 مقالات مقترحة (كل واحدة بتستهدف كلمات حقيقية بيكتبها العملاء):

1. ✅ **"إزاي تعرف إن موتور الكلارك محتاج عمرة؟"** → كلمات: عمرة محرك كلارك — **جاهزة**: `clark-engine-overhaul.html`
2. ✅ **"أعطال الهيدروليك الشائعة في اللوادر وإزاي تكتشفها"** → كلمات: عطل هيدروليك لودر — **جاهزة**: `hydraulic-faults-loaders.html`
3. ✅ **"الفرق بين قطع الغيار الأصلية والتقليد"** → كلمات: قطع غيار أصلية — **جاهزة**: `genuine-vs-oem-parts.html`
4. ✅ **"جدول الصيانة الدورية للأوناش الشوكية كل 250/500/1000 ساعة"** → كلمات: صيانة أوناش شوكية — **جاهزة**: `forklift-maintenance-schedule.html`
5. ✅ **"إزاي تتأكد إن قطع غيار JCB اللي جايالك أصلية"** → كلمات: قطع غيار JCB — **جاهزة**: `jcb-genuine-parts-guide.html`
6. ✅ **"تكلفة صيانة المعدات الثقيلة في مصر 2026"** → كلمات: صيانة معدات ثقيلة مصر — **جاهزة**: `heavy-equipment-maintenance-cost-egypt.html`

> الـ 6 مقالات دلوقتي **كلهم جاهزين** ومتربطين بصفحات الخدمة وقطع الغيار ومع بعض (روابط داخلية). صفحة `knowledge.html` هي الهاب اللي بتجمعهم. أفكار القادم: مقالات موسمية (صيف = أعطال الحرارة)، أو دليل "أعطال شائعة حسب الماركة".

> بعد كل مقال: اربطه بصفحة خدمة مناسبة (روابط داخلية = أقوى إشارة داخلية).

---

## 8) قبل/بعد (Before/After Gallery)

- العملاء المصريين بيصدقوا الصور الفعلية: التقط صورة للمعدة عند الاستلام وصورة بعد الإصلاح.
- ضيفها في `service.html` أو صفحة المعرض (أقدر أعملها لك لما تجيب الصور الحقيقية).

---

## تذكير أخير

- **فعّل نماذج FormSubmit** من إيميلات `s.psales@global-fka.com` و `service@global-fka.com` — أول رسالة بتتبعت لكل إيميل فيها رابط التفعيل، من غير تفعيل النماذج مش بتوصل.
- الـ WhatsApp الحالي (01113190837) ليه علاقة بالموقع — اربطه كمان بـ Google Business Profile.
- لو حابب: أقدر أضيف **مقالات فعلية** على الموقع (صفحة "المعرفة") أو **صفحة قبل/بعد** — قوللي.