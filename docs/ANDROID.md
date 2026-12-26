# Marrow on Android

`Marrow-android.apk` is on the [latest release](https://github.com/De-Pattern/Marrow/releases/latest). Android 8 or later. It is not on Google Play.

1. Download it on the phone and open it.
2. The phone asks whether your browser or file app may install apps: allow it, go back, press **Install**.
3. If Play Protect asks, choose **Install anyway**.

A newer version goes over the old one and what you kept stays. The app cannot reach the network. It asks for the microphone only when you press *mic*. What you save, export or record is put in Downloads, in the folder Marrow.

Two taps are a double click. A finger held still is a right click. Two fingers move closer.

It can also be used in a browser: https://de-pattern.github.io/Marrow/

It is driven on an emulator at GitHub before each release (`tools/android-test.mjs`). An emulator says nothing of how fast a real phone is. If the sound breaks up, lower *notes at once*.

**Signing:** `tools/android-sign.mjs`. The key is on its owner's machine and nowhere else. A tag builds the app and leaves it unsigned on the pre-release `android-unsigned`; the signature alone is pushed as `android/signed/<version>.bin`, and the workflow puts it in, checks it, starts it and adds it to the release.
