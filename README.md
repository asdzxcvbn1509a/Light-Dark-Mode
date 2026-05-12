# Light/Dark Mode Theme Switcher

A modern, responsive React application that demonstrates theme switching between light and dark modes with smooth transitions. Built with React, Vite, and Context API.

## ✨ Features

- **Theme Switching**: Toggle between light and dark modes with an intuitive switch component
- **Global Theme Management**: Uses React Context API for centralized theme state
- **Smooth Transitions**: 0.3s ease animations when switching themes
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Beautiful Gradients**: Gradient backgrounds that adapt to each theme
- **Fast Build**: Built with Vite for rapid development and optimized production builds
- **Modern Styling**: Clean, professional UI with proper spacing and typography

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Light Dark Mode"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Project Structure

```
src/
├── App.jsx              # Main component with theme context
├── App.css              # Global styles and responsive design
├── main.jsx             # Application entry point
├── index.css            # Base styles
├── components/
│   ├── Title.jsx        # Header with theme toggle switch
│   └── Content.jsx      # Main content area
└── assets/              # Static assets
```

## 🎨 Components

### App.jsx
- Root component
- Provides theme context using `ThemeContext`
- Manages theme state with `useState` hook

### Title.jsx
- Header component
- Displays current theme mode
- Contains the switch component for toggling themes
- Uses `useContext` to access and modify theme

### Content.jsx
- Main content display area
- Shows personalized content
- Applies theme-based styling

## 🎯 Usage

The theme context is available throughout the app:

```jsx
import { useContext } from 'react';
import { ThemeContext } from '../App';

const MyComponent = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <div className={theme === true ? "dark" : "light"}>
      {/* Content */}
    </div>
  );
};
```

## 🎨 Themes

### Light Mode
- White header background with clean borders
- Blue gradient main content area
- Dark text for readability

### Dark Mode
- Dark background (#1a1a1a) with orange accents
- Dark gradient main content area
- White and gray text for contrast

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with optimized spacing
- **Tablet** (≤768px): Adjusted padding and font sizes
- **Mobile** (≤480px): Compact layout with fluid typography

## 🛠️ Technologies Used

- **React 18**: UI library with hooks
- **Vite**: Fast build tool and dev server
- **Context API**: State management for themes
- **React-Switch**: Toggle switch component
- **CSS3**: Modern styling with gradients and transitions

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🔧 Customization

### Change Theme Colors

Edit `App.css`:

```css
/* Light Mode */
header.light {
    background-color: #ffffff;
    color: #333333;
}

/* Dark Mode */
header.dark {
    background-color: #1a1a1a;
    color: #ffa500;
}
```

### Modify Switch Appearance

Edit `Title.jsx`:

```jsx
<Switch
  onChange={() => setTheme(!theme)}
  checked={theme}
  onColor="#ffa500"      // Active state color
  offColor="#4a4a4a"     // Inactive state color
  onHandleColor="#ffffff"
  offHandleColor="#ffffff"
  height={24}
  width={50}
/>
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Sachapol Phonphithak - DarkMode Workshop

---

Enjoy using the Light/Dark Mode Theme Switcher! 🌓
