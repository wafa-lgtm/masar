---
title: النشر لنظام Android
summary: الاسم والأيقونة والتوقيع والطريق إلى Google Play.
minutes: 12
---
## 1. ما هوية التطبيق؟

- **الاسم**: ‏`android:label` في `android/app/src/main/AndroidManifest.xml`.
- **معرّف التطبيق** مثل `com.yourname.shop` في `android/app/build.gradle.kts`. **لا يمكن** تغييره أبدًا بعد أول إصدار. ولا يقبل Google Play القيمة `com.example…` التي يضعها Flutter.
- **الأيقونة**: تصنع حزمة `flutter_launcher_icons` كل الأحجام من صورة واحدة.
- **الأذونات**: هل يستخدم تطبيقك الشبكة؟ إذن يحتاج الملف الرئيسي إلى `<uses-permission android:name="android.permission.INTERNET"/>`.

## 2. الإصدار

```yaml
version: 1.4.2+17
```

‏`1.4.2` هو ما يراه الناس. و`17` للمتجر ويجب أن يزيد مع **كل** رفع.

@exercise version

## 3. وقّعه

يثبت التوقيع أن التحديثات منك أنت. أنشئ مفتاحًا مرة واحدة:

```bash
keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -storetype JKS -keysize 2048 -validity 10000 -alias upload
```

اكتب مكانه في `android/key.properties`:

```properties
storePassword=…
keyPassword=…
keyAlias=upload
storeFile=/home/you/upload-keystore.jks
```

ثم دع `android/app/build.gradle.kts` يقرؤه:

```kotlin
import java.util.Properties
import java.io.FileInputStream

val keystoreProperties = Properties()
val keystorePropertiesFile = rootProject.file("key.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(FileInputStream(keystorePropertiesFile))
}

android {
    signingConfigs {
        create("release") {
            keyAlias = keystoreProperties["keyAlias"] as String?
            keyPassword = keystoreProperties["keyPassword"] as String?
            storeFile = keystoreProperties["storeFile"]?.let { file(it) }
            storePassword = keystoreProperties["storePassword"] as String?
        }
    }
    buildTypes {
        release { signingConfig = signingConfigs.getByName("release") }
    }
}
```

:::warn لا ترفع المفتاح أبدًا
لا مكان في Git لملف `key.properties` ولا لملف `.jks`. احتفظ بنسخة في مكان آمن مع كلمة المرور.
:::

## 4. البناء

| الأمر | النتيجة | لأي غرض |
|---|---|---|
| `flutter build appbundle` | `.aab` | ‏Google Play الذي يصنع منه حزمًا صغيرة لكل هاتف |
| `flutter build apk --split-per-abi` | ملفات `.apk` | التثبيت المباشر |

جرّب نسخة الإصدار على هاتفك قبل أن يحصل عليها أي شخص آخر:

```bash
flutter run --release
```

## 5. إلى المتجر

1. افتح حسابًا في **Play Console**. يكلف 25 دولارًا مرة واحدة.
2. أنشئ التطبيق واملأ صفحة المتجر: النصوص ولقطات الشاشة وسياسة الخصوصية والبيانات التي تجمعها.
3. ارفع ملف `.aab` إلى **Internal testing** فيصل إلى المختبرين خلال دقائق.
4. تحتاج الحسابات الشخصية الجديدة أولًا إلى **اختبار مغلق**: ‏12 مختبرًا على الأقل لمدة 14 يومًا دون انقطاع. بعدها تستطيع طلب الوصول إلى الإنتاج.
5. أصدر لنسبة صغيرة مثل 10%، وراقب الأعطال، ثم انتقل إلى 100%.

يجب أن تستهدف التطبيقات الجديدة Android 16 (API 36). وتفعل إصدارات Flutter الحالية ذلك تلقائيًا.

:::note خارج المتجر
يمكنك أيضًا مشاركة ملف `.apk` بنفسك. وتُدخل Google لهذا **التحقق من المطورين**: بدأ في خريف 2026 في البرازيل وإندونيسيا وسنغافورة وتايلاند، ومن المخطط تعميمه في العالم عام 2027. وتحتاج التطبيقات غير المسجلة عندها إلى خطوات إضافية للتثبيت.
:::
