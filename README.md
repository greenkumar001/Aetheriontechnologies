# Aetherion Technologies Mobile App

A cross-platform mobile application for Aetherion Technologies built with React Native and Expo.

## Features

- **Home Screen**: Showcases services, company overview, and call-to-action sections
- **Services Screen**: Detailed list of all services with descriptions and key features
- **Portfolio Screen**: Filterable gallery of projects with categories
- **Project Detail Screen**: In-depth view of each project with features and results
- **Contact Screen**: Contact form and contact information with clickable phone/email
- **About Screen**: Company story, values, and team information
- **Authentication**: User login and registration system
- **Profile Management**: User profile and settings
- **Notifications**: Push notifications and in-app notification center
- **Offline Support**: Data caching for offline usage

## Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/yourusername/aetherion-mobile-app.git
   cd aetherion-mobile-app
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. Start the development server:
   \`\`\`bash
   npx expo start
   \`\`\`

4. Run on a device or emulator:
   - Press `a` to run on Android emulator
   - Press `i` to run on iOS simulator (macOS only)
   - Scan the QR code with the Expo Go app on your physical device

## Project Structure

\`\`\`
aetherion-mobile-app/
├── App.js                # Main application component
├── components/           # Reusable UI components
├── constants/            # App constants and data
├── screens/              # App screens
├── utils/                # Utility functions
├── assets/               # Images and other assets
└── package.json          # Project dependencies
\`\`\`

## Customization

- **Colors**: Edit the `COLORS` object in `constants/index.js`
- **Content**: Update services, projects, and team data in `constants/index.js`
- **Images**: Replace image URLs with your own images
- **Contact Information**: Update phone numbers and email addresses

## Deployment

### Android

1. Build the Android APK:
   \`\`\`bash
   eas build -p android --profile preview
   \`\`\`

2. Submit to Google Play Store:
   \`\`\`bash
   eas submit -p android
   \`\`\`

### iOS

1. Build the iOS binary:
   \`\`\`bash
   eas build -p ios --profile preview
   \`\`\`

2. Submit to Apple App Store:
   \`\`\`bash
   eas submit -p ios
   \`\`\`

## License

This project is licensed under the MIT License - see the LICENSE file for details.
