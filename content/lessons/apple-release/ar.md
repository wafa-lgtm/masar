---
title: النشر لأجهزة iPhone وMac
summary: ما تحتاجه من Apple والخطوات إلى TestFlight وApp Store.
minutes: 9
---
:::warn تحتاج إلى Mac
لا يمكن بناء تطبيقات iPhone وiPad وMac إلا بواسطة **Xcode** الذي يعمل على macOS فقط. ليس لديك Mac؟ استأجر واحدًا بالدقيقة: لدى GitHub Actions وCodemagic وغيرهما أجهزة Mac في السحابة. ويمكنك كتابة واختبار كل شيء آخر على Windows أو Linux.
:::

## كم يكلف؟

| الهدف | ما تحتاجه |
|---|---|
| التشغيل على المحاكي | جهاز Mac فيه Xcode، مجانًا |
| التشغيل على جهاز iPhone الخاص بك | وحساب Apple أيضًا، مجانًا. ويتوقف التطبيق بعد 7 أيام |
| ‏TestFlight وApp Store | ‏Apple Developer Program بسعر 99 دولارًا في السنة |

## على جهاز iPhone الخاص بك

1. صِل الهاتف وفعّل **Developer Mode** من Settings ثم Privacy & Security.
2. افتح `ios/Runner.xcworkspace` في Xcode (وليس `.xcodeproj`).
3. اختر *Runner* ثم *Signing & Capabilities*، وفعّل *Automatically manage signing*، واختر فريقك.
4. أعطِ **Bundle Identifier** اسمًا خاصًا بك مثل `com.yourname.shop`.
5. نفّذ `flutter run`. ثم ثق بشهادتك على الهاتف من Settings ثم General ثم VPN & Device Management.

## أخبر الناس بالسبب

التطبيق الذي يفتح الكاميرا دون ذكر السبب **يتعطل فورًا**. يحتاج كل إذن إلى جملة في `ios/Runner/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>To scan the barcode of a book.</string>
```

تقرأ Apple هذه الجمل، وعبارة مثل «Needs camera» تُرفض.

## إلى App Store

1. سجّل Bundle ID في developer.apple.com وأنشئ التطبيق في **App Store Connect**.
2. ضع أيقونتك وارفع `version:` في `pubspec.yaml`.
3. ابنِ على جهاز Mac:

```bash
flutter build ipa
```

4. اسحب الملف من `build/ios/ipa/` إلى تطبيق Apple المسمى **Transporter**. يحتاج الرفع إلى Xcode 26 أو أحدث.
5. يظهر بعد دقائق في **TestFlight**. يستطيع حتى 100 شخص من فريقك تجربته فورًا، والآخرون بعد مراجعة قصيرة.
6. املأ النصوص ولقطات الشاشة وأسئلة الخصوصية ثم أرسله. وسيفحصه شخص في Apple.

## لماذا تُرفض التطبيقات

- يتعطل، أو فيه صفحات فارغة وعبارة «قريبًا».
- يحتاج إلى تسجيل دخول ولم تعطِ المراجع حسابًا للتجربة.
- يستطيع الناس إنشاء حساب ولا يستطيعون حذفه من داخل التطبيق.
- يعرض منتجات رقمية دون نظام دفع Apple حيث يكون ذلك مطلوبًا.
- هو مجرد موقع ويب داخل إطار.

## ‏Mac

```bash
flutter build macos
```

الطريق عبر Mac App Store هو نفسه. أما خارجه فوقّع التطبيق بشهادة *Developer ID* ودع Apple **توثّقه** (notarise)، وإلا حذّر macOS الناس من فتحه. ويحتاج تطبيق Mac الذي يستخدم الشبكة أيضًا إلى الصلاحية `com.apple.security.network.client` في الملفين الموجودين تحت `macos/Runner/`.
