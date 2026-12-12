# دليل نشر «اعرف ربك الأعلى» على Microsoft Store

نفس المسار الذي نجح مع «بناء القيم والأخلاق العالية». اضغط **Save** في كل قسم قبل الانتقال. استعمل حسابك **الشخصي** لا حساب JPRC، وأبقِ تبويب Chrome واحداً.

## 1. المستودع على GitHub
1. github.com ← **New repository** ← الاسم: `know-your-lord-app` ← **Public** ← لا تضف README ← **Create repository**.
2. في صفحة المستودع الفارغ اضغط **uploading an existing file**.
3. فك ضغط `know-your-lord-app-repo.zip` على جهازك، وافتح المجلد، وحدد **كل محتواه** (Ctrl+A، بما فيه مجلد `.github`)، واسحبه إلى صفحة الرفع.
4. انتظر اكتمال الرفع ← **Commit changes**.
5. تأكد أن المجلد `.github/workflows` ظهر في المستودع. إن لم يظهر: **Add file ← Create new file**، واكتب الاسم `.github/workflows/windows-store.yml`، والصق محتوى الملف نفسه، ثم Commit.

## 2. سياسة الخصوصية (GitHub Pages)
Settings ← Pages ← Source: **Deploy from a branch** ← Branch: **main** و **/ (root)** ← Save.
بعد دقيقتين افتح في تبويب جديد:
`https://ahmadbinkhader-ship-it.github.io/know-your-lord-app/privacy.html`

## 3. حجز الاسم في Partner Center
partner.microsoft.com/en-us/dashboard ← **Apps and games** ← **New product** ← **MSIX or PWA app** ← اكتب `اعرف ربك الأعلى` ← **Check availability** ← **Reserve product name**.
ثم **Product management ← Product identity** وانسخ بالفأرة:
- Package/Identity/Name
- Package/Identity/Publisher
- Package/Properties/PublisherDisplayName (إن لم يكن `Abo Khader` أخبرني لأعدّله في `desktop/package.json`)

## 4. بناء الحزمة
المستودع ← **Actions** ← **Build Windows Store package** ← **Run workflow**:
- identity_name = Package/Identity/Name
- publisher = Package/Identity/Publisher
- version = 1.0.0

بعد العلامة الخضراء نزّل Artifact باسم **know-your-lord-app-windows** وفك ضغطه. المطلوب ملف **KnowYourLord-1.0.0.appx** (الأيقونة الصفراء). ملف .exe للتثبيت خارج المتجر فقط.

## 5. أقسام الإرسال الستة
| القسم | ماذا تفعل |
|---|---|
| Pricing and availability | All worldwide markets، Public audience، Currency: USD - United States ثم Retail price: **Free** |
| Properties | Category: Books + reference. سؤال الخصوصية: **Yes** والصق رابط privacy.html |
| Age ratings | IARC: All Other App Types، كل أسئلة المحتوى No، «educational» = **Yes**. تقرأ الشروط وتؤشر المربع بنفسك |
| Packages | ارفع ملف .appx وانتظر Validated. تحذير runFullTrust متوقع |
| Store listings | العربية ثم الإنجليزية: النصوص من `store/listing-texts.md`، اللقطات الست، الشعار `logo-300x300.png` |
| Submission options | Publish as soon as it passes certification. الصق نص تبرير runFullTrust من `store/listing-texts.md` |

## 6. الإرسال
عندما تصبح الأقسام الستة **Complete** اضغط أنت **Submit for certification**. المراجعة من ساعات إلى 3 أيام عمل.
إن رُفض: افتح Certification report وأرسل لي نصه.

## سجل هذا التطبيق
- Product ID: يبدأ بـ 9NSWXBRBKD8 (MSIX or PWA app)
- Package/Identity/Name: AboKhader.124347E32E7F5
- Package/Identity/Publisher: CN=6F7DEFF2-4122-4064-9EA1-202916C5918B
- PublisherDisplayName: Abo Khader
- Package family name: AboKhader.124347E32E7F5_1mb65y18v25qj
- البناء يبدأ تلقائياً عند أي تعديل على ملفات التطبيق في الفرع main. للتحديث: ارفع رقم "version" في desktop/package.json (1.0.1، 1.0.2…).
