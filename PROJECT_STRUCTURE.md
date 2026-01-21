# AI Health Application - Project Structure

## Tech Stack
- Frontend: React Native (Expo)
- Backend: Node.js + Express
- Database: MongoDB
- AI: OpenAI/Google Vision API for report analysis
- Authentication: JWT

## Project Structure
```
ai-health-app/
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── screens/       # All screens
│   │   ├── components/    # Reusable components
│   │   ├── navigation/    # Navigation setup
│   │   ├── services/      # API calls
│   │   ├── context/       # Auth & state management
│   │   ├── utils/         # Helper functions
│   │   └── constants/     # Colors, fonts, etc
│   └── package.json
│
└── backend/               # Node.js API
    ├── src/
    │   ├── models/        # MongoDB schemas
    │   ├── routes/        # API routes
    │   ├── controllers/   # Business logic
    │   ├── middleware/    # Auth, validation
    │   ├── services/      # AI, wearables integration
    │   └── config/        # DB, env config
    └── package.json
```

## Key Features
1. Role-based access (Patient, Doctor, Admin)
2. Onboarding with health profile
3. AI report analysis
4. Wearable device integration
5. Meal tracking with AI
6. Health score & recommendations
7. Diet & supplement suggestions
