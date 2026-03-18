# Firebase Security Rules Deployment Guide

## How to Deploy Firestore Security Rules

### Method 1: Using Firebase Console (Recommended for Quick Fix)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **Offer Lifetime**
3. Click on **Firestore Database** in the left sidebar
4. Click on the **Rules** tab at the top
5. Copy the entire content from `firestore.rules` file
6. Paste it into the rules editor
7. Click **Publish** button

### Method 2: Using Firebase CLI

1. Install Firebase CLI if not already installed:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project (if not already done):
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Accept default filenames for rules and indexes

4. Deploy the rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

## What These Rules Fix

The new security rules allow:

✅ **Public Read Access** for:
- User profiles (for displaying on homepage)
- VIP Tokens (for public display)
- Prize Draws (for public viewing)
- Winners (for public winner announcements)
- Statistics (for homepage live stats)
- Videos (for video gallery)
- Gallery images (for photo gallery)
- Products (for product showcase)

✅ **Admin-Only Write Access** for:
- Creating/updating/deleting users
- Managing VIP tokens
- Managing prize draws
- Declaring winners
- Managing products
- Managing videos and gallery

✅ **User Self-Management**:
- Users can create their own profile during signup
- Users can update their own profile
- Admins can update any profile

## Errors Fixed

This will resolve the following errors:
- ❌ `FirebaseError: Missing or insufficient permissions` in AuthContext
- ❌ `FirebaseError: Missing or insufficient permissions` in VideoSection
- ❌ `FirebaseError: Missing or insufficient permissions` in GallerySection
- ❌ Statistics showing 0 for winners, winning price, and army fund

## After Deployment

Once you deploy these rules:
1. Refresh your application
2. The statistics should now show correct data
3. Videos and gallery should load without errors
4. User profiles should be accessible

## Important Notes

⚠️ **Security**: These rules allow public read access to most collections because your application displays this data publicly on the homepage. This is intentional and safe.

⚠️ **Admin Protection**: Only users with `role: 'admin'` in their user document can perform write operations.

⚠️ **Testing**: After deployment, test all features to ensure they work correctly.
