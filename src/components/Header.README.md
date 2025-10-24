# Header Component

A responsive header navigation component based on the captured design. Features include:

- Fixed positioning with smooth transitions
- Logo with image and text
- Navigation menu with hover effects
- Mobile-responsive with hamburger menu
- Accessibility features
- Smooth scroll behavior

## Features

### 🎨 Design
- Clean, modern design matching the original captured component
- Smooth hover animations and transitions
- Professional color scheme (blue #4154f1, dark blue #012970)
- Font stack includes Roboto, Poppins, and Nunito

### 📱 Responsive
- **Desktop**: Horizontal navigation bar
- **Mobile**: Slide-out hamburger menu from the right
- **Tablet**: Optimized spacing and font sizes

### ♿ Accessibility
- Semantic HTML structure
- Focus indicators for keyboard navigation
- ARIA labels for screen readers
- Reduced motion support for users who prefer it

## Usage

```jsx
import Header from './components/Header';

function App() {
  return (
    <div>
      <Header />
      {/* Your page content here */}
    </div>
  );
}
```

## Dependencies

Make sure you have Bootstrap Icons available for the hamburger menu:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
```

Or install via npm:

```bash
npm install bootstrap-icons
```

## CSS Customization

The component uses CSS variables for easy customization:

```css
.header {
  --primary-color: #4154f1;
  --text-color: #012970;
  --bg-color: rgba(255, 255, 255, 0.95);
  /* ... */
}
```

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Files

- `Header.jsx` - Main React component
- `Header.css` - Component styles
- `Header.example.jsx` - Usage example
- `Header.README.md` - This documentation

## Integration Notes

1. Make sure your logo image exists at `assets/img/logo2.png` or update the path in the component
2. The navigation links use hash-based routing for single-page applications
3. Update the navigation links to match your actual page routes
4. The header is fixed positioned, so add padding-top to your main content (approximately 100px)

## Mobile Menu Behavior

- Click the hamburger icon to open/close the mobile menu
- Menu slides in from the right with a dark overlay
- Smooth animations and transitions
- Touch-friendly tap targets (minimum 44px)