# Google OAuth Setup Guide

This guide walks you through setting up Google OAuth for your Recipe Sharing Platform.

## Prerequisites
- A Google Cloud Platform account
- Access to your Supabase project dashboard

## Step 1: Create OAuth Credentials in Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project or create a new one
3. Navigate to **APIs & Services** → **OAuth consent screen**

### Configure OAuth Consent Screen
- **User Type**: External (or Internal if using Google Workspace)
- **App name**: Recipe Sharing Platform (or your preferred name)
- **User support email**: Your email
- **Developer contact**: Your email
- **Scopes**: Add these scopes:
  - `openid`
  - `email`
  - `profile`
- **Test users**: Add your own email (if app is in testing mode)
- Save and continue

### Create OAuth Client ID
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. **Application type**: Web application
4. **Name**: RecipeShare Web Client (or your preferred name)

5. **Authorized JavaScript origins** (for local dev):
   ```
   http://localhost:3000
   ```
   
6. **Authorized redirect URIs** (CRITICAL - must match exactly):
   ```
   https://bqtczzikboxtziunuagm.supabase.co/auth/v1/callback
   ```
   
   For production (after deploying to Vercel):
   ```
   https://your-app-name.vercel.app
   https://bqtczzikboxtziunuagm.supabase.co/auth/v1/callback
   ```

7. Click **Create**
8. Copy the **Client ID** and **Client Secret** (you'll need both)

## Step 2: Configure Google Provider in Supabase

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `bqtczzikboxtziunuagm`
3. Navigate to **Authentication** → **Providers**
4. Find **Google** and toggle it **ON**
5. Paste your Google OAuth credentials:
   - **Client ID**: (from Google Cloud Console)
   - **Client Secret**: (from Google Cloud Console)
6. **Redirect URL** is pre-filled: `https://bqtczzikboxtziunuagm.supabase.co/auth/v1/callback`
7. Leave **Skip nonce checks** OFF
8. Click **Save**

## Step 3: Add Client ID to Your Local Environment

1. Open `.env.local` in your project root
2. Add your Google Client ID:
   ```bash
   GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE.apps.googleusercontent.com
   ```
3. Save the file

**Note**: The Client Secret is stored securely in Supabase Dashboard and is never exposed to the client. The `GOOGLE_CLIENT_ID` is optional and only used if you need it for debugging or additional client-side checks.

## Step 4: Test Locally

1. Start your dev server:
   ```bash
   npm run dev
   ```

2. Navigate to:
   - http://localhost:3000/auth/signin
   - http://localhost:3000/auth/signup

3. Click **"Continue with Google"**

4. You should be redirected to Google's consent screen

5. After approving:
   - Google redirects to Supabase callback
   - Supabase creates/signs in the user
   - You're redirected back to `/dashboard`

## Step 5: Verify in Supabase

1. Go to **Authentication** → **Users** in Supabase Dashboard
2. You should see your new user with provider: `google`

## Troubleshooting

### Error: `redirect_uri_mismatch`
- **Cause**: The redirect URI in your Google Console doesn't match exactly
- **Fix**: 
  - Go to Google Cloud Console → Credentials
  - Edit your OAuth Client
  - Ensure the Authorized redirect URI is exactly:
    `https://bqtczzikboxtziunuagm.supabase.co/auth/v1/callback`
  - No trailing slash, exact protocol (https), exact path

### Error: `unauthorized_client`
- **Cause**: OAuth consent screen not configured or app not published
- **Fix**:
  - Complete the OAuth consent screen setup
  - Add yourself as a test user if the app is in testing mode
  - Alternatively, publish the app (requires verification for production)

### Error: `invalid_client`
- **Cause**: Client ID or Secret in Supabase is incorrect
- **Fix**:
  - Double-check you copied the full Client ID and Secret
  - Re-paste them in Supabase Dashboard → Auth → Providers → Google
  - Save again

### User is created but profile is missing
- **Cause**: Profile creation failed after auth
- **Fix**:
  - Check Supabase logs for errors
  - Ensure the `profiles` table has the correct RLS policies
  - Users can update their profile later at `/profile`

### Local dev redirects to production
- **Cause**: `redirectTo` is set to production URL
- **Fix**: 
  - The code uses `window.location.origin` which automatically uses localhost in dev
  - If you hardcoded a URL, change it to `window.location.origin`

## Production Deployment (Vercel)

1. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GOOGLE_CLIENT_ID` (optional)

2. Update Google Cloud Console:
   - Add your Vercel production URL to **Authorized JavaScript origins**:
     ```
     https://your-app-name.vercel.app
     ```
   - The Supabase callback URI remains the same (no changes needed)

3. Deploy and test on production

## Security Notes

- **Never commit** `.env.local` to git (already in `.gitignore`)
- **Never expose** the Google Client Secret on the client
- The Client Secret is stored server-side in Supabase
- Use HTTPS in production (Vercel provides this automatically)
- Review your OAuth consent screen settings before publishing

## Additional Resources

- [Supabase Auth with Google](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
