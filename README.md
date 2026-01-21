# AI Health Application

A comprehensive health tracking application with AI-powered report analysis, meal tracking, and wearable device integration.

## Features

### Patient Features
- **Onboarding**: Multi-step introduction to the app
- **Registration**: Complete health profile capture (age, gender, diet, smoking status, activity level, health history)
- **Authentication**: Secure login with JWT
- **AI Report Analysis**: Upload lab reports and get AI-powered insights
  - Complete summary of findings
  - Parameter status (low/normal/high)
  - Health recommendations
  - Diet suggestions
  - Natural supplement recommendations
  - Health score calculation
- **Wearable Integration**: Connect Fitbit, Google Fit, or Apple Health
  - Track steps, calories burned, sleep, heart rate
  - View daily and weekly trends
- **Meal Tracking**: Upload meal photos or input text
  - AI-powered nutritional analysis
  - Calorie and macro tracking
  - Daily nutrition summary
- **Fitness Goals**: Set and track health goals
- **Health Score**: Overall health score based on reports and activity

### Doctor Features (Coming Soon)
- View patient reports
- Provide recommendations
- Monitor patient progress

### Admin Features (Coming Soon)
- User management
- System analytics
- Content moderation

## Tech Stack

### Backend
- Node.js + Express
- MongoDB (Mongoose)
- JWT Authentication
- OpenAI API (GPT-4 Vision for report/meal analysis)
- Cloudinary (Image storage)
- Multer (File uploads)

### Mobile App
- React Native (Expo)
- React Navigation
- Axios (API calls)
- AsyncStorage (Local storage)
- Expo Image Picker
- React Native Chart Kit

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
copy .env.example .env
```

4. Update `.env` with your credentials:
   - MongoDB URI
   - JWT Secret
   - OpenAI API Key
   - Cloudinary credentials

5. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Update API URL in `src/services/api.js` if needed

4. Start Expo:
```bash
npm start
```

5. Scan QR code with Expo Go app (iOS/Android)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Reports
- `POST /api/reports/upload` - Upload and analyze report
- `GET /api/reports` - Get user reports
- `GET /api/reports/:id` - Get specific report

### Meals
- `POST /api/meals/log` - Log meal with image
- `GET /api/meals` - Get user meals
- `GET /api/meals/daily/:date` - Get daily nutrition

### Wearables
- `POST /api/wearables/connect` - Connect device
- `POST /api/wearables/sync` - Sync wearable data
- `GET /api/wearables/data` - Get wearable data

### Users
- `PUT /api/users/profile` - Update profile
- `GET /api/users/health-score` - Get health score

## Database Models

- **User**: User profile, health info, fitness goals
- **Report**: Lab reports with AI analysis
- **Meal**: Meal logs with nutrition data
- **WearableData**: Daily activity and health metrics

## UI/UX Design

The app follows modern health app design principles inspired by Bevel and Healthify:
- Clean, minimalist interface
- Green primary color (#4CAF50) for health/wellness
- Card-based layouts
- Easy navigation with bottom tabs
- Visual data representation with charts
- Intuitive onboarding flow

## Future Enhancements

- Doctor dashboard
- Admin panel
- Video consultations
- Medication reminders
- Health insights and trends
- Social features (challenges, community)
- Integration with more wearables
- Multi-language support
- Dark mode

## License

MIT
