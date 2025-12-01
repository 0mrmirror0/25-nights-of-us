# Deploying 25 Nights of Us to Vercel

This guide explains how to deploy your app to Vercel with serverless email functions.

## What is Vercel?

Vercel is a platform for deploying web applications with built-in support for serverless functions. It's perfect for our use case because:
- Free tier includes 100 serverless function invocations per day
- Automatic HTTPS and CDN
- Easy environment variable management
- Seamless GitHub integration

## Prerequisites

1. A GitHub account (to connect your repository)
2. A Vercel account (free at https://vercel.com)
3. Your Resend API key

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `25-nights-of-us`)
3. Clone it locally and push your code:

```bash
git clone https://github.com/YOUR_USERNAME/25-nights-of-us.git
cd 25-nights-of-us
# Copy your project files here
git add .
git commit -m "Initial commit"
git push origin main
```

## Step 2: Connect to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Select "Import Git Repository"
4. Find and select your `25-nights-of-us` repository
5. Click "Import"

## Step 3: Configure Environment Variables

1. In the Vercel dashboard, go to your project
2. Click "Settings" → "Environment Variables"
3. Add the following variables:

| Name | Value |
|------|-------|
| `RESEND_API_KEY` | Your Resend API key |

4. Click "Save"

## Step 4: Deploy

1. Click "Deploy"
2. Wait for the deployment to complete (usually 1-2 minutes)
3. You'll get a URL like `https://25-nights-of-us.vercel.app`

## Step 5: Update Your Domain (Optional)

To use a custom domain like `25nightsofus.com`:

1. In Vercel dashboard, go to "Settings" → "Domains"
2. Add your custom domain
3. Follow the DNS configuration instructions
4. Update the API URL in `client/src/components/EmailSubscription.tsx` to use your domain

## Step 6: Test the Deployment

1. Visit your deployed URL
2. Click "Get Daily Reminders"
3. Enter test email addresses
4. You should receive a confirmation email within seconds

## Troubleshooting

### Emails not sending after deployment

**Check 1: Resend API Key**
- Verify the API key is correctly set in Vercel environment variables
- Go to Settings → Environment Variables and confirm it's there

**Check 2: Function Logs**
- In Vercel dashboard, go to "Functions" tab
- Click on `api/subscribe` function
- Check the logs for error messages

**Check 3: CORS Issues**
- The function includes CORS headers, but verify they're working
- Check browser console for CORS errors

### Domain not working

- Wait 24-48 hours for DNS propagation
- Verify DNS records are correctly configured in your domain registrar
- Check Vercel's domain settings for the correct DNS values

## Monitoring

### View Function Logs

1. Go to your Vercel project dashboard
2. Click "Functions" tab
3. Select the `api/subscribe` function
4. View real-time logs of function invocations

### Check Email Delivery

1. Go to your Resend dashboard
2. View email delivery status
3. Check for any bounced or failed emails

## Scaling

### Free Tier Limits

- 100 serverless function invocations per day
- This is sufficient for ~3-4 couples subscribing daily

### Upgrade to Pro

If you need more:
1. Go to Vercel dashboard → Settings → Billing
2. Click "Upgrade to Pro" ($20/month)
3. Unlimited function invocations

## Important Notes

### Email Storage

Currently, subscriptions are stored in memory and will be lost when the function restarts. For production, you should:

1. **Use a Database** (recommended):
   - Supabase (PostgreSQL, free tier available)
   - MongoDB Atlas (free tier available)
   - Firebase Firestore

2. **Update the Function**:
   - Modify `api/subscribe.ts` to save subscriptions to your database
   - Add a scheduled function to send daily emails

### Scheduled Email Sending

Currently, emails are only sent when users subscribe (confirmation emails). To send daily reminder emails:

1. Use Vercel Cron Functions (Pro plan required)
2. Or use an external service like:
   - Zapier
   - IFTTT
   - AWS EventBridge

## Next Steps

1. **Deploy to Vercel** using the steps above
2. **Test thoroughly** with real email addresses
3. **Set up a database** for production use
4. **Configure scheduled emails** for daily reminders
5. **Monitor function logs** for any errors

## Support

- **Vercel Docs:** https://vercel.com/docs
- **Resend Docs:** https://resend.com/docs
- **GitHub Issues:** Create an issue in your repository

---

**Last Updated:** December 1, 2024
