# CacaoGuard: Cacao Disease Diagnosis App

A mobile diagnostic tool for cacao farmers in Panabo City to identify pod diseases through AI-powered image analysis.

## Features

- **Camera Capture**: Full-screen viewfinder with alignment guides for optimal pod positioning
- **AI Diagnosis**: Mock AI-powered disease detection (ready for real AI integration)
- **Disease Classification**: Identifies Healthy pods, Black Pod Rot, and Frosty Pod Rot
- **Confidence Scoring**: Visual radial progress meter with detailed breakdown
- **Treatment Recommendations**: Expandable intervention guidelines for each disease
- **Scan History**: Chronological list with thumbnails and metadata
- **Offline Support**: Queue scans locally with automatic sync when connection restored
- **Haptic Feedback**: Tactile responses for all critical actions

## Tech Stack

- **Framework**: Expo + React Native
- **Navigation**: React Navigation
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Fonts**: Bricolage Grotesque (800) + Manrope (400, 600)
- **Icons**: Lucide React Native
- **Camera**: Expo Camera
- **Storage**: AsyncStorage
- **Network**: NetInfo

## Design System

### Color Palette
- Primary: Cacao Green (#2D5016)
- Secondary: Soil Brown (#8B4513)
- Background: Parchment (#F5E6D3)
- Disease Colors:
  - Healthy: Forest Green (#1B4D3E)
  - Black Pod Rot: Charcoal (#1A1A1A)
  - Frosty Pod Rot: Slate Gray (#4A5568)

### Typography
- Headings: Bricolage Grotesque 800 (32-40px)
- Labels: Manrope 600 (16-20px)
- Body: Manrope 400 (14-16px)

## Component Architecture

The app is built with modular, reusable components:

- `DashboardScreen`: Main landing screen with scan button and recent activity
- `CameraScreen`: Full-screen camera with overlay guides and controls
- `DiagnosisScreen`: Results display with staggered animations
- `HistoryScreen`: Chronological scan list with swipe-to-delete
- `ProcessingLoader`: Animated processing state
- `OfflineIndicator`: Network status banner with sync queue counter
- `ConfidenceMeter`: Animated radial progress indicator
- `CameraOverlay`: Grid alignment guides for pod positioning

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## AI Integration

The app currently uses a mock AI function (`mockAIAnalysis` in `utils/disease.ts`) that returns random diagnoses. To integrate a real AI service:

1. Replace `mockAIAnalysis` with actual API calls
2. Add API endpoint configuration in environment variables
3. Handle API authentication and error states
4. Implement retry logic for failed requests

## Future Enhancements

- [ ] Real AI model integration
- [ ] User authentication
- [ ] Farm management features
- [ ] Export reports to PDF
- [ ] Multi-language support (Filipino, Cebuano)
- [ ] Batch scanning capability
- [ ] Treatment progress tracking
