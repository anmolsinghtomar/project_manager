# Project Manager Mobile App

A premium, modern React Native mobile application for managing projects, tracking tasks, and documenting team contributions. Built with Expo, React Navigation, and featuring a clean, responsive UI.

## 🚀 Features

- **Project Dashboard**: Overview of all active, planned, and completed projects.
- **Search & Filter**: Quickly find projects by name or status.
- **Project Details**: Comprehensive view of description, tech stack, and notes.
- **Task Management**: Interactive task lists with progress tracking.
- **Team Contributions**: Document roles and responsibilities for collaborators.
- **Local Persistence**: Data is saved locally using `AsyncStorage`.
- **Premium UI**: Modern aesthetics with a custom design system and smooth interactions.

## 🛠️ Tech Stack

- **Framework**: React Native with Expo (SDK 54)
- **Navigation**: React Navigation (Stack & Navigation)
- **Icons**: Expo Vector Icons (Ionicons)
- **Storage**: @react-native-async-storage/async-storage
- **Testing**: Jest with @testing-library/react-native
- **Formatting**: Prettier

## 📋 Getting Started

### Prerequisites

- Node.js (Late LTS recommended)
- npm or yarn
- Expo Go app on your mobile device (for physical testing)

### Installation

1. Install dependencies:

    ```bash
    npm install
    ```

2. Start the development server:

    ```bash
    npm start
    ```

3. Open the app:
    - Scan the QR code with Expo Go (Android) or Camera (iOS).
    - Press `a` for Android Emulator or `i` for iOS Simulator.

## 🧪 Testing

The project includes a comprehensive test suite covering components, screens, and storage services.

Run tests:

```bash
npm test
```

## 🧹 Code Style

We use Prettier for consistent code formatting.

Format code:

```bash
npm run format
```

## 📁 Project Structure

```
project-manager/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Main application screens
│   ├── services/       # Storage and API services
│   ├── theme/          # Design system and theme tokens
│   └── __tests__/      # Jest unit tests
├── App.js              # Entry point & Navigation setup
└── jest.setup.js       # Test environment configuration
```

## 📄 License

MIT
