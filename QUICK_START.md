# Quick Start Guide

## ✅ Installation Complete!

All dependencies have been installed for both backend and mobile applications.

## 🚀 Start the Application

### Option 1: Using Batch Files (Windows)

**Start Backend:**
```bash
start-backend.bat
```

**Start Mobile App:**
```bash
start-mobile.bat
```

### Option 2: Manual Start

**Backend:**
```bash
cd backend
npm run dev
```

**Mobile:**
```bash
cd mobile
npm start
```

## 📱 Running on Your Phone

1. Install **Expo Go** app from Play Store (Android) or App Store (iOS)
2. Start the mobile app: `npm start` in mobile folder
3. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will open in Expo Go)

## 💻 Running on Emulator

**Android:**
- Press `a` in the terminal after running `npm start`
- Make sure Android Studio is installed

**iOS (Mac only):**
- Press `i` in the terminal after running `npm start`
- Make sure Xcode is installed

## 🔑 API Keys Configured

✅ OpenRouter API Key: Configured
✅ Cloudinary: Configured
✅ JWT Secret: Generated
✅ MongoDB: Set to localhost

## 📝 Important Notes

### MongoDB Setup
Make sure MongoDB is running before starting the backend:

**Windows:**
```bash
net start MongoDB
```

Or open MongoDB Compass to start it automatically.

### Update API URL for Physical Device

If testing on a physical phone, update the API URL in `mobile/src/services/api.js`:

```javascript
baseURL: 'http://YOUR_COMPUTER_IP:5000/api'
```

Find your IP:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

## 🧪 Test the App

1. **Register**: Create a new patient account with all details
2. **Upload Report**: Take a photo of any lab report
3. **Log Meal**: Take a photo of food
4. **View Dashboard**: Check your health score and stats

## 📚 Features Available

✅ User Registration & Login
✅ AI Report Analysis (using OpenRouter)
✅ Meal Tracking with AI
✅ Health Score Dashboard
✅ Wearable Device Integration (UI ready)
✅ Profile Management

## 🔧 Troubleshooting

**Backend won't start:**
- Check if MongoDB is running
- Check if port 5000 is available
- Review .env file

**Mobile app won't connect:**
- Update API URL to your computer's IP
- Make sure backend is running
- Check if phone and computer are on same WiFi

**AI Analysis not working:**
- Verify OpenRouter API key
- Check if you have credits
- Review backend console for errors

## 📖 Full Documentation

See `SETUP_GUIDE.md` for detailed setup instructions.
See `README.md` for complete feature list.

## 🎉 You're Ready!

Start building your AI health application!
