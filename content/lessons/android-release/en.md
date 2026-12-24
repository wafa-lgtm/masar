---
title: Publish for Android
summary: Name, icon, signature, and the way into Google Play.
minutes: 12
---
## 1. Who is the app?

- **Name**: `android:label` in `android/app/src/main/AndroidManifest.xml`.
- **Application ID**, such as `com.yourname.shop`, in `android/app/build.gradle.kts`. It can **never** change after the first release. The `com.example…` that Flutter puts in is not accepted by Google Play.
- **Icon**: the package `flutter_launcher_icons` makes all sizes from one picture.
- **Permissions**: does your app use the network? Then the main manifest needs `<uses-permission android:name="android.permission.INTERNET"/>`.

## 2. The version

```yaml
version: 1.4.2+17
```

`1.4.2` is what people see. `17` is for the store, and must go up with **every** upload.

@exercise version

## 3. Sign it

The signature proves that updates come from you. Create a key once:

```bash
keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -storetype JKS -keysize 2048 -validity 10000 -alias upload
```

Write down where it is, in `android/key.properties`:

```properties
storePassword=…
keyPassword=…
keyAlias=upload
storeFile=/home/you/upload-keystore.jks
```

Then let `android/app/build.gradle.kts` read it:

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

:::warn Never commit the key
Neither `key.properties` nor the `.jks` file belongs in Git. Keep a copy in a safe place, with the password.
:::

## 4. Build

| Command | Result | For |
|---|---|---|
| `flutter build appbundle` | `.aab` | Google Play, which makes small packages for each phone from it |
| `flutter build apk --split-per-abi` | `.apk` files | Installing directly |

Try the release on your own phone before anyone else gets it:

```bash
flutter run --release
```

## 5. Into the store

1. Open an account in the **Play Console**. It costs US$25, once.
2. Create the app, and fill in the store page: texts, screenshots, privacy policy, what data you collect.
3. Upload the `.aab` to **Internal testing**. It reaches your testers within minutes.
4. New personal accounts need a **closed test** first: at least 12 testers, for 14 days without a gap. Then you can ask for production access.
5. Release to a small share, for example 10%, watch the crashes, then go to 100%.

New apps must target Android 16 (API 36). Current Flutter versions do that by themselves.

:::note Outside the store
You may also share an `.apk` yourself. Google is introducing **developer verification** for this: it began in autumn 2026 in Brazil, Indonesia, Singapore and Thailand, and is planned worldwide for 2027. Unregistered apps then need extra steps to install.
:::
