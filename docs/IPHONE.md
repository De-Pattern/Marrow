# Marrow on an iPhone or iPad

**In the browser:** open https://de-pattern.github.io/Marrow/ in Safari. Share, then *Add to Home Screen*, gives it an icon and the whole screen. This is the easy way, and it does not run out after seven days.

**As an app:** `Marrow-ios-unsigned.ipa` is on the [latest release](https://github.com/De-Pattern/Marrow/releases/latest). Apple lets nothing be installed that is not signed for your own phone, so the program that installs it signs it with your Apple ID.

1. On the computer: [Sideloadly](https://sideloadly.io/) (on Windows it also wants iTunes and iCloud from Apple's site, not from the Microsoft Store).
2. Plug the phone in and trust the computer.
3. Drag the `.ipa` onto Sideloadly, choose the phone, give your Apple ID, press Start.
4. On the phone: Settings, General, VPN & Device Management, your Apple ID, Trust.
5. On iOS 16 or later: Settings, Privacy & Security, Developer Mode, on. The switch appears only after such an app has been installed.

With a free Apple ID it stops opening after seven days; press Start in Sideloadly again and what you kept stays. It needs iOS 15.4 or later.

## Fingers

Two taps are a double click: add a part, type a value. A finger held still is a right click. Two fingers move closer. Save, export, record and the rest are under the three dots. Files are offered to be sent on and are also in the Files app, under Marrow.

## What has been tried

On every version, GitHub's machines start the app on a simulated iPhone and run the page in the engine iPhones use (`tools/phone.mjs`). Neither says how fast a real phone is. If the sound breaks up, lower *notes at once*.
