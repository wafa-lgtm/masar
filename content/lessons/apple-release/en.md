---
title: Publish for iPhone and Mac
summary: What you need from Apple, and the steps to TestFlight and the App Store.
minutes: 9
---
:::warn You need a Mac
Apps for iPhone, iPad and Mac can only be built with **Xcode**, which runs on macOS only. No Mac? Rent one by the minute: GitHub Actions, Codemagic and others have Macs in the cloud. You can write and test everything else on Windows or Linux.
:::

## What does it cost?

| Goal | Need |
|---|---|
| Run on the simulator | A Mac with Xcode, free |
| Run on your own iPhone | Also an Apple Account, free. The app stops working after 7 days |
| TestFlight and App Store | The Apple Developer Program, US$99 a year |

## On your own iPhone

1. Connect the phone, and turn on **Developer Mode** under Settings → Privacy & Security.
2. Open `ios/Runner.xcworkspace` in Xcode (not the `.xcodeproj`).
3. Choose *Runner* → *Signing & Capabilities*, tick *Automatically manage signing*, and pick your team.
4. Give the **Bundle Identifier** a name of your own, such as `com.yourname.shop`.
5. `flutter run`. On the phone, trust your certificate under Settings → General → VPN & Device Management.

## Tell people why

An app that opens the camera without a reason **crashes at once**. Each permission needs a sentence in `ios/Runner/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>To scan the barcode of a book.</string>
```

Apple reads these sentences. “Needs camera” gets rejected.

## To the App Store

1. Register the Bundle ID at developer.apple.com and create the app in **App Store Connect**.
2. Put your icon in place, and raise `version:` in `pubspec.yaml`.
3. Build on the Mac:

```bash
flutter build ipa
```

4. Drag the file from `build/ios/ipa/` into Apple’s app **Transporter**. Uploads need Xcode 26 or newer.
5. After some minutes it shows up in **TestFlight**. Up to 100 people of your team can test it right away, and others after a short review.
6. Fill in texts, screenshots, and the privacy questions, then submit. A person at Apple looks at it.

## Why apps get rejected

- It crashes, or contains empty pages and “coming soon”.
- It needs a login, and you gave the reviewer no test account.
- People can create an account, but not delete it inside the app.
- It offers digital goods without Apple’s own payment, where that is required.
- It is only a website in a frame.

## Mac

```bash
flutter build macos
```

Through the Mac App Store the way is the same. Outside it, sign the app with a *Developer ID* and have it **notarised** by Apple. Otherwise macOS warns people not to open it. A Mac app that uses the network also needs the entitlement `com.apple.security.network.client` in both files under `macos/Runner/`.
