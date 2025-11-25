# Quick Start Guide

## 🚀 Get Up and Running in 3 Steps

### Step 1: Install Dependencies
```powershell
npm install
```

### Step 2: Start the Development Server
```powershell
npm start
```

### Step 3: Open on Your Device
- Install **Expo Go** from App Store (iOS) or Play Store (Android)
- Scan the QR code that appears in your terminal
- The app will open on your device!

## 🎯 What's Included

This React Native app includes:

✅ **4 Main Screens**
- Home: Categories, featured items, search
- Explore: Filterable content grid
- Profile: User stats, projects, skills
- Settings: App preferences and account settings

✅ **Reusable Components**
- Button (3 variants: primary, secondary, outline)
- Card (with optional title/subtitle)
- Input (with label and error states)
- Header (with back button and actions)

✅ **Navigation**
- Bottom Tab Navigator
- Stack Navigator for details
- Smooth transitions

✅ **Professional Design System**
- Consistent colors and spacing
- Typography scale
- Shadow/elevation styles
- Border radius system

## 📱 Navigation Structure

```
App
├── MainTabs (Bottom Tabs)
│   ├── Home
│   ├── Explore
│   ├── Profile
│   └── Settings
└── Details (Stack Screen)
```

## 🎨 Customization Tips

### Change Colors
Edit `src/constants/theme.js`:
```javascript
export const COLORS = {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
  // ...
};
```

### Add a New Screen
1. Create `src/screens/YourScreen.js`
2. Import it in `src/navigation/AppNavigator.js`
3. Add to navigator:
```javascript
<Stack.Screen name="YourScreen" component={YourScreen} />
```

### Use Components
```javascript
import { Button, Card, Input } from '../components';

<Button title="Click Me" onPress={() => {}} />
<Card title="Card Title">Content</Card>
<Input label="Email" placeholder="Enter email" />
```

## 🔧 Common Issues

### Assets Warning
If you see asset warnings, you can:
1. Add actual images to the `assets` folder
2. Or ignore them for now - the app will work with placeholders

### Port Already in Use
If port 8081 is busy:
```powershell
npm start -- --port 8082
```

### Metro Bundler Issues
Clear cache and restart:
```powershell
npm start -- --clear
```

## 📚 Learn More

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

## 🎉 You're Ready!

Start building your amazing app! Modify the screens, customize the theme, and make it your own.

Happy coding! 🚀
