# InternHub — المشروع كامل (Front-end + Back-end)

## التشغيل (خطوتين)

1) مرة واحدة بس: تنصيب المكتبات

    npm install

2) كل مرة:

    npm start

وبعدها افتحي المتصفح على:

    http://localhost:3000

> مهم: المشروع بيتفتح من السيرفر (http://localhost:3000) مش بالدبل كليك على الملفات،
> عشان الـ API يشتغل. لو فتحتيه من file:// هيشتغل شكل الصفحات بس من غير تسجيل دخول.

## حسابات جاهزة (الباسورد 123456)

| الحساب | الإيميل |
|---|---|
| طالب | student@internhub.com |
| شركة | company@internhub.com |
| أدمن | admin@internhub.com |

## الملفات المهمة

| الملف | بيعمل إيه |
|---|---|
| `server.js` | السيرفر + كل الـ API |
| `db.js` | الداتابيز (SQLite) والبيانات الأولية من `data.js` |
| `data/internhub.db` | ملف الداتابيز نفسه (بيتعمل لوحده أول تشغيل) |
| `api.js` | الواجهة بتقرا وتكتب من الـ API |
| `auth.js` | تسجيل الدخول والإنشاء والصلاحيات (على السيرفر) |
| `ui.js` | التقديم على التدريبات والتوست |
| `saved.js` | حفظ التدريبات |

## الـ API

- `POST /api/auth/register` — إنشاء حساب
- `POST /api/auth/login` — تسجيل دخول (بيرجع token)
- `POST /api/auth/reset` — تغيير باسورد
- `GET /api/me` / `PUT /api/me` — بيانات الحساب
- `GET /api/jobs` / `GET /api/companies` — التدريبات والشركات
- `GET /api/applications/mine` — تقديمات الطالب
- `GET /api/applications` — التقديمات (أدمن/شركة)
- `POST /api/applications` — تقديم جديد
- `PATCH /api/applications/:id` — تغيير حالة التقديم
- `GET /api/saved` / `POST /api/saved` / `DELETE /api/saved/:key` — المحفوظات
- `GET /api/users` / `PATCH /api/users/:id` — إدارة المستخدمين (أدمن)
- `GET /api/notifications` — الإشعارات
- `POST /api/store` / `GET /api/store/:key` — تخزين باقي بيانات الواجهة
- `GET /api/bootstrap` — كل بيانات المستخدم في نداء واحد

## الجداول

`users` — `profiles` — `companies` — `jobs` — `applications` — `saved` — `notifications` — `store`

## إعادة بناء الداتابيز من الأول

    npm run seed

(بيمسح البيانات ويرجع يحط البيانات الأولية من `data.js`)

## ملاحظات

- محتاجة Node.js 22 أو أحدث (النسخة اللي على nodejs.org بتشتغل تمام).
- كلمة سر الـ JWT في `server.js` (`SECRET`) للتطوير بس، في المشروع الحقيقي تتحط في متغير بيئة.
- أرقام الداشبورد الإداري والرسوم البيانية لسه بيانات عرض (demo)؛ الجداول والتقديمات والمستخدمين كلهم من الداتابيز.
