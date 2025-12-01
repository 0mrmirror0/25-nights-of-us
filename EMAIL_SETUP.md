# Email Notification System Setup Guide

This guide explains how to set up and configure the email notification system for 25 Nights of Us.

## Overview

The email notification system allows couples to receive daily reminder emails with their spicy task for the evening. Both partners receive the same email at their chosen time in their timezone.

## Features

- **Dual Email Addresses** — Both partners receive emails
- **Timezone Support** — Emails sent at the correct time in each couple's timezone
- **Resend Integration** — Uses Resend for reliable email delivery (100 emails/day free tier)
- **Beautiful Email Templates** — Luxury minimalist design matching the app aesthetic
- **Scheduled Delivery** — Automatic daily reminders starting December 1st

## Setup Instructions

### 1. Create a Resend Account

1. Go to [Resend.com](https://resend.com)
2. Sign up for a free account
3. Verify your email address
4. Go to the API Keys section and copy your API key

### 2. Set Environment Variable

Add your Resend API key to your environment:

**For Local Development:**
Create a `.env.local` file in the project root:

```bash
RESEND_API_KEY=your_resend_api_key_here
```

**For Production (EAS Build):**
Add the environment variable in your EAS build configuration or deployment platform:

```bash
RESEND_API_KEY=your_resend_api_key_here
```

### 3. Configure Email Domain

By default, emails are sent from `noreply@25nightsofus.com`. To use this domain:

1. In Resend dashboard, go to Domains
2. Add your domain `25nightsofus.com`
3. Follow the DNS verification steps
4. Once verified, emails will be sent from your domain

**Alternative:** Use Resend's default domain (`onboarding@resend.dev`) for testing without domain setup.

### 4. Test the System

#### Test Locally

1. Start the development server:
```bash
pnpm dev
```

2. Navigate to the app and click "Get Daily Reminders"

3. Fill in the form with test email addresses:
   - Email 1: your-email@gmail.com
   - Email 2: partner-email@gmail.com
   - Time: 20:00 (8 PM)
   - Timezone: Your timezone

4. Submit the form

5. You should receive a confirmation email within seconds

#### Test Email Sending

The email scheduler runs every minute and checks if it's time to send emails. To test:

1. Set the notification time to 1 minute from now
2. Wait for the scheduler to run
3. You should receive the daily reminder email

### 5. Deploy to Production

#### Using EAS Build

1. Add the `RESEND_API_KEY` environment variable to your EAS build:

```bash
eas secret:create --scope project --name RESEND_API_KEY
```

2. Enter your Resend API key when prompted

3. Build and submit your app:

```bash
eas build --platform ios
eas build --platform android
```

#### Using Other Hosting

If deploying to Heroku, AWS, or other platforms:

1. Set the `RESEND_API_KEY` environment variable in your platform's settings
2. Deploy your app
3. The email system will automatically start working

## How It Works

### Email Signup Flow

1. User clicks "Get Daily Reminders" button
2. User enters both email addresses, timezone, and preferred time
3. Subscription is stored in the backend
4. Confirmation email is sent to both addresses
5. Scheduler begins sending daily reminders at the chosen time

### Daily Email Schedule

- **Scheduler Runs:** Every minute (checks all active subscriptions)
- **Email Sent:** When current time matches subscription's notification time in their timezone
- **Content:** Day number, title, description, and link to app
- **Recipients:** Both email addresses in the subscription

### Timezone Handling

The system uses IANA timezone identifiers (e.g., `America/New_York`, `Europe/London`) to ensure emails are sent at the correct local time for each couple, regardless of server timezone.

## Troubleshooting

### Emails Not Sending

**Check 1: Resend API Key**
- Verify the API key is correct in your environment
- Ensure it's set in the right environment (local vs production)

**Check 2: Email Format**
- Verify both email addresses are valid
- Check that emails aren't being filtered to spam

**Check 3: Scheduler**
- Verify the backend server is running
- Check server logs for scheduler errors
- Ensure the time matches the notification time in the user's timezone

**Check 4: Resend Account**
- Verify you haven't exceeded the free tier limit (100 emails/day)
- Check Resend dashboard for any delivery failures

### Emails Going to Spam

1. Add `noreply@25nightsofus.com` to contacts
2. Verify your domain in Resend (see Configuration section)
3. Set up SPF and DKIM records for your domain

### Wrong Timezone

1. Verify the timezone value is a valid IANA timezone
2. Check that the user's local timezone is correctly selected
3. Test with a timezone close to the server time first

## Email Template Customization

To customize the email template, edit the `sendDailyReminder` function in `server/email.ts`:

```typescript
const emailHtml = `
  <!-- Your custom HTML here -->
`;
```

The template currently includes:
- App branding (logo, title)
- Day number
- Suggestion title and description
- Link to open the app
- Days remaining counter

## API Reference

### Subscribe to Emails

**Endpoint:** `POST /api/subscribe-emails`

**Request Body:**
```json
{
  "email1": "partner1@example.com",
  "email2": "partner2@example.com",
  "notificationTime": "20:00",
  "timezone": "America/New_York"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed to email notifications",
  "subscriptionId": "sub_1234567890_abcdefg"
}
```

## Pricing

- **Resend Free Tier:** 100 emails/day
- **Resend Pro:** $20/month for unlimited emails
- **Recommendation:** Free tier is sufficient for most use cases

## Support

For issues with:
- **Resend:** Visit [Resend Support](https://resend.com/support)
- **App:** Contact support@25nightsofus.com

---

**Last Updated:** December 1, 2024
