# EAS Build & App Store Submission Guide for 25 Nights of Us

This guide walks you through building your app with EAS Build and submitting it to the Apple App Store and Google Play Store.

## Prerequisites

Before you begin, ensure you have:
- An Expo account (create one at https://expo.dev)
- An Apple Developer Account ($99/year) for iOS
- A Google Play Developer Account ($25 one-time) for Android
- Node.js and pnpm installed locally

## Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

Or if using pnpm:

```bash
pnpm add -g eas-cli
```

## Step 2: Authenticate with Expo

```bash
eas login
```

Follow the prompts to log in with your Expo account credentials.

## Step 3: Link Your Project to Expo

```bash
eas project:create
```

This will create a new project on Expo and link it to your local project. You'll be asked to select a project name and slug.

## Step 4: Configure EAS Build

The `eas.json` file in your project root is already configured. Review and update it as needed:

```json
{
  "build": {
    "production": {
      "distribution": "store"
    }
  }
}
```

## Step 5: Build for iOS

### 5.1 Create an App Store Connect App

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Click "My Apps" → "New App"
3. Select "iOS"
4. Fill in the app details:
   - **Name:** 25 Nights of Us
   - **Bundle ID:** com.nightsofus.app
   - **SKU:** (any unique identifier)
   - **User Access:** Full Access

### 5.2 Build with EAS

```bash
eas build --platform ios --auto-submit
```

Or without auto-submit:

```bash
eas build --platform ios
```

This will:
- Build your app for iOS
- Create a signed .ipa file
- Upload it to TestFlight automatically (if auto-submit is enabled)

### 5.3 Monitor the Build

You can check the build status in your terminal or at https://expo.dev/builds

### 5.4 Submit to App Store

If you didn't use `--auto-submit`, you can submit manually:

```bash
eas submit --platform ios
```

You'll be prompted for:
- Apple ID email
- Apple ID password (or app-specific password)
- App Store Connect API key (recommended)

## Step 6: Build for Android

### 6.1 Create a Google Play App

1. Go to [Google Play Console](https://play.google.com/console)
2. Click "Create app"
3. Fill in the app details:
   - **Name:** 25 Nights of Us
   - **Default language:** English
   - **App or game:** App
   - **Free or paid:** Free

### 6.2 Build with EAS

```bash
eas build --platform android --auto-submit
```

Or without auto-submit:

```bash
eas build --platform android
```

This will:
- Build your app for Android
- Create a signed .aab (Android App Bundle) file
- Upload it to Google Play automatically (if auto-submit is enabled)

### 6.3 Monitor the Build

Check the build status in your terminal or at https://expo.dev/builds

### 6.4 Submit to Google Play

If you didn't use `--auto-submit`, you can submit manually:

```bash
eas submit --platform android
```

You'll be prompted for your Google Play service account credentials.

## Step 7: App Store Submission Details

### For iOS (App Store Connect)

1. **App Information**
   - Add app description from `PRIVACY_POLICY.md`
   - Add keywords: advent, couples, calendar, intimate, romance
   - Add support URL and privacy policy URL

2. **Pricing and Availability**
   - Set pricing (free or paid)
   - Select regions where the app is available

3. **App Preview and Screenshots**
   - Upload 2-5 screenshots showing key features
   - Add app preview video (optional but recommended)
   - Recommended sizes:
     - iPhone 6.7": 1284 x 2778 px
     - iPad Pro 12.9": 2048 x 2732 px

4. **Build**
   - Select your build from TestFlight
   - Add release notes

5. **Review Information**
   - Fill out app review information
   - Ensure compliance with App Store guidelines

6. **Submit for Review**
   - Click "Submit for Review"
   - Apple typically reviews within 24-48 hours

### For Android (Google Play Console)

1. **Store Listing**
   - Add app description
   - Add short description
   - Add graphics (icon, feature graphic, screenshots)
   - Add app preview video (optional)

2. **Content Rating**
   - Complete the content rating questionnaire
   - Google will assign a rating

3. **Pricing & Distribution**
   - Set pricing (free or paid)
   - Select target countries

4. **Release**
   - Create a release in "Testing" → "Internal testing"
   - Add testers and get feedback
   - Move to "Production" when ready

5. **Review**
   - Submit for review
   - Google typically reviews within 2-3 hours

## Step 8: Post-Launch

### Monitoring

- Monitor crash reports and user feedback
- Update the app regularly with bug fixes and new features
- Use analytics to understand user behavior

### Updates

To submit an update:

1. Increment the version number in `app.json`
2. Build and submit again using the same EAS commands
3. Follow the same review process

## Troubleshooting

### Build Fails

- Check that all dependencies are installed: `pnpm install`
- Ensure `app.json` is properly configured
- Check EAS build logs for specific errors

### Submission Fails

- Verify your Apple/Google credentials
- Ensure your app bundle ID matches your App Store Connect/Google Play app
- Check that all required fields are filled in

### App Rejected

- Review the rejection reason carefully
- Common reasons include:
  - Misleading description
  - Inappropriate content
  - Technical issues
  - Privacy policy violations
- Update your app accordingly and resubmit

## Additional Resources

- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [EAS Submit Documentation](https://docs.expo.dev/submit/introduction/)
- [App Store Connect Help](https://help.apple.com/app-store-connect)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)

## Support

For questions or issues, contact:
- **Expo Support:** https://forums.expo.dev
- **App Support:** support@25nightsofus.com

---

**Last Updated:** December 1, 2024
