# Quotient Labs Website - Setup Instructions

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Extract the project files**
   ```bash
   # If you downloaded a zip file, extract it first
   unzip quotient-labs-website.zip
   cd quotient-labs-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - Your website should be running!

### Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

## 📁 Project Structure

```
quotient-labs-website/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── BookingPage.jsx
│   │   ├── CaseStudiesPage.jsx
│   │   └── QuotePage.jsx
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.jsx           # Main app component
│   ├── App.css           # Styles and animations
│   └── main.jsx          # App entry point
├── package.json          # Dependencies and scripts
├── vite.config.js        # Build configuration
└── tailwind.config.js    # Styling configuration
```

## 🎨 Features Included

### ✅ Complete Website Pages
- **Home Page** - Hero section, services, about, portfolio
- **Case Studies** - Detailed project showcases with animations
- **Book Discovery Call** - Multi-step booking form
- **Get Quote** - Interactive pricing calculator
- **Contact** - Professional contact information

### ✅ Modern Design
- **Responsive Design** - Works on all devices
- **Professional Animations** - Smooth transitions and effects
- **Modern Typography** - Premium Satoshi and Inter fonts
- **Brand Colors** - Deep blue primary, cyan accents

### ✅ Technical Features
- **React 18** - Latest React version
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool
- **Lucide Icons** - Beautiful icon library
- **Mobile Responsive** - Perfect on all screen sizes

## 🛠️ Customization

### Update Contact Information
Edit the contact details in `src/App.jsx`:
```javascript
// Find the contact section and update:
email: "hello@quotientlabs.co"
phone: "+447904259391"
location: "Stoke-on-Trent, Staffordshire, UK"
```

### Modify Colors
Update brand colors in `src/App.css`:
```css
:root {
  --primary-blue: #1e40af;
  --secondary-cyan: #06b6d4;
  --accent-purple: #8b5cf6;
  /* Add your custom colors here */
}
```

### Add New Services
Edit the services array in `src/App.jsx` to add or modify services.

## 🚀 Deployment Options

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Drag and drop the `dist` folder after running `npm run build`
2. Or connect GitHub repository

### Other Hosting
- Upload the `dist` folder contents to any web hosting service

## 📞 Support

If you need help with setup or customization:
- Email: hello@quotientlabs.co
- Phone: +447904259391

## 🎯 What's Working

✅ **All Navigation** - Every button and link works perfectly
✅ **Booking Form** - Multi-step form with validation
✅ **Quote Calculator** - Real-time pricing updates
✅ **Case Studies** - Animated project showcases
✅ **Mobile Responsive** - Perfect on all devices
✅ **Professional Design** - Modern, elegant appearance

Your website is ready to use immediately after following these setup steps!

