# Setup Guide - AI Health Application

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or cloud instance)
- Expo CLI (for mobile development)
- Android Studio / Xcode (for emulators) or Expo Go app on your phone

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Variables
The `.env` file has been created with your API keys:
- OpenRouter API Key: Configured ✓
- Cloudinary: Configured ✓
- MongoDB: Set to localhost (update if using cloud)
- JWT Secret: Generated ✓

### 3. Start MongoDB
Make sure MongoDB is running:
```bash
# Windows (if installed as service)
net start MongoDB

# Or using MongoDB Compass, just open it
```

### 4. Run Backend Server
```bash
npm run dev
```

Server will start on `http://localhost:5000`

## Mobile App Setup

### 1. Install Dependencies
```bash
cd mobile
npm install
```

### 2. Update API URL (if needed)
Edit `mobile/src/services/api.js` and update the baseURL if your backend is not on localhost:5000

### 3. Start Expo Development Server
```bash
npm start
```

### 4. Run on Device/Emulator
- **Physical Device**: Scan QR code with Expo Go app (iOS/Android)
- **Android Emulator**: Press 'a' in terminal
- **iOS Simulator**: Press 'i' in terminal (Mac only)

## Testing the Application

### 1. Register a New User
- Open the app
- Go through onboarding screens
- Click "Get Started"
- Click "Sign Up"
- Fill in all required fields:
  - Name, Email, Password
  - Age, Gender, Height, Weight
  - Diet Type, Smoking Status, Activity Level
  - Health History (optional)
- Click "Register"

### 2. Test Features

#### Upload Lab Report
1. Go to "Reports" tab
2. Click the "+" button
3. Select an image of a lab report
4. AI will analyze and provide:
   - Summary of findings
   - Parameter status (low/normal/high)
   - Health recommendations
   - Diet suggestions
   - Health score

#### Log a Meal
1. Go to "Meals" tab
2. Click on meal type (Breakfast/Lunch/Dinner/Snack)
3. Select a food image
4. AI will analyze and show:
   - Calories, Protein, Carbs, Fats
   - Food items identified
   - Nutritional breakdown

#### Connect Wearable Device
1. Go to "Wearable" tab
2. Click "Connect" on Fitbit or Google Fit
3. (Note: Full integration requires OAuth setup)

## API Endpoints

### Authentication
```
POST /api/auth/register - Register new user
POST /api/auth/login - Login user
GET /api/auth/me - Get current user (requires auth)
```

### Reports
```
POST /api/reports/upload - Upload report (requires auth)
GET /api/reports - Get all user reports (requires auth)
GET /api/reports/:id - Get specific report (requires auth)
```

### Meals
```
POST /api/meals/log - Log meal (requires auth)
GET /api/meals - Get user meals (requires auth)
GET /api/meals/daily/:date - Get daily nutrition (requires auth)
```

### Wearables
```
POST /api/wearables/connect - Connect device (requires auth)
POST /api/wearables/sync - Sync data (requires auth)
GET /api/wearables/data - Get wearable data (requires auth)
```

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Make sure MongoDB is running
- Check MONGODB_URI in .env file
- Try: `mongodb://127.0.0.1:27017/ai-health-app`

**OpenRouter API Error**
- Verify API key is correct
- Check if you have credits on OpenRouter
- Model used: `google/gemini-2.0-flash-exp:free`

**Cloudinary Upload Error**
- Verify credentials in .env
- Check Cloudinary dashboard for quota

### Mobile App Issues

**Cannot Connect to Backend**
- If using physical device, update API URL to your computer's IP
- Example: `http://192.168.1.100:5000/api`
- Make sure backend is running

**Expo Go Not Working**
- Clear Expo cache: `expo start -c`
- Reinstall Expo Go app
- Check if phone and computer are on same network

**Image Picker Not Working**
- Grant camera/photo permissions in phone settings
- Restart the app

## Development Tips

### Backend Development
- Use Postman/Thunder Client to test API endpoints
- Check MongoDB Compass to view database
- Use `console.log` for debugging
- Check terminal for error messages

### Mobile Development
- Use React Native Debugger
- Shake device to open developer menu
- Enable "Fast Refresh" for instant updates
- Check Expo logs in terminal

## Next Steps

1. **Add Real Images**: Replace placeholder images in `mobile/assets/`
2. **Customize UI**: Update colors in `mobile/src/constants/theme.js`
3. **Add Doctor Role**: Implement doctor dashboard
4. **Add Admin Panel**: Create admin features
5. **Deploy Backend**: Deploy to Heroku/Railway/AWS
6. **Build Mobile App**: Create production builds with EAS Build

## Support

For issues or questions:
- Check the README.md file
- Review API documentation
- Check console logs for errors
- Verify all dependencies are installed

## Security Notes

- Never commit `.env` file to git
- Change JWT_SECRET in production
- Use HTTPS in production
- Implement rate limiting
- Add input validation
- Sanitize user inputs
