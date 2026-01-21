# 🔧 BLANK SCREEN FIX - Quick Solution

## The Problem
You're seeing a blank screen or "Something went wrong" because the mobile app can't connect to the backend server.

## The Solution (2 Minutes)

### Step 1: Find Your Computer's IP Address

Run this command in terminal:
```bash
ipconfig
```

Look for **"IPv4 Address"** - it will look like: `192.168.1.100`

### Step 2: Update API URL

1. Open file: `mobile/src/services/api.js`

2. Find line 6 (around line 6):
```javascript
baseURL: 'http://localhost:5000/api',
```

3. Replace `localhost` with your IP address:
```javascript
baseURL: 'http://192.168.1.100:5000/api',  // Use YOUR IP here
```

### Step 3: Restart Mobile App

In the mobile terminal:
1. Press `Ctrl+C` to stop
2. Run: `npm start -- --clear`
3. Scan QR code again

### Step 4: Test

The app should now load properly!

---

## Alternative: Test on Web First

If you want to test without fixing the IP issue:

1. In mobile terminal, press `w`
2. App will open in browser
3. Test all features there first

---

## Why This Happens

- `localhost` only works on the same device
- Your phone is a different device
- It needs your computer's actual IP address to connect
- Both devices must be on the same WiFi network

---

## Quick Check

Before scanning QR code again, verify:

✅ Backend is running (check terminal shows "Server running on port 5000")
✅ MongoDB connected (check terminal shows "MongoDB connected")
✅ Phone and computer on same WiFi
✅ API URL updated with your computer's IP

---

## Still Not Working?

See `TROUBLESHOOTING.md` for more detailed solutions.

---

## Success!

You'll know it's working when you see the onboarding screens with:
- "Track Your Health"
- "Monitor Daily Activity"
- "Smart Meal Tracking"
- "Personalized Recommendations"

Then you can swipe through and start testing! 🎉
