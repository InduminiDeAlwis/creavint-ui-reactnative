# Project Architecture

## 📐 Application Architecture

```
┌─────────────────────────────────────────┐
│           App.js (Root)                 │
│  ┌─────────────────────────────────┐   │
│  │   NavigationContainer            │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │   AppNavigator (Stack)     │  │   │
│  │  │  ┌─────────────────────┐  │  │   │
│  │  │  │  TabNavigator        │  │  │   │
│  │  │  │  ├─ Home            │  │  │   │
│  │  │  │  ├─ Explore         │  │  │   │
│  │  │  │  ├─ Profile         │  │  │   │
│  │  │  │  └─ Settings        │  │  │   │
│  │  │  └─────────────────────┘  │  │   │
│  │  │  Details Screen            │  │   │
│  │  └───────────────────────────┘  │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## 📁 Folder Structure

```
creavint-ui-reactnative/
│
├── 📄 App.js                    # Root component
├── 📄 index.js                  # Entry point
├── 📄 package.json              # Dependencies
├── 📄 app.json                  # Expo config
├── 📄 babel.config.js           # Babel config
├── 📄 README.md                 # Documentation
├── 📄 QUICKSTART.md             # Quick start guide
│
├── 📂 src/
│   ├── 📂 components/           # Reusable UI components
│   │   ├── Button.js            # ✨ Button with variants
│   │   ├── Card.js              # 📇 Card container
│   │   ├── Input.js             # ⌨️ Text input field
│   │   ├── Header.js            # 📱 Screen header
│   │   └── index.js             # Exports
│   │
│   ├── 📂 screens/              # Screen components
│   │   ├── HomeScreen.js        # 🏠 Main home screen
│   │   ├── ExploreScreen.js     # 🔍 Explore/discover
│   │   ├── ProfileScreen.js     # 👤 User profile
│   │   ├── DetailsScreen.js     # 📋 Item details
│   │   └── SettingsScreen.js    # ⚙️ App settings
│   │
│   ├── 📂 navigation/           # Navigation setup
│   │   └── AppNavigator.js      # 🧭 Navigation config
│   │
│   └── 📂 constants/            # App constants
│       └── theme.js             # 🎨 Theme & styles
│
└── 📂 assets/                   # Static assets
    ├── icon.png                 # App icon
    ├── splash.png               # Splash screen
    └── adaptive-icon.png        # Android adaptive icon
```

## 🔄 Data Flow

```
User Interaction
      ↓
   Screen
      ↓
   Component
      ↓
  State Update
      ↓
   Re-render
      ↓
  Updated UI
```

## 🧩 Component Hierarchy

### HomeScreen
```
HomeScreen
├── SafeAreaView
│   └── ScrollView
│       ├── Header Section
│       ├── SearchBar
│       ├── Categories Grid
│       │   └── CategoryCard × 4
│       ├── Featured Section
│       │   └── Card × 3
│       └── Quick Actions
│           └── Button × 2
```

### ProfileScreen
```
ProfileScreen
├── SafeAreaView
│   └── ScrollView
│       ├── Header
│       ├── Profile Section
│       │   ├── Avatar
│       │   ├── Stats × 3
│       │   └── Button × 2
│       ├── Bio Card
│       ├── Recent Projects
│       │   └── Card × 3
│       └── Skills Card
```

### ExploreScreen
```
ExploreScreen
├── SafeAreaView
│   ├── Header
│   ├── Category Filter (Horizontal Scroll)
│   └── Items Grid (Vertical Scroll)
│       └── Card × N
```

### DetailsScreen
```
DetailsScreen
├── SafeAreaView
│   └── ScrollView
│       ├── Hero Image
│       ├── Title & Rating
│       ├── Description Card
│       ├── Features Card
│       ├── Specifications Card
│       ├── Team Card
│       └── Action Buttons
```

### SettingsScreen
```
SettingsScreen
├── SafeAreaView
│   └── ScrollView
│       ├── Header
│       ├── Settings Sections × 4
│       │   └── Card
│       │       └── SettingItem × N
│       ├── Logout Button
│       └── Footer
```

## 🎨 Theme System

```
theme.js
├── COLORS
│   ├── Primary Colors
│   ├── Secondary Colors
│   ├── Neutral Colors
│   ├── Semantic Colors
│   ├── Background Colors
│   ├── Text Colors
│   └── Border Colors
├── SPACING
│   └── xs, sm, md, lg, xl, xxl
├── TYPOGRAPHY
│   └── h1, h2, h3, h4, body, caption
├── BORDER_RADIUS
│   └── sm, md, lg, xl, full
└── SHADOWS
    └── sm, md, lg
```

## 🚦 Navigation Flow

```
Start App
    ↓
App.js loads
    ↓
NavigationContainer initialized
    ↓
AppNavigator (Stack) created
    ↓
TabNavigator (Bottom Tabs) rendered
    ↓
Default: Home Screen shown
    ↓
User can navigate:
├─→ Home Tab
├─→ Explore Tab
├─→ Profile Tab
├─→ Settings Tab
└─→ Details Screen (push)
```

## 🔧 Component Props

### Button
- `title` - Button text
- `onPress` - Function to call on press
- `variant` - 'primary' | 'secondary' | 'outline'
- `size` - 'small' | 'medium' | 'large'
- `disabled` - Boolean
- `loading` - Boolean

### Card
- `children` - Card content
- `title` - Optional title
- `subtitle` - Optional subtitle
- `onPress` - Optional press handler
- `style` - Custom styles

### Input
- `label` - Input label
- `placeholder` - Placeholder text
- `value` - Input value
- `onChangeText` - Change handler
- `error` - Error message
- `secureTextEntry` - Boolean for password
- `multiline` - Boolean for textarea

### Header
- `title` - Header title
- `subtitle` - Optional subtitle
- `showBack` - Show back button
- `onBackPress` - Back button handler
- `rightIcon` - Right icon name
- `onRightPress` - Right icon handler

## 📊 State Management

Currently using **React Hooks** (useState) for local state.

For larger apps, consider:
- Context API for global state
- Redux for complex state management
- React Query for server state

## 🎯 Key Features

1. **Modular Architecture** - Separated concerns
2. **Reusable Components** - DRY principle
3. **Consistent Theming** - Central theme file
4. **Type Safety** - PropTypes can be added
5. **Scalable Structure** - Easy to extend
6. **Navigation Ready** - Full navigation setup
7. **Responsive Design** - Works on all screen sizes
8. **Safe Areas** - Handles notches and corners

## 🚀 Performance Tips

- Use `React.memo()` for expensive components
- Implement `FlatList` for long lists
- Use `Image` component optimization
- Lazy load screens with `React.lazy()`
- Implement proper key props in lists
- Avoid inline functions in render

## 📱 Platform-Specific Code

If needed, use Platform API:
```javascript
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    padding: Platform.OS === 'ios' ? 20 : 16,
  }
});
```

---

This architecture is designed to be:
- ✅ Scalable
- ✅ Maintainable
- ✅ Easy to understand
- ✅ Production-ready
