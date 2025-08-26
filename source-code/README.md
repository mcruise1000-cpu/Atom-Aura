# Atom Aura LLC Website - Source Code

## 📋 About This Source Code

This folder contains the complete React source code for your website. Use this if you want to:
- Make custom modifications
- Add new features
- Change styling or layout
- Update content dynamically

## 🛠️ Development Setup

### Prerequisites:
- Node.js (version 16 or higher)
- npm or pnpm package manager

### Installation:
```bash
# 1. Navigate to this source-code folder
cd source-code

# 2. Install dependencies
npm install
# or
pnpm install

# 3. Start development server
npm run dev
# or
pnpm dev

# 4. Build for production
npm run build
# or
pnpm build
```

## 📁 Project Structure:

```
src/
├── components/          # Reusable components
│   ├── BusinessTradeLines.tsx    # Trade lines section
│   ├── PremiumProPackage.tsx     # Premium Pro with slider
│   ├── Header.tsx               # Navigation
│   ├── Footer.tsx               # Footer
│   └── ui/                      # UI components
├── pages/                       # Main pages
│   ├── ComprehensiveLanding.tsx # Homepage
│   ├── ComprehensiveServices.tsx# Services page
│   └── EnhancedContact.tsx      # Contact page
├── hooks/                       # Custom React hooks
├── lib/                         # Utility functions
└── index.css                    # Main styles

public/
├── data/
│   └── comprehensive-packages.json # Package data
├── images/                      # All images
└── index.html                   # Main HTML template
```

## 🎯 Key Files to Modify:

### Business Information:
- `src/components/Footer.tsx` - Contact details
- `src/components/Header.tsx` - Navigation and branding
- `public/data/comprehensive-packages.json` - All package data

### Pricing Updates:
- `public/data/comprehensive-packages.json` - Main package data
- `src/components/BusinessTradeLines.tsx` - Trade line prices
- `src/components/PremiumProPackage.tsx` - Premium Pro pricing

### Styling:
- `src/index.css` - Main stylesheet
- `tailwind.config.js` - Tailwind CSS configuration

### Content:
- `src/pages/ComprehensiveLanding.tsx` - Homepage content
- `src/pages/ComprehensiveServices.tsx` - Services page
- `src/pages/EnhancedContact.tsx` - Contact page

## 🔧 Common Modifications:

### Change Contact Information:
1. Open `src/components/Footer.tsx`
2. Update phone, email, and address
3. Rebuild the project

### Update Package Pricing:
1. Open `public/data/comprehensive-packages.json`
2. Modify the price fields
3. Rebuild the project

### Add New Images:
1. Add images to `public/images/`
2. Reference them in components as `/images/filename.jpg`
3. Rebuild the project

### Customize Colors/Fonts:
1. Open `src/index.css`
2. Modify CSS custom properties
3. Update Tailwind classes in components
4. Rebuild the project

## 🚀 Deployment After Changes:

1. Run `npm run build` or `pnpm build`
2. Copy contents of `dist/` folder to your hosting
3. Your changes will be live!

## 📱 Technology Stack:

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🎨 Design System:

- **Colors**: Black, white, grays (sophisticated palette)
- **Typography**: Playfair Display (headings), Inter (body)
- **Layout**: Mobile-first responsive design
- **Style**: Vogue Hollywood aesthetic

## 💡 Development Tips:

1. **Hot Reload**: Changes appear instantly during development
2. **TypeScript**: Provides code completion and error checking
3. **Responsive**: Test on mobile, tablet, and desktop
4. **Performance**: Images are optimized, code is minified

## 🔍 Troubleshooting:

### Build Errors:
- Check TypeScript errors in terminal
- Ensure all imports are correct
- Verify file paths are accurate

### Styling Issues:
- Check Tailwind CSS classes
- Verify CSS syntax in index.css
- Clear browser cache

### Image Problems:
- Ensure images are in `public/images/`
- Check file extensions match references
- Verify image file sizes aren't too large

---

**Ready to customize your professional business website!**
