# 25 Nights of Us — App Store Submission Guide

## Overview

Your app is now configured and ready for iOS and Android app store submission. This document provides a quick overview of what's been set up and what you need to do next.

## What's Been Configured

✅ **Capacitor Integration** — Your React web app is now wrapped as a native iOS/Android app
✅ **App Metadata** — App name, description, and bundle ID configured
✅ **App Icon** — Your custom icon is integrated for both platforms
✅ **EAS Build Configuration** — Ready to build and submit to app stores
✅ **Legal Documents** — Privacy Policy and Terms of Service included
✅ **Build Guide** — Complete step-by-step submission instructions

## File Structure

```
spicy-advent-calendar/
├── app.json                    # Expo/EAS app configuration
├── eas.json                    # EAS Build settings
├── capacitor.config.ts         # Capacitor configuration
├── ios/                        # iOS native project
├── android/                    # Android native project
├── PRIVACY_POLICY.md           # Privacy Policy (required for app stores)
├── TERMS_OF_SERVICE.md         # Terms of Service
├── EAS_BUILD_GUIDE.md          # Detailed submission guide
└── client/public/images/
    ├── app-icon.png            # App icon
    ├── hero-bg.png             # Hero background
    └── calendar-accent.png     # Calendar accent image
```

## Quick Start for App Store Submission

### 1. Install EAS CLI

```bash
npm install -g eas-cli
eas login
```

### 2. Create Expo Project Link

```bash
eas project:create
```

### 3. Build for iOS

```bash
eas build --platform ios
```

### 4. Build for Android

```bash
eas build --platform android
```

### 5. Submit to App Stores

```bash
eas submit --platform ios
eas submit --platform android
```

For detailed instructions, see **EAS_BUILD_GUIDE.md**

## App Store Information

### App Name
**25 Nights of Us: Advent Calendar for Couples that Spark Something More**

### Bundle ID
**com.nightsofus.app**

### Description
25 Nights of Us is a couples' advent experience designed to turn December into a slow-burn journey of connection, anticipation, and intimate energy. Each night reveals a guided moment—a scenario crafted to pull you closer, spark chemistry, and help you rediscover the thrill of wanting each other.

This is not another "couples game." This is daily momentum. Curiosity. Tension. Play. You open a prompt… and the evening shifts.

Inside you'll find:
- 25 handcrafted nightly scenarios that build desire without being explicit
- Connection-driven micro-missions that naturally lead to closeness
- A guided rhythm that moves from gentle to daring
- A shared ritual that makes the end of each day feel different
- A premium, elegant experience designed for real-world couples

Perfect for long-term partners who want a spark, new couples exploring their energy, or anyone who wants the holidays to feel charged with something more.

Give yourselves something to look forward to every night. Start the advent that brings you together.

### Keywords
- Advent calendar
- Couples
- Intimate
- Romance
- December
- Connection
- Relationship

## Required Before Submission

### Apple App Store
- [ ] Apple Developer Account ($99/year)
- [ ] App Store Connect app created
- [ ] App icon (1024x1024 px) — ✅ Already configured
- [ ] Screenshots (2-5 per device type)
- [ ] App preview video (optional but recommended)
- [ ] Privacy Policy URL
- [ ] Support URL
- [ ] App Review Information filled out

### Google Play Store
- [ ] Google Play Developer Account ($25 one-time)
- [ ] Google Play app created
- [ ] App icon (512x512 px) — ✅ Already configured
- [ ] Feature graphic (1024x500 px)
- [ ] Screenshots (2-8 per device type)
- [ ] App preview video (optional but recommended)
- [ ] Privacy Policy URL
- [ ] Content rating questionnaire completed

## Screenshots Recommendations

### Key Screens to Capture
1. **Hero Section** — Show the beautiful advent calendar title and hero image
2. **Calendar Grid** — Display the 25-day calendar with day 1 unlocked
3. **Suggestion Modal** — Show an example suggestion in the elegant modal
4. **Mobile Responsive** — Demonstrate the app works beautifully on mobile

### Screenshot Sizes
- **iOS iPhone 6.7":** 1284 x 2778 px
- **iOS iPad Pro 12.9":** 2048 x 2732 px
- **Android:** 1080 x 1920 px (or 1440 x 2560 px for high-res)

## Privacy & Legal

- **Privacy Policy:** See `PRIVACY_POLICY.md` (customize with your contact info)
- **Terms of Service:** See `TERMS_OF_SERVICE.md` (customize with your jurisdiction)

Both documents must be hosted on a website and linked in the app store listings.

## Building Locally (Optional)

If you prefer to build locally instead of using EAS:

### iOS (Xcode)
```bash
cd ios
pod install
open App.xcworkspace
# Build in Xcode
```

### Android (Android Studio)
```bash
cd android
# Open in Android Studio
# Build and sign APK/AAB
```

## Troubleshooting

### Common Issues

**Build fails with "index.html not found"**
- Ensure `capacitor.config.ts` has `webDir: 'dist/public'`
- Run `pnpm build` before building with EAS

**App icon not showing**
- Verify icon is at `client/public/images/app-icon.png`
- Icon should be 1024x1024 px PNG
- Run `pnpm build` to regenerate assets

**App rejected from store**
- Review rejection reason carefully
- Check Privacy Policy is linked correctly
- Ensure app description matches functionality
- Test app thoroughly before resubmitting

## Support & Resources

- **EAS Documentation:** https://docs.expo.dev/build/introduction/
- **Capacitor Documentation:** https://capacitorjs.com/docs
- **App Store Connect:** https://appstoreconnect.apple.com
- **Google Play Console:** https://play.google.com/console

## Next Steps

1. Read **EAS_BUILD_GUIDE.md** for detailed submission steps
2. Create Apple Developer and Google Play Developer accounts
3. Prepare screenshots and app preview videos
4. Host Privacy Policy and Terms of Service on a website
5. Follow the build and submission guide to deploy your app

---

**App Version:** 1.0.0
**Last Updated:** December 1, 2024
**Status:** Ready for App Store Submission ✅
