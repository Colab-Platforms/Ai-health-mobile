# Troubleshooting Guide - Blank Screen Issue

## 🔍 Common Causes & Solutions

### Issue: Blank Screen or "Something Went Wrong"

This usually happens due to one of these reasons:

---

## Solution 1: Update API URL (Most Common)

If you're testing on a **physical device**, the app can't connect to `localhost`.

### Steps:

1. **Find Your Computer's IP Address:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. **Update API URL:**
   - Open `mobile/src/services/api.js`
   - Change line 6:
   ```javascript
   // FROM:
   baseURL: 'http://localhost:5000/api',
   
   // TO (use your actual IP):
   baseURL: 'http://192.168.1.100:5000/api',
   ```

3. **Restart Expo:**
   - Press `Ctrl+C` in mobile terminal
   - Run `npm start` again
   - Scan QR code again

---

## Solution 2: Check Backend is Running

### Verify Backend:
1. Open browser
2. Go to: `http://localhost:5000`
3. Should see: `{"message":"AI Health App API"}`

### If Not Running:
```bash
cd backend
npm run dev
```

---

## Solution 3: Clear Expo Cache

Sometimes cached files cause issues.

```bash
cd mobile
npm start -- --clear
```

Or press `Shift+C` in the Expo terminal.

---

## Solution 4: Check Network Connection

### Requirements:
- ✅ Phone and computer on **same WiFi network**
- ✅ No VPN running
- ✅ Firewall allows port 5000 and 8081

### Test Connection:
On your phone's browser, visit:
```
http://YOUR_COMPUTER_IP:5000
```

If it doesn't load, there's a network issue.

---

## Solution 5: Reinstall Dependencies

```bash
cd mobile
rm -rf node_modules
npm install
npm start
```

---

## Solution 6: Check Expo Go Version

Make sure you have the latest Expo Go app:
- Android: Update from Play Store
- iOS: Update from App Store

---

## Solution 7: View Detailed Logs

### In Expo Terminal:
- Press `j` to open debugger
- Check console for errors

### In Expo Go App:
- Shake device
- Tap "Show Dev Menu"
- Tap "Debug Remote JS"
- Open Chrome DevTools

---

## Solution 8: Test on Web First

To isolate the issue:

```bash
cd mobile
npm start
# Press 'w' to open in web browser
```

If it works on web but not on phone, it's a network/connection issue.

---

## Solution 9: Check MongoDB Connection

### Backend Terminal Should Show:
```
Server running on port 5000
MongoDB connected
```

### If MongoDB Error:
- Check `.env` file has correct MONGODB_URI
- Verify MongoDB Atlas is accessible
- Check network allows MongoDB connections

---

## Solution 10: Verify All Dependencies

```bash
cd mobile
npm list react-native
npm list expo
```

Should match versions in package.json.

---

## 🔧 Quick Diagnostic Checklist

Run through this checklist:

- [ ] Backend running? (`http://localhost:5000` works)
- [ ] MongoDB connected? (Check backend terminal)
- [ ] Phone and computer on same WiFi?
- [ ] API URL updated for physical device?
- [ ] Expo Go app updated?
- [ ] Expo cache cleared?
- [ ] No VPN running?
- [ ] Firewall allows connections?

---

## 📱 Testing Steps After Fix

1. **Restart Everything:**
   ```bash
   # Stop both servers (Ctrl+C)
   
   # Start backend
   cd backend
   npm run dev
   
   # Start mobile (new terminal)
   cd mobile
   npm start -- --clear
   ```

2. **Scan QR Code Again**

3. **Check Logs:**
   - Watch backend terminal for API requests
   - Watch mobile terminal for errors
   - Check Expo Go app for error messages

---

## 🆘 Still Not Working?

### Check These Files:

1. **mobile/src/services/api.js**
   - Correct baseURL?
   - Timeout set to 30000?

2. **backend/.env**
   - MONGODB_URI correct?
   - All API keys present?

3. **mobile/App.js**
   - Has `import 'react-native-gesture-handler';` at top?

### Get Detailed Error:

Add this to `mobile/App.js`:

```javascript
import { LogBox } from 'react-native';

// Show all errors
LogBox.ignoreAllLogs(false);
```

---

## 💡 Pro Tips

1. **Always test on web first** - Faster debugging
2. **Use React Native Debugger** - Better error messages
3. **Check both terminals** - Backend and mobile logs
4. **Test API with Postman** - Verify backend works
5. **Use computer's IP** - Not localhost for physical devices

---

## 📞 Common Error Messages

### "Network Error"
→ Backend not running or wrong API URL

### "Timeout"
→ Backend slow or not reachable

### "401 Unauthorized"
→ Token expired, logout and login again

### "Cannot connect to Metro"
→ Restart Expo server

### "Unable to resolve module"
→ Run `npm install` again

---

## ✅ Success Indicators

You'll know it's working when:
- ✅ Onboarding screens appear
- ✅ Can navigate between screens
- ✅ Backend terminal shows API requests
- ✅ No red error screens

---

## 🎯 Most Likely Fix

**90% of blank screen issues are solved by:**

1. Updating API URL to computer's IP (for physical devices)
2. Making sure backend is running
3. Clearing Expo cache

Try these three first!
