# IT Solutions Website

A modern, responsive website built with React, Vite, and featuring a custom header component.

## 🚀 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern Header Component**: Fixed navigation with mobile hamburger menu
- **Smooth Animations**: CSS transitions and hover effects
- **Accessibility**: ARIA labels, keyboard navigation, reduced motion support
- **Modern Stack**: React 19, Vite, CSS3, Bootstrap Icons
- **Performance**: Fast loading with Vite's build optimization

## 📁 Project Structure

```
astriowebsite/
├── public/
│   └── assets/
│       └── img/
│           └── logo-placeholder.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Header.example.jsx
│   │   └── Header.README.md
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🛠️ Tech Stack

- **React 19**: Modern React with latest features
- **Vite**: Lightning-fast build tool and dev server
- **CSS3**: Custom CSS with modern features (Grid, Flexbox, CSS Variables)
- **Bootstrap Icons**: Icon library for UI elements
- **Google Fonts**: Roboto, Nunito, and Poppins font families

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd astriowebsite
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🎯 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm test` - Run tests (placeholder - add your test framework)

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory for environment-specific variables.

### Build Configuration
The `vite.config.js` file contains build and server configuration:
- Development server runs on port 3000
- Production builds are optimized and minified
- Source maps are generated for debugging

## 🎨 Header Component

The header component includes:
- **Logo**: Custom SVG placeholder (replace with your logo)
- **Navigation**: Responsive menu with hover effects
- **Mobile Menu**: Slide-out hamburger menu for mobile devices
- **Accessibility**: Keyboard navigation and screen reader support

### Customizing the Header

1. **Logo**: Replace `/assets/img/logo-placeholder.svg` with your logo
2. **Navigation Links**: Update the links in `src/components/Header.jsx`
3. **Styling**: Modify colors and fonts in `src/components/Header.css`
4. **Responsive Breakpoints**: Adjust media queries in the CSS

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (horizontal navigation)
- **Tablet**: 481px - 768px (adjusted spacing)
- **Mobile**: < 480px (hamburger menu)

## 🌐 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

### Deployment Options

1. **Vercel**: Connect your repository for automatic deployments
2. **Netlify**: Drag and drop the `dist` folder or connect repository
3. **GitHub Pages**: Use GitHub Actions for automatic deployment
4. **Static Hosting**: Upload the `dist` folder to any static hosting service

## 🔍 Development

### Adding New Components

1. Create component files in `src/components/`
2. Follow the existing naming convention (ComponentName.jsx, ComponentName.css)
3. Export and import in your components
4. Add documentation for complex components

### Styling Guidelines

- Use CSS custom properties for colors and spacing
- Follow mobile-first responsive design
- Include hover and focus states for interactive elements
- Ensure proper contrast ratios for accessibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check the existing components documentation
2. Review the code comments
3. Create an issue with detailed information
4. Include browser and device information for UI issues

---

**Built with ❤️ using modern web technologies**