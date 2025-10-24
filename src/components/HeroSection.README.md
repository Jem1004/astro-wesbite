# Hero Section Component

A modern, responsive hero section component based on the corrected captured design from IT Solutions website. Features Indonesian content with professional styling and animations on a clean white background.

## 🎨 Design Features

### Visual Elements
- **Clean White Background**: Professional white background with subtle hero-bg.png overlay
- **Split Layout**: Text content on left, image/graphic on right
- **Indonesian Content**: "Layanan IT Terpadu untuk Efisiensi dan Produktivitas"
- **Partner Logos**: SIPLAH (221.039px width) and LADANG (176.312px width) with exact positioning
- **CTA Button**: Blue button (#4154f1) with arrow icon and hover effects

### Typography
- **Headline**: Nunito font, 48px, 700 weight, dark blue (#012970)
- **Description**: Roboto font, 20px, medium gray with transparency
- **CTA Button**: Nunito font, 16px, 500 weight, letter spacing

### Animations
- **Fade In Up**: Content animates up from bottom with staggered timing
- **Hover Effects**: Button elevation and shadow changes
- **Logo Animation**: Subtle up-down floating animation
- **Partner Logos**: Grayscale to color on hover

## 📱 Responsive Breakpoints

### Desktop (>1200px)
- Full-width layout (1320px max container)
- Large headline (48px)
- Side-by-side layout

### Tablet (768px - 1200px)
- Stacked layout
- Medium headline (36px)
- Adjusted spacing

### Mobile (<768px)
- Single column layout
- Small headline (28px)
- Touch-friendly CTA button
- Simplified partner logos

## 🛠️ Usage

```jsx
import HeroSection from './components/HeroSection';

function App() {
  return (
    <div>
      <HeroSection />
      {/* Other content */}
    </div>
  );
}
```

## 🎯 Customization

### Text Content
Update the text directly in `HeroSection.jsx`:

```jsx
<h1 className="hero-title">Your Headline Here</h1>
<p className="hero-description">Your description text here</p>
```

### Colors
Modify colors in `HeroSection.css`:

```css
:root {
  --primary-blue: #012970;
  --cta-blue: #4154f1;
  --text-gray: rgba(68, 68, 68, 0.7);
  --gradient-start: #e8f5e8;
  --gradient-end: #e3f2fd;
}
```

### Background
The clean white background with subtle overlay is easily customizable:

```css
.hero-section {
  background-color: #ffffff;
  background-image: url("https://www.itsolutions.id/assets/img/hero-bg.png");
  background-repeat: no-repeat;
  background-position: 50% 0%;
  background-size: cover;
}
```

### Partner Logos
Replace placeholder SVGs in `/public/assets/img/`:
- `partner-placeholder-1.svg` → Your first partner logo
- `partner-placeholder-2.svg` → Your second partner logo

## 🔧 Image Requirements

### Main Logo
- Path: `/assets/img/logo-placeholder.svg`
- Recommended size: 636px × 636px
- Format: SVG or PNG with transparent background
- Style: Clean, professional logo

### Partner Logos
- Path: `/assets/img/partner-placeholder-1.svg`
- Path: `/assets/img/partner-placeholder-2.svg`
- Recommended size: Variable width, 70px height
- Format: SVG or PNG with transparent background
- Style: Partner/company logos

## ♿ Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus Indicators**: Clear focus states on CTA button
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **Screen Readers**: Proper alt text for all images
- **Color Contrast**: WCAG compliant color combinations

## 🎭 Animation Details

### Staggered Animations
```css
.hero-title     → 0.0s delay
.hero-description→ 0.1s delay
.cta-button     → 0.2s delay
.partner-logos  → 0.2s delay
```

### Hover Effects
- **CTA Button**: Elevates upward (+2px), enhanced shadow
- **Arrow Icon**: Slides right (+3px)
- **Partner Logos**: Grayscale to color, scale up (1.05x)

### Main Animation
- **Logo**: Subtle up-down floating (2s duration, infinite loop)

## 🌐 Cross-Browser Support

- **Modern Browsers**: Full feature support
- **IE11**: Degrades gracefully (no animations)
- **Mobile**: Touch-optimized interactions
- **High-DPI**: Vector logos for crisp displays

## 📊 Performance

- **CSS Animations**: Hardware accelerated
- **Lazy Loading**: Images load as needed
- **Minimal JavaScript**: Pure CSS for animations
- **Optimized Assets**: SVG logos for scalability

## 🔄 Integration Notes

1. **Dependencies**: No additional packages required
2. **CSS Framework**: Works with any CSS framework
3. **Routing**: CTA button uses standard anchor links
4. **State Management**: No state management needed

## 🎨 Design Tokens

The component uses consistent design tokens:

```css
--primary-blue: #012970;    /* Headlines, important text */
--cta-blue: #4154f1;        /* Buttons, interactive elements */
--text-gray: rgba(68, 68, 68, 0.7); /* Secondary text */
--white: #ffffff;           /* Button text */
--shadow-light: rgba(0, 0, 0, 0.1); /* Subtle shadows */
--shadow-hover: rgba(49, 66, 208, 0.3); /* Hover shadows */
```

## 📱 Mobile Considerations

- **Touch Targets**: Minimum 44px tap targets
- **Text Scaling**: Readable at all viewport sizes
- **Performance**: Optimized for mobile networks
- **Orientation**: Works in portrait and landscape

This component provides a professional, modern hero section that matches the captured design while following web development best practices for accessibility, performance, and maintainability.