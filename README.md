# Creavint UI - React Native App

A modern, elegant React Native application built with Expo, featuring a complete UI/UX design system with navigation, reusable components, and multiple screens.

## 📱 Features

- **Bottom Tab Navigation** with 4 main screens
- **Stack Navigation** for detailed views
- **Reusable UI Components**:
  - Custom Button with variants (primary, secondary, outline)
  - Card component with title and subtitle support
  - Input component with validation
  - Header component with back button support
- **Multiple Screens**:
  - Home Screen with categories and featured items
  - Explore Screen with filterable content
  - Profile Screen with user stats and projects
  - Details Screen for item details
  - Settings Screen with preferences
- **Modern Design System** with consistent theming
- **Vector Icons** using Expo Icons
- **Safe Area Support** for all device types

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI (optional, will be installed as dependency)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**
   ```bash
   cd creavint-ui-reactnative
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Start the development server**
   ```powershell
   npm start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator
   - Or press `i` for iOS simulator

## 📂 Project Structure

```
creavint-ui-reactnative/
├── App.js                      # Main app component
├── index.js                    # Entry point
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── babel.config.js             # Babel configuration
├── src/
│   ├── components/             # Reusable components
│   │   ├── Button.js           # Custom button component
│   │   ├── Card.js             # Card component
│   │   ├── Input.js            # Input field component
│   │   └── Header.js           # Header component
│   ├── screens/                # Screen components
│   │   ├── HomeScreen.js       # Home screen
│   │   ├── ExploreScreen.js    # Explore screen
│   │   ├── ProfileScreen.js    # Profile screen
│   │   ├── DetailsScreen.js    # Details screen
│   │   └── SettingsScreen.js   # Settings screen
│   ├── navigation/             # Navigation configuration
│   │   └── AppNavigator.js     # Main navigator
│   └── constants/              # Constants and theme
│       └── theme.js            # Theme colors, spacing, typography
└── assets/                     # Images and assets
```

## 🎨 Theme & Styling

The app uses a comprehensive theming system located in `src/constants/theme.js`:

- **Colors**: Primary, secondary, neutral, and semantic colors
- **Spacing**: Consistent spacing scale (xs, sm, md, lg, xl, xxl)
- **Typography**: Predefined text styles (h1-h4, body, caption)
- **Border Radius**: Consistent corner radii
- **Shadows**: Elevation styles for cards and buttons

## 🔧 Customization

### Changing Colors

Edit `src/constants/theme.js` to customize the color scheme:

```javascript
export const COLORS = {
  primary: '#6366F1',      // Change primary color
  secondary: '#EC4899',    // Change secondary color
  // ... more colors
};
```

### Adding New Screens

1. Create a new screen file in `src/screens/`
2. Add the screen to `src/navigation/AppNavigator.js`
3. Import and use your components

### Customizing Components

All components accept style props for easy customization:

```javascript
<Button 
  title="My Button"
  variant="primary"
  size="large"
  style={{ marginTop: 20 }}
/>
```

## 📱 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## 🛠️ Technologies Used

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Expo Icons** - Vector icons
- **Safe Area Context** - Safe area handling

## 📄 License

This project is created for demonstration purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📞 Support

For support, please open an issue in the repository.

---

**Made with ❤️ for Creavint**